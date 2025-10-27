import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, X, Loader2, Calendar, Target, Book, Video, FileText, Code } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const STEPS = [
  { id: 1, name: "Basic Info", description: "Tell us about yourself" },
  { id: 2, name: "Skills", description: "What are you good at?" },
  { id: 3, name: "Career Goal", description: "Where do you want to go?" },
  { id: 4, name: "Preferences", description: "How do you learn best?" },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { user, updateUser } = useAuth();
  const { toast } = useToast();

  // Step 1: Basic Info
  const [basicInfo, setBasicInfo] = useState({
    role: "",
    experienceYears: 0,
  });

  // Step 2: Skills
  const [skills, setSkills] = useState<Array<{ name: string; level: string }>>([]);
  const [skillInput, setSkillInput] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");

  // Step 3: Career Goal
  const [careerGoal, setCareerGoal] = useState({
    desiredRole: "",
    timeline: "6mo",
  });

  // Step 4: Preferences
  const [preferences, setPreferences] = useState<string[]>([]);

  const addSkill = () => {
    if (skillInput.trim() && skills.length < 10) {
      setSkills([...skills, { name: skillInput.trim(), level: selectedLevel }]);
      setSkillInput("");
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const togglePreference = (pref: string) => {
    setPreferences(prev =>
      prev.includes(pref) ? prev.filter(p => p !== pref) : [...prev, pref]
    );
  };

  const handleNext = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = async () => {
    if (!user) return;
    
    setIsLoading(true);
    
    try {
      // Update user profile with onboarding data
      const updatedUser = await apiRequest<any>("PATCH", `/api/users/${user.id}`, {
        role: basicInfo.role,
        experienceYears: basicInfo.experienceYears,
        onboarded: true,
        preferences: {
          learningFormats: preferences,
          careerGoal: careerGoal.desiredRole,
          timeline: careerGoal.timeline,
        },
      });

      // Add skills
      for (const skill of skills) {
        await apiRequest("POST", "/api/skills", {
          userId: user.id,
          name: skill.name,
          level: skill.level,
          category: "General", // Will be analyzed later
          confidence: 75,
        });
      }

      updateUser({ ...user, onboarded: true });
      
      toast({
        title: "Onboarding complete!",
        description: "Your profile has been set up successfully.",
      });
      
      setLocation("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to complete onboarding",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                      step.id < currentStep
                        ? "bg-primary border-primary text-primary-foreground"
                        : step.id === currentStep
                        ? "border-primary text-primary bg-background"
                        : "border-border text-muted-foreground bg-background"
                    }`}
                    data-testid={`step-indicator-${step.id}`}
                  >
                    {step.id < currentStep ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-medium">{step.id}</span>
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <div className={`text-xs font-medium ${step.id === currentStep ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.name}
                    </div>
                  </div>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${step.id < currentStep ? "bg-primary" : "bg-border"}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <Card className="p-8 md:p-12">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-2">Tell us about yourself</h2>
                <p className="text-muted-foreground">Help us personalize your experience</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="role">Current Role</Label>
                  <Select value={basicInfo.role} onValueChange={(value) => setBasicInfo({ ...basicInfo, role: value })}>
                    <SelectTrigger id="role" className="h-12" data-testid="select-role">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="developer">Software Developer</SelectItem>
                      <SelectItem value="designer">Designer</SelectItem>
                      <SelectItem value="product">Product Manager</SelectItem>
                      <SelectItem value="data">Data Scientist</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">Years of Experience</Label>
                  <div className="space-y-4">
                    <Input
                      id="experience"
                      type="range"
                      min="0"
                      max="20"
                      step="1"
                      value={basicInfo.experienceYears}
                      onChange={(e) => setBasicInfo({ ...basicInfo, experienceYears: parseInt(e.target.value) })}
                      className="w-full"
                      data-testid="input-experience"
                    />
                    <div className="text-center text-lg font-medium font-mono">{basicInfo.experienceYears} years</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-2">What are your top skills?</h2>
                <p className="text-muted-foreground">Add up to 10 skills you're proficient in</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="e.g., React, Python, Leadership..."
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                    className="h-12"
                    data-testid="input-skill-name"
                  />
                  <Select value={selectedLevel} onValueChange={(value: any) => setSelectedLevel(value)}>
                    <SelectTrigger className="w-40 h-12" data-testid="select-skill-level">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    onClick={addSkill}
                    disabled={!skillInput.trim() || skills.length >= 10}
                    className="h-12 hover-elevate active-elevate-2"
                    data-testid="button-add-skill"
                  >
                    Add
                  </Button>
                </div>

                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-4 rounded-lg bg-muted/30 border min-h-[100px]">
                    {skills.map((skill, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="pl-3 pr-2 py-1.5 gap-2"
                        data-testid={`skill-badge-${index}`}
                      >
                        <span>{skill.name}</span>
                        <span className="text-xs text-muted-foreground">({skill.level})</span>
                        <button
                          onClick={() => removeSkill(index)}
                          className="ml-1 hover:text-destructive"
                          data-testid={`button-remove-skill-${index}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}

                {skills.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    No skills added yet. Start by adding your top skills above.
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-2">What's your career goal?</h2>
                <p className="text-muted-foreground">Tell us about your aspirations</p>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="desired-role">Desired Role or Position</Label>
                  <Textarea
                    id="desired-role"
                    placeholder="e.g., Senior Software Engineer at a tech startup, Lead Product Designer..."
                    value={careerGoal.desiredRole}
                    onChange={(e) => setCareerGoal({ ...careerGoal, desiredRole: e.target.value })}
                    className="min-h-32"
                    data-testid="input-career-goal"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Timeline to achieve this goal</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { value: "3mo", label: "3 months", icon: Target },
                      { value: "6mo", label: "6 months", icon: Calendar },
                      { value: "12mo", label: "12 months", icon: Calendar },
                      { value: "24mo", label: "24 months", icon: Calendar },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setCareerGoal({ ...careerGoal, timeline: option.value })}
                        className={`p-4 rounded-lg border-2 transition-all hover-elevate active-elevate-2 ${
                          careerGoal.timeline === option.value
                            ? "border-primary bg-primary/5"
                            : "border-border"
                        }`}
                        data-testid={`button-timeline-${option.value}`}
                      >
                        <option.icon className={`h-6 w-6 mx-auto mb-2 ${careerGoal.timeline === option.value ? "text-primary" : "text-muted-foreground"}`} />
                        <div className="text-sm font-medium">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-2">How do you learn best?</h2>
                <p className="text-muted-foreground">Select your preferred learning formats</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: "video", label: "Video Tutorials", icon: Video, desc: "Learn through video courses and tutorials" },
                  { id: "articles", label: "Articles & Blogs", icon: FileText, desc: "Read documentation and articles" },
                  { id: "interactive", label: "Interactive Coding", icon: Code, desc: "Hands-on coding challenges" },
                  { id: "books", label: "Books & eBooks", icon: Book, desc: "Deep dive with comprehensive books" },
                ].map((pref) => (
                  <button
                    key={pref.id}
                    type="button"
                    onClick={() => togglePreference(pref.id)}
                    className={`p-6 rounded-lg border-2 text-left transition-all hover-elevate active-elevate-2 ${
                      preferences.includes(pref.id)
                        ? "border-primary bg-primary/5"
                        : "border-border"
                    }`}
                    data-testid={`button-preference-${pref.id}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${preferences.includes(pref.id) ? "bg-primary/10" : "bg-muted"}`}>
                        <pref.icon className={`h-6 w-6 ${preferences.includes(pref.id) ? "text-primary" : "text-muted-foreground"}`} />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium mb-1">{pref.label}</div>
                        <div className="text-sm text-muted-foreground">{pref.desc}</div>
                      </div>
                      {preferences.includes(pref.id) && (
                        <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="ghost"
            onClick={handleBack}
            disabled={currentStep === 1 || isLoading}
            className="hover-elevate active-elevate-2"
            data-testid="button-back"
          >
            Back
          </Button>
          
          {currentStep < STEPS.length ? (
            <Button
              onClick={handleNext}
              disabled={isLoading}
              className="hover-elevate active-elevate-2"
              data-testid="button-continue"
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={isLoading}
              className="hover-elevate active-elevate-2"
              data-testid="button-complete"
            >
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Complete Onboarding
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
