import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Home, Brain, TrendingUp, User, LogOut, Upload, Sparkles,
  Target, Book, CheckCircle, Circle, ArrowUp, ArrowDown, Plus, X
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/contexts/AuthContext";
import { useWebSocket } from "@/hooks/useWebSocket";
import type { Skill, LearningPath } from "@shared/schema";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [activeNav, setActiveNav] = useState("dashboard");
  
  // WebSocket for real-time updates
  const { messages: wsMessages, isConnected } = useWebSocket("/ws", !!user);

  // Fetch user's skills
  const { data: skills = [], isLoading: skillsLoading } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
    enabled: !!user,
  });

  // Fetch learning paths
  const { data: learningPaths = [], isLoading: pathsLoading } = useQuery<LearningPath[]>({
    queryKey: ["/api/learning-paths"],
    enabled: !!user,
  });

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home, path: "/dashboard" },
    { id: "explore", label: "Explore", icon: TrendingUp, path: "/explore" },
    { id: "profile", label: "Profile", icon: User, path: "/profile" },
  ];

  // Calculate stats
  const totalSkills = skills.length;
  const completedPaths = learningPaths.filter(p => p.completedAt).length;
  const skillsByCategory = skills.reduce((acc, skill) => {
    acc[skill.category] = (acc[skill.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-60 border-r bg-sidebar flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold">SkillSync</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.id} href={item.path}>
              <button
                onClick={() => setActiveNav(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-md transition-colors hover-elevate active-elevate-2 ${
                  activeNav === item.id
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground"
                }`}
                data-testid={`nav-${item.id}`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
              {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium truncate">{user?.name}</div>
              <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start hover-elevate active-elevate-2"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 border-b px-8 flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-10">
          <div>
            <h1 className="text-xl font-semibold">
              Welcome back, {user?.name.split(' ')[0]}
            </h1>
            <p className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-screen-2xl mx-auto space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-6 hover-elevate" data-testid="stat-total-skills">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-medium text-muted-foreground">Total Skills</div>
                  <ArrowUp className="h-4 w-4 text-green-500" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalSkills}</div>
                <div className="text-xs text-green-500">+12% from last month</div>
              </Card>

              <Card className="p-6 hover-elevate" data-testid="stat-learning-paths">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-medium text-muted-foreground">Learning Paths</div>
                  <Target className="h-4 w-4 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-1">{learningPaths.length}</div>
                <div className="text-xs text-muted-foreground">{completedPaths} completed</div>
              </Card>

              <Card className="p-6 hover-elevate" data-testid="stat-skill-categories">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-medium text-muted-foreground">Categories</div>
                  <Brain className="h-4 w-4 text-primary" />
                </div>
                <div className="text-3xl font-bold mb-1">{Object.keys(skillsByCategory).length}</div>
                <div className="text-xs text-muted-foreground">Across your skills</div>
              </Card>

              <Card className="p-6 hover-elevate" data-testid="stat-progress">
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm font-medium text-muted-foreground">Progress</div>
                  <TrendingUp className="h-4 w-4 text-green-500" />
                </div>
                <div className="text-3xl font-bold mb-1">78%</div>
                <div className="text-xs text-green-500">On track to goal</div>
              </Card>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Skill Chart & Learning Path */}
              <div className="lg:col-span-2 space-y-6">
                {/* Skill Universe */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-medium">Your Skill Universe</h3>
                      <p className="text-sm text-muted-foreground">Interactive skill visualization</p>
                    </div>
                    <Button size="sm" className="hover-elevate active-elevate-2" data-testid="button-analyze-resume">
                      <Upload className="h-4 w-4 mr-2" />
                      Analyze Resume
                    </Button>
                  </div>

                  {skillsLoading ? (
                    <div className="h-[400px] flex items-center justify-center text-muted-foreground">
                      Loading skills...
                    </div>
                  ) : skills.length === 0 ? (
                    <div className="h-[400px] flex flex-col items-center justify-center text-center">
                      <Brain className="h-16 w-16 text-muted-foreground mb-4" />
                      <h4 className="font-medium mb-2">No skills yet</h4>
                      <p className="text-sm text-muted-foreground mb-4">Add your top 3 skills to start</p>
                      <Button size="sm" className="hover-elevate active-elevate-2">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Skills
                      </Button>
                    </div>
                  ) : (
                    <div className="h-[400px] rounded-lg bg-muted/30 border p-8 overflow-hidden relative">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,153,225,0.1),transparent_50%)]" />
                      <div className="relative grid grid-cols-3 gap-3 p-4">
                        {skills.slice(0, 9).map((skill, i) => (
                          <div
                            key={skill.id}
                            className="flex flex-col items-center justify-center p-4 rounded-lg bg-background/80 backdrop-blur-sm border hover-elevate"
                            style={{
                              animation: `float ${2.5 + (i % 3) * 0.5}s ease-in-out infinite`,
                              animationDelay: `${i * 0.15}s`
                            }}
                            data-testid={`skill-bubble-${i}`}
                          >
                            <div className="text-sm font-medium text-center mb-1">{skill.name}</div>
                            <Badge variant="secondary" className="text-xs">{skill.level}</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </Card>

                {/* Learning Path Timeline */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-medium">Your Journey</h3>
                      <p className="text-sm text-muted-foreground">Learning path milestones</p>
                    </div>
                    <Button size="sm" className="hover-elevate active-elevate-2" data-testid="button-generate-roadmap">
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Roadmap
                    </Button>
                  </div>

                  {pathsLoading ? (
                    <div className="py-8 text-center text-muted-foreground">Loading paths...</div>
                  ) : learningPaths.length === 0 ? (
                    <div className="py-12 flex flex-col items-center text-center">
                      <Target className="h-16 w-16 text-muted-foreground mb-4" />
                      <h4 className="font-medium mb-2">No learning paths</h4>
                      <p className="text-sm text-muted-foreground">Generate a personalized roadmap to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {learningPaths.slice(0, 3).map((path, i) => (
                        <div key={path.id} className="flex gap-4" data-testid={`learning-path-${i}`}>
                          <div className="flex flex-col items-center">
                            <div className={`w-3 h-3 rounded-full ${path.completedAt ? "bg-primary" : "border-2 border-border"}`} />
                            {i < learningPaths.length - 1 && (
                              <div className="w-0.5 h-full bg-border my-1" />
                            )}
                          </div>
                          <div className="flex-1 pb-6">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-medium">{path.title}</h4>
                              {path.completedAt && <CheckCircle className="h-5 w-5 text-primary" />}
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {path.tasks.filter(t => t.completed).length} / {path.tasks.length} tasks completed
                            </p>
                            <Progress value={(path.tasks.filter(t => t.completed).length / path.tasks.length) * 100} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </div>

              {/* Right Column - Recommendations & Activity */}
              <div className="space-y-6">
                {/* Recommendations Feed */}
                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-4">Recommendations</h3>
                  <div className="space-y-3 max-h-[400px] overflow-y-auto">
                    {[
                      { title: "Master TypeScript Generics", type: "Course", icon: Book },
                      { title: "Build a Full-Stack App", type: "Project", icon: Target },
                      { title: "System Design Patterns", type: "Article", icon: Book },
                    ].map((rec, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-lg border hover-elevate active-elevate-2 cursor-pointer group"
                        data-testid={`recommendation-${i}`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <rec.icon className="h-5 w-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm mb-1">{rec.title}</h4>
                            <Badge variant="secondary" className="text-xs">{rec.type}</Badge>
                          </div>
                          <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <X className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                          </button>
                        </div>
                        <Button size="sm" className="w-full mt-3 hover-elevate active-elevate-2">
                          Start Learning
                        </Button>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Live Activity Stream */}
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium">Activity Stream</h3>
                    {isConnected && (
                      <div className="flex items-center gap-2 text-xs text-green-500">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        Live
                      </div>
                    )}
                  </div>
                  <div className="space-y-3 max-h-[300px] overflow-y-auto">
                    {wsMessages.length > 0 ? (
                      wsMessages.slice(0, 10).map((msg, i) => (
                        <div
                          key={i}
                          className="flex gap-3 text-sm animate-in slide-in-from-right"
                          data-testid={`activity-${i}`}
                        >
                          <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <div className="flex-1">
                            <p className="text-foreground">{msg.message || msg.type}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {new Date(msg.timestamp).toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <Circle className="h-12 w-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No recent activity</p>
                        {!isConnected && (
                          <p className="text-xs mt-1">Connecting to live updates...</p>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
      `}</style>
    </div>
  );
}
