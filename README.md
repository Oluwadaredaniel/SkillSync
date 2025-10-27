# SkillSync — AI Career Co-Pilot

A full-stack AI-powered career guidance platform that helps professionals analyze their skills, discover learning paths, and accelerate career growth.

## 🚀 Features

- **AI Skill Analysis**: Upload your resume or describe your experience to get intelligent skill extraction and gap analysis
- **Personalized Learning Paths**: Custom roadmaps tailored to your career goals with milestone tracking
- **Real-Time Progress Tracking**: Interactive skill visualizations and live activity streams
- **Multi-Step Onboarding**: Guided setup to personalize your experience
- **Dark/Light Mode**: Beautiful UI that adapts to your preference
- **Google OAuth**: Quick sign-in with your Google account
- **Real-Time Updates**: WebSocket-powered live notifications and updates

## 🛠️ Tech Stack

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Wouter** for routing
- **TanStack Query** for data fetching
- **Recharts** for data visualization
- **Framer Motion** for animations
- **shadcn/ui** component library

### Backend
- **Node.js** with Express
- **PostgreSQL** database
- **Drizzle ORM** for type-safe database queries and schema management
- **JWT** for authentication
- **Passport.js** with Google OAuth
- **WebSocket (ws)** for real-time updates
- **Multer** for file uploads
- **bcrypt** for password hashing

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## 🏃 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd skillsync
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/skillsync

# JWT Secrets (generate secure random strings)
JWT_SECRET=your_secure_jwt_secret_here
JWT_REFRESH_SECRET=your_secure_refresh_secret_here

# Google OAuth (optional but recommended)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5000
```

### 4. Database Setup

Push the database schema:

```bash
npm run db:push
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## 📁 Project Structure

```
skillsync/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React contexts (Auth, Theme)
│   │   ├── pages/         # Page components
│   │   ├── lib/           # Utilities and helpers
│   │   └── App.tsx        # Main app component
│   └── index.html
├── server/                 # Backend Express application
│   ├── middleware/        # Auth, error handling
│   ├── services/          # Business logic
│   ├── db.ts              # Database connection
│   ├── routes.ts          # API routes
│   └── storage.ts         # Data access layer
├── shared/                 # Shared types and schemas
│   └── schema.ts          # Drizzle schema definitions
├── .env.example           # Environment variables template
└── README.md
```

## 🔐 Authentication

SkillSync supports two authentication methods:

1. **Email/Password**: Traditional registration with hashed passwords (bcrypt)
2. **Google OAuth**: One-click sign-in with Google account

### Setting up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Client Secret to `.env`

## 📡 API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user

**Request:**
```json
{
  "name": "Ada Lovelace",
  "email": "ada@example.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "user": {
    "id": "uuid",
    "name": "Ada Lovelace",
    "email": "ada@example.com",
    "onboarded": false
  },
  "accessToken": "jwt_access_token",
  "refreshToken": "jwt_refresh_token"
}
```

#### POST /api/auth/login
Login existing user

**Request:**
```json
{
  "email": "ada@example.com",
  "password": "SecurePass123!"
}
```

**Response:** Same as register

#### POST /api/auth/refresh
Refresh access token

**Request:**
```json
{
  "refreshToken": "jwt_refresh_token"
}
```

**Response:**
```json
{
  "accessToken": "new_jwt_access_token"
}
```

#### GET /api/auth/google
Initiate Google OAuth flow (redirects to Google)

#### GET /api/auth/google/callback
Google OAuth callback (handles authentication)

#### GET /api/auth/me
Get current authenticated user

**Headers:** `Authorization: Bearer <access_token>`

**Response:** User object

### Skills Endpoints

#### GET /api/skills
Get all skills for authenticated user

**Headers:** `Authorization: Bearer <access_token>`

**Response:**
```json
[
  {
    "id": "uuid",
    "userId": "uuid",
    "name": "React",
    "level": "Advanced",
    "category": "Frontend",
    "confidence": 95
  }
]
```

#### POST /api/skills
Create a new skill

**Headers:** `Authorization: Bearer <access_token>`

**Request:**
```json
{
  "name": "TypeScript",
  "level": "Intermediate",
  "category": "Programming",
  "confidence": 80
}
```

#### POST /api/skills/analyze
Analyze text for skill extraction

**Headers:** `Authorization: Bearer <access_token>`

**Request:**
```json
{
  "text": "Experienced Node.js dev with React and Cloud experience",
  "source": "manual"
}
```

