import { useState } from "react";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Brain, Search, TrendingUp, ArrowLeft, Plus, Sparkles } from "lucide-react";

const TRENDING_SKILLS = [
  { name: "TypeScript", trend: 15, category: "Programming", demand: "High" },
  { name: "React", trend: 12, category: "Frontend", demand: "High" },
  { name: "Python", trend: 18, category: "Programming", demand: "Very High" },
  { name: "Machine Learning", trend: 25, category: "AI/ML", demand: "Very High" },
  { name: "Docker", trend: 8, category: "DevOps", demand: "High" },
  { name: "AWS", trend: 10, category: "Cloud", demand: "High" },
  { name: "Node.js", trend: 7, category: "Backend", demand: "High" },
  { name: "Kubernetes", trend: 14, category: "DevOps", demand: "Very High" },
  { name: "GraphQL", trend: 9, category: "Backend", demand: "Medium" },
];

const CATEGORIES = ["All", "Programming", "Frontend", "Backend", "AI/ML", "DevOps", "Cloud", "Design"];

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills = TRENDING_SKILLS.filter(skill => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || skill.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold mb-4">Explore Trending Skills</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Discover in-demand skills and stay ahead in your career
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for skills, technologies, frameworks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-14 pl-12 pr-4 text-base"
                data-testid="input-search"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 justify-center overflow-x-auto pb-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="hover-elevate active-elevate-2 flex-shrink-0"
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Trending Skills Heatmap */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            Trending This Month
          </h2>
          <Card className="p-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {TRENDING_SKILLS.sort((a, b) => b.trend - a.trend).slice(0, 8).map((skill, i) => (
                <div
                  key={skill.name}
                  className="relative p-6 rounded-lg border bg-gradient-to-br from-primary/5 to-accent/5 hover-elevate active-elevate-2 cursor-pointer group"
                  style={{
                    opacity: 1 - (i * 0.08)
                  }}
                  data-testid={`trending-skill-${i}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary" className="text-xs">{skill.category}</Badge>
                    <div className="text-xs font-medium text-green-500">+{skill.trend}%</div>
                  </div>
                  <h3 className="font-medium mb-1">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">Demand: {skill.demand}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Skills Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">All Skills</h2>
            <div className="text-sm text-muted-foreground">
              {filteredSkills.length} skills found
            </div>
          </div>

          {filteredSkills.length === 0 ? (
            <Card className="p-12 text-center">
              <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-medium mb-2">No skills found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSkills.map((skill, i) => (
                <Card key={skill.name} className="p-6 hover-elevate active-elevate-2 cursor-pointer" data-testid={`skill-card-${i}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium mb-1">{skill.name}</h3>
                      <Badge variant="secondary" className="text-xs">{skill.category}</Badge>
                    </div>
                    <div className="text-sm font-medium text-green-500">
                      <TrendingUp className="h-4 w-4 inline mr-1" />
                      +{skill.trend}%
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Market Demand</span>
                      <span className={`font-medium ${
                        skill.demand === "Very High" ? "text-green-500" :
                        skill.demand === "High" ? "text-primary" :
                        "text-muted-foreground"
                      }`}>
                        {skill.demand}
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{
                          width: skill.demand === "Very High" ? "90%" :
                                 skill.demand === "High" ? "70%" : "50%"
                        }}
                      />
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1 hover-elevate active-elevate-2" data-testid={`button-add-${i}`}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                      <Button size="sm" variant="outline" className="hover-elevate active-elevate-2" data-testid={`button-learn-${i}`}>
                        Learn More
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* AI Recommendations CTA */}
        <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-primary/10 via-accent/10 to-background">
          <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Want Personalized Recommendations?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let our AI analyze your current skills and career goals to suggest the most relevant skills for you to learn next
          </p>
          <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-get-recommendations">
            <Sparkles className="h-5 w-5 mr-2" />
            Get AI Recommendations
          </Button>
        </Card>
      </main>
    </div>
  );
}
