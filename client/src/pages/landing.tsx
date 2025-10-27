import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Rocket, TrendingUp, Target, BookOpen, Users, ArrowRight, Check } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-8 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold tracking-tight">SkillSync</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/auth">
              <Button variant="ghost" data-testid="link-sign-in" className="hover-elevate active-elevate-2">
                Sign In
              </Button>
            </Link>
            <Link href="/auth">
              <Button data-testid="button-get-started-nav" className="hover-elevate active-elevate-2">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                AI-Powered Career Intelligence
              </div>
              <h1 className="text-6xl font-bold tracking-tight leading-tight">
                Sync your skills with the <span className="text-primary">future</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transform your career with AI-powered skill analysis, personalized learning paths, and real-time market insights. Your AI career co-pilot is here.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href="/auth">
                  <Button size="lg" className="px-8 py-6 text-lg hover-elevate active-elevate-2" data-testid="button-start-journey">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg hover-elevate active-elevate-2" data-testid="button-explore-features">
                  Explore Features
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-2xl font-bold">10k+</div>
                  <div className="text-sm text-muted-foreground">Skills Tracked</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">5000+</div>
                  <div className="text-sm text-muted-foreground">Careers Launched</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">98%</div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
              </div>
            </div>
            
            {/* Hero Visual - Network Animation */}
            <div className="relative">
              <div className="relative w-full h-[500px] rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-muted/20 border border-border flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(66,153,225,0.1),transparent_50%)]" />
                <div className="relative grid grid-cols-3 gap-4 p-8">
                  {["React", "Node.js", "TypeScript", "Python", "AWS", "Docker", "GraphQL", "AI/ML", "Design"].map((skill, i) => (
                    <div
                      key={skill}
                      className="px-4 py-2 rounded-full bg-background/80 backdrop-blur-sm border border-border text-sm font-medium text-center hover-elevate"
                      style={{
                        animation: `float ${3 + (i % 3)}s ease-in-out infinite`,
                        animationDelay: `${i * 0.2}s`
                      }}
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="py-20 px-6 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold mb-4">Accelerate Your Career Growth</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Leverage AI to identify skill gaps, discover opportunities, and build a personalized roadmap to your dream role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-8 hover-elevate active-elevate-2 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-3">AI Skill Analysis</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Upload your resume or describe your experience. Our AI analyzes your skills, identifies strengths, and reveals gaps to fill.
              </p>
              <button className="text-primary text-sm font-medium hover:underline" data-testid="link-learn-more-ai">
                Learn more →
              </button>
            </Card>

            <Card className="p-8 hover-elevate active-elevate-2 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Rocket className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-3">Personalized Learning Paths</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Get custom roadmaps tailored to your goals. Track progress, complete milestones, and achieve your career objectives faster.
              </p>
              <button className="text-primary text-sm font-medium hover:underline" data-testid="link-learn-more-paths">
                Learn more →
              </button>
            </Card>

            <Card className="p-8 hover-elevate active-elevate-2 transition-transform hover:-translate-y-1">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-medium mb-3">Real-Time Progress Tracking</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Visualize your skill universe with interactive charts. Monitor growth, celebrate wins, and stay motivated on your journey.
              </p>
              <button className="text-primary text-sm font-medium hover:underline" data-testid="link-learn-more-tracking">
                Learn more →
              </button>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold mb-4">How SkillSync Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Four simple steps to transform your career trajectory
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "01", title: "Sign Up", desc: "Create your account and complete quick onboarding", icon: Users },
              { num: "02", title: "Analyze Skills", desc: "Upload resume or manually input your expertise", icon: Brain },
              { num: "03", title: "Get Your Roadmap", desc: "Receive personalized learning path recommendations", icon: Target },
              { num: "04", title: "Track & Grow", desc: "Monitor progress and achieve career milestones", icon: TrendingUp },
            ].map((step, i) => (
              <div key={i} className="relative">
                {i < 3 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-0.5 border-t-2 border-dashed border-border" />
                )}
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4 relative z-10">
                    <step.icon className="h-10 w-10 text-primary" />
                  </div>
                  <div className="text-xs font-medium text-primary tracking-wide uppercase mb-2">{step.num}</div>
                  <h3 className="text-lg font-medium mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 px-6 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-semibold mb-4">Trusted by Professionals Worldwide</h2>
            <p className="text-xl text-muted-foreground">See what our users are saying</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                quote: "SkillSync helped me transition from marketing to data science in just 6 months. The AI recommendations were spot-on!",
                name: "Sarah Chen",
                role: "Data Scientist",
                company: "TechCorp"
              },
              {
                quote: "The personalized learning paths saved me hundreds of hours of research. I knew exactly what to learn and in what order.",
                name: "Michael Rodriguez",
                role: "Full Stack Developer",
                company: "StartupXYZ"
              },
              {
                quote: "Best career tool I've used. The skill gap analysis was eye-opening and the progress tracking keeps me motivated.",
                name: "Emily Watson",
                role: "Product Manager",
                company: "Innovation Labs"
              }
            ].map((testimonial, i) => (
              <Card key={i} className="p-6 hover-elevate">
                <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role} at {testimonial.company}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6 md:px-8 bg-gradient-to-br from-primary/10 via-accent/10 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-semibold mb-4">Ready to Accelerate Your Career?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of professionals who are already advancing their careers with SkillSync
          </p>
          <Link href="/auth">
            <Button size="lg" className="px-8 py-6 text-lg hover-elevate active-elevate-2" data-testid="button-get-started-cta">
              Get Started for Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
          <p className="text-sm text-muted-foreground mt-8">
            Trusted by 10,000+ professionals worldwide
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                  <Brain className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-semibold">SkillSync</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered career guidance for the modern professional.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Features</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
                <li><a href="#" className="hover:text-foreground">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t text-center text-sm text-muted-foreground">
            © 2025 SkillSync. All rights reserved.
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}