**Response:**
```json
{
  "skills": [
    {
      "name": "Node.js",
      "confidence": 98,
      "category": "Backend"
    },
    {
      "name": "React",
      "confidence": 92,
      "category": "Frontend"
    }
  ],
  "clusters": [
    {
      "category": "Web",
      "count": 2
    }
  ],
  "timestamp": "2025-10-27T12:00:00Z"
}
```

### User Endpoints

#### PATCH /api/users/:id
Update user profile

**Headers:** `Authorization: Bearer <access_token>`

**Request:**
```json
{
  "role": "Senior Software Engineer",
  "experienceYears": 5,
  "onboarded": true
}
```

#### POST /api/users/:id/resume
Upload resume file

**Headers:** `Authorization: Bearer <access_token>`

**Request:** `multipart/form-data` with file field named `resume`

**Response:**
```json
{
  "fileUrl": "/uploads/resume-123.pdf",
  "resume": {
    "id": "uuid",
    "userId": "uuid",
    "fileUrl": "/uploads/resume-123.pdf"
  }
}
```

### Learning Paths Endpoints

#### GET /api/learning-paths
Get all learning paths for authenticated user

#### POST /api/learning-paths
Create a new learning path

#### PATCH /api/learning-paths/:id
Update a learning path

### Dashboard Endpoint

#### GET /api/data/dashboard
Get aggregated dashboard data

**Response:**
```json
{
  "userId": "uuid",
  "skillsCount": 12,
  "learningPath": { /* path object */ },
  "recommendations": [
    {
      "title": "Master TypeScript Generics",
      "type": "Course"
    }
  ],
  "lastUpdated": "2025-10-27T12:00:00Z"
}
```

## 🔄 Real-Time Updates

SkillSync uses WebSocket for real-time updates. Connect to `ws://localhost:5000/ws`

**Example Client:**
```javascript
const ws = new WebSocket('ws://localhost:5000/ws');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Update:', data);
};
```

## 🐳 Docker Deployment

### Build Images

```bash
# Backend
docker build -t skillsync-backend -f Dockerfile.backend .

# Frontend
docker build -t skillsync-frontend -f Dockerfile.frontend .
```

### Run with Docker Compose

```bash
docker-compose up -d
```

## ☁️ Cloud Run Deployment

### Prerequisites
- Google Cloud SDK installed
- Project created in Google Cloud Console
- Cloud Run API enabled

### Deploy Backend

```bash
# Build and push to Container Registry
gcloud builds submit --tag gcr.io/$PROJECT_ID/skillsync-backend

# Deploy to Cloud Run
gcloud run deploy skillsync-backend \
  --image gcr.io/$PROJECT_ID/skillsync-backend \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated \
  --set-env-vars DATABASE_URL=$DATABASE_URL,JWT_SECRET=$JWT_SECRET
```

### Deploy Frontend

```bash
# Build and push
gcloud builds submit --tag gcr.io/$PROJECT_ID/skillsync-frontend

# Deploy
gcloud run deploy skillsync-frontend \
  --image gcr.io/$PROJECT_ID/skillsync-frontend \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated
```

## 🔮 Future Enhancements (TODOs)

### AI Integration
- [ ] Integrate Google AI Studio (Gemini API) for intelligent skill extraction
- [ ] AI-powered career recommendations using Gemma models
- [ ] Resume parsing with advanced NLP

### Cloud Services
- [ ] Replace local file storage with Cloud Storage
- [ ] Implement Cloud Pub/Sub for event streaming
- [ ] Add BigQuery for analytics and insights
- [ ] Use Secret Manager for production secrets

### Features
- [ ] Advanced skill gap analysis
- [ ] Peer comparison and benchmarking
- [ ] Integration with LinkedIn and GitHub
- [ ] Course marketplace integration
- [ ] Certificate tracking

## 🧪 Testing

```bash
# Run tests
npm test

# Run specific test
npm test -- auth.test.ts
```

## 📝 License

MIT

## 👥 Contributing

Contributions are welcome! Please read our contributing guidelines before submitting PRs.

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL is correct
- Verify database exists and user has permissions

### OAuth Not Working
- Check Google OAuth credentials are correct
- Verify callback URL matches Google Console settings
- Ensure GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET are set

### WebSocket Connection Failed
- Check firewall allows WebSocket connections
- Verify WebSocket path is `/ws`
- Ensure correct protocol (ws:// or wss://)

## 📧 Support

For issues and questions, please open a GitHub issue.

---

Built with ❤️ for career growth
