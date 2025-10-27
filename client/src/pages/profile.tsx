import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Brain, Camera, User as UserIcon, BookOpen, Settings, Trophy, Calendar, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import type { Skill, LearningPath } from "@shared/schema";

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  // Fetch user's skills and learning paths
  const { data: skills = [] } = useQuery<Skill[]>({
    queryKey: ["/api/skills"],
    enabled: !!user,
  });

  const { data: learningPaths = [] } = useQuery<LearningPath[]>({
    queryKey: ["/api/learning-paths"],
    enabled: !!user,
  });

  const completedPaths = learningPaths.filter(p => p.completedAt).length;
  const skillsByLevel = skills.reduce((acc, skill) => {
    acc[skill.level] = (acc[skill.level] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm" className="hover-elevate active-elevate-2" data-testid="button-back">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold">SkillSync</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Profile Info */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative group mb-4">
                  <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-4xl font-bold text-primary">
                    {user?.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <button className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                    <Camera className="h-8 w-8" />
                  </button>
                </div>

                <h2 className="text-2xl font-semibold mb-1">{user?.name}</h2>
                <p className="text-muted-foreground mb-1">{user?.role || "Professional"}</p>
                <p className="text-sm text-muted-foreground mb-4">{user?.email}</p>

                <Button variant="outline" size="sm" className="w-full hover-elevate active-elevate-2" data-testid="button-edit-profile">
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </div>

              <Separator className="my-6" />

              {/* Stats */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Trophy className="h-4 w-4" />
                    <span>Skills</span>
                  </div>
                  <div className="text-lg font-semibold">{skills.length}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>Paths Completed</span>
                  </div>
                  <div className="text-lg font-semibold">{completedPaths}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Member Since</span>
                  </div>
                  <div className="text-sm font-medium">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Content - Tabs */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="skills" data-testid="tab-skills">Skills</TabsTrigger>
                <TabsTrigger value="settings" data-testid="tab-settings">Settings</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-4">About</h3>
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm text-muted-foreground">Bio</Label>
                      <p className="text-sm mt-1">
                        {user?.role ? `${user.experienceYears || 0} years of experience as a ${user.role}` : "Complete your profile to add a bio"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Career Goal</Label>
                      <p className="text-sm mt-1">
                        {user?.preferences?.careerGoal || "Set your career goal in onboarding"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-sm text-muted-foreground">Learning Preferences</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {user?.preferences?.learningFormats?.map((format) => (
                          <Badge key={format} variant="secondary">{format}</Badge>
                        )) || <span className="text-sm text-muted-foreground">No preferences set</span>}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-4">Skill Distribution</h3>
                  <div className="space-y-4">
                    {Object.entries(skillsByLevel).map(([level, count]) => (
                      <div key={level}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">{level}</span>
                          <span className="text-sm text-muted-foreground">{count} skills</span>
                        </div>
                        <Progress value={(count / skills.length) * 100} className="h-2" />
                      </div>
                    ))}
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="skills" className="space-y-6">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-medium">Your Skills</h3>
                      <p className="text-sm text-muted-foreground">{skills.length} skills across multiple categories</p>
                    </div>
                    <Button size="sm" className="hover-elevate active-elevate-2" data-testid="button-add-skill">
                      Add Skill
                    </Button>
                  </div>

                  {skills.length === 0 ? (
                    <div className="py-12 text-center">
                      <Brain className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                      <h4 className="font-medium mb-2">No skills yet</h4>
                      <p className="text-sm text-muted-foreground mb-4">Add your first skill to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {Object.entries(
                        skills.reduce((acc, skill) => {
                          if (!acc[skill.category]) acc[skill.category] = [];
                          acc[skill.category].push(skill);
                          return acc;
                        }, {} as Record<string, Skill[]>)
                      ).map(([category, categorySkills]) => (
                        <div key={category}>
                          <h4 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wide">{category}</h4>
                          <div className="space-y-3">
                            {categorySkills.map((skill) => (
                              <div key={skill.id} className="flex items-center justify-between p-3 rounded-lg border hover-elevate">
                                <div className="flex-1">
                                  <div className="font-medium">{skill.name}</div>
                                  <div className="flex items-center gap-2 mt-1">
                                    <Badge variant="secondary" className="text-xs">{skill.level}</Badge>
                                    {skill.confidence && skill.confidence > 0 && (
                                      <span className="text-xs text-muted-foreground">{skill.confidence}% confidence</span>
                                    )}
                                  </div>
                                </div>
                                <Progress value={skill.level === "Advanced" ? 90 : skill.level === "Intermediate" ? 60 : 30} className="w-24 h-2" />
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>
              </TabsContent>

              <TabsContent value="settings" className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-6">Account Settings</h3>
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={user?.name} className="h-12" data-testid="input-name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={user?.email} disabled className="h-12" />
                      <p className="text-xs text-muted-foreground">Email cannot be changed</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input id="role" defaultValue={user?.role || ""} placeholder="e.g., Software Engineer" className="h-12" data-testid="input-role" />
                    </div>
                    <Button className="hover-elevate active-elevate-2" data-testid="button-save-settings">
                      Save Changes
                    </Button>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-medium mb-4 text-destructive">Danger Zone</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/20 bg-destructive/5">
                      <div>
                        <div className="font-medium">Delete Account</div>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                      </div>
                      <Button variant="destructive" size="sm" className="hover-elevate active-elevate-2" data-testid="button-delete-account">
                        Delete
                      </Button>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
