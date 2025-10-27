import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import multer from "multer";
import path from "path";
import { storage } from "./storage";
import { authService } from "./services/authService";
import { skillService } from "./services/skillService";
import { authenticateToken, type AuthRequest } from "./middleware/auth";
import { errorHandler } from "./middleware/errorHandler";
import { insertSkillSchema, insertLearningPathSchema } from "@shared/schema";
import { z } from "zod";

// Configure file upload
const uploadDir = process.env.FILE_UPLOAD_PATH || "./uploads";
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
  }),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Configure Google OAuth
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_CALLBACK_URL = process.env.GOOGLE_CALLBACK_URL || "http://localhost:5000/api/auth/google/callback";

if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy({
    clientID: GOOGLE_CLIENT_ID,
    clientSecret: GOOGLE_CLIENT_SECRET,
    callbackURL: GOOGLE_CALLBACK_URL,
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      const result = await authService.handleGoogleAuth(profile);
      done(null, result);
    } catch (error) {
      done(error as Error);
    }
  }));
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize Passport
  app.use(passport.initialize());

  // ============================================================================
  // AUTH ROUTES
  // ============================================================================

  // POST /api/auth/register - Register new user
  app.post("/api/auth/register", async (req, res, next) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        res.status(400);
        throw new Error("Name, email, and password are required");
      }

      if (password.length < 8) {
        res.status(400);
        throw new Error("Password must be at least 8 characters");
      }

      const result = await authService.register(name, email, password);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/auth/login - Login user
  app.post("/api/auth/login", async (req, res, next) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400);
        throw new Error("Email and password are required");
      }

      const result = await authService.login(email, password);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/auth/refresh - Refresh access token
  app.post("/api/auth/refresh", async (req, res, next) => {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        res.status(400);
        throw new Error("Refresh token is required");
      }

      const result = await authService.refreshAccessToken(refreshToken);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  // GET /api/auth/google - Initiate Google OAuth
  app.get("/api/auth/google",
    passport.authenticate("google", { scope: ["profile", "email"], session: false })
  );

  // GET /api/auth/google/callback - Google OAuth callback
  app.get("/api/auth/google/callback",
    passport.authenticate("google", { session: false, failureRedirect: "/auth" }),
    (req: any, res) => {
      const result = req.user;
      // Redirect to frontend with tokens
      const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5000";
      res.redirect(`${frontendUrl}/auth?accessToken=${result.accessToken}&refreshToken=${result.refreshToken}`);
    }
  );

  // GET /api/auth/me - Get current user
  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const user = await storage.getUser(req.userId);
      if (!user) {
        res.status(404);
        throw new Error("User not found");
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      next(error);
    }
  });

  // ============================================================================
  // USER ROUTES
  // ============================================================================

  // GET /api/users/:id - Get user profile
  app.get("/api/users/:id", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;

      const user = await storage.getUser(id);
      if (!user) {
        res.status(404);
        throw new Error("User not found");
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      next(error);
    }
  });

  // PATCH /api/users/:id - Update user profile
  app.patch("/api/users/:id", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;

      // Ensure user can only update their own profile
      if (req.userId !== id) {
        res.status(403);
        throw new Error("Forbidden");
      }

      const updates = req.body;
      // Don't allow updating password or email through this endpoint
      delete updates.password;
      delete updates.email;
      delete updates.id;

      const user = await storage.updateUser(id, updates);
      if (!user) {
        res.status(404);
        throw new Error("User not found");
      }

      const { password, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/users/:id/resume - Upload resume
  app.post("/api/users/:id/resume", authenticateToken, upload.single('resume'), async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;

      if (req.userId !== id) {
        res.status(403);
        throw new Error("Forbidden");
      }

      if (!req.file) {
        res.status(400);
        throw new Error("No file uploaded");
      }

      // TODO: Replace with Cloud Storage upload
      const fileUrl = `/uploads/${req.file.filename}`;

      const resume = await storage.createResume({
        userId: id,
        fileUrl,
      });

      res.json({ fileUrl, resume });
    } catch (error) {
      next(error);
    }
  });

  // ============================================================================
  // SKILLS ROUTES
  // ============================================================================

  // GET /api/skills - Get user's skills
  app.get("/api/skills", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const skills = await storage.getUserSkills(req.userId);
      res.json(skills);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/skills - Create skill
  app.post("/api/skills", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const skillData = insertSkillSchema.parse({
        ...req.body,
        userId: req.userId,
      });

      const skill = await storage.createSkill(skillData);
      res.json(skill);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400);
        next(new Error(error.errors[0].message));
      } else {
        next(error);
      }
    }
  });

  // POST /api/skills/analyze - Analyze text for skills
  app.post("/api/skills/analyze", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { text, source } = req.body;

      if (!text) {
        res.status(400);
        throw new Error("Text is required for analysis");
      }

      // TODO: Integrate with Gemini API for intelligent skill extraction
      const analysis = await skillService.analyzeText(text, source);

      // Log the AI interaction
      if (req.userId) {
        await storage.createAgentLog({
          userId: req.userId,
          agentType: "skill_analyzer",
          message: "Analyzed text for skill extraction",
          metadata: { source, skillsFound: analysis.skills.length },
        });
      }

      res.json(analysis);
    } catch (error) {
      next(error);
    }
  });

  // PATCH /api/skills/:id - Update skill
  app.patch("/api/skills/:id", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const skill = await storage.updateSkill(id, updates);
      if (!skill) {
        res.status(404);
        throw new Error("Skill not found");
      }

      res.json(skill);
    } catch (error) {
      next(error);
    }
  });

  // DELETE /api/skills/:id - Delete skill
  app.delete("/api/skills/:id", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;

      await storage.deleteSkill(id);
      res.json({ success: true });
    } catch (error) {
      next(error);
    }
  });

  // ============================================================================
  // LEARNING PATHS ROUTES
  // ============================================================================

  // GET /api/learning-paths - Get user's learning paths
  app.get("/api/learning-paths", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const paths = await storage.getUserLearningPaths(req.userId);
      res.json(paths);
    } catch (error) {
      next(error);
    }
  });

  // POST /api/learning-paths - Create learning path
  app.post("/api/learning-paths", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const pathData = insertLearningPathSchema.parse({
        ...req.body,
        userId: req.userId,
      });

      const path = await storage.createLearningPath(pathData);
      res.json(path);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400);
        next(new Error(error.errors[0].message));
      } else {
        next(error);
      }
    }
  });

  // PATCH /api/learning-paths/:id - Update learning path
  app.patch("/api/learning-paths/:id", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      const path = await storage.updateLearningPath(id, updates);
      if (!path) {
        res.status(404);
        throw new Error("Learning path not found");
      }

      res.json(path);
    } catch (error) {
      next(error);
    }
  });

  // ============================================================================
  // DASHBOARD DATA ROUTE
  // ============================================================================

  // GET /api/data/dashboard - Get dashboard data
  app.get("/api/data/dashboard", authenticateToken, async (req: AuthRequest, res, next) => {
    try {
      if (!req.userId) {
        res.status(401);
        throw new Error("Unauthorized");
      }

      const [user, skills, learningPaths] = await Promise.all([
        storage.getUser(req.userId),
        storage.getUserSkills(req.userId),
        storage.getUserLearningPaths(req.userId),
      ]);

      res.json({
        userId: req.userId,
        skillsCount: skills.length,
        learningPath: learningPaths[0] || null,
        recommendations: [
          // TODO: Generate AI-powered recommendations using Gemini
          { title: "Master TypeScript Generics", type: "Course" },
          { title: "Build a Full-Stack App", type: "Project" },
        ],
        lastUpdated: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  });

  // Error handler middleware (must be last)
  app.use(errorHandler);

  // ============================================================================
  // WEBSOCKET SERVER FOR REAL-TIME UPDATES
  // ============================================================================
  // Following javascript_websocket blueprint pattern

  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');

    ws.on('message', (message) => {
      console.log('Received:', message.toString());
    });

    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
    });

    // Send welcome message
    ws.send(JSON.stringify({
      type: 'connected',
      message: 'Connected to SkillSync real-time updates',
      timestamp: new Date().toISOString(),
    }));
  });

  // Helper function to broadcast to all connected clients
  global.broadcastUpdate = (data: any) => {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(data));
      }
    });
  };

  return httpServer;
}

// Extend global namespace for WebSocket broadcasting
declare global {
  var broadcastUpdate: (data: any) => void;
}
