import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RoleCard } from "@/components/RoleCard";
import { GraduationCap, Users, UserCircle, ArrowRight, BookOpen, Bell, MessageSquare, CheckCircle } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const handleRoleSelect = (role: "teacher" | "student" | "parent") => {
    navigate(`/auth?role=${role}`);
  };

  const features = [
    { icon: BookOpen, title: "Assignments", description: "Create, submit, and track homework" },
    { icon: CheckCircle, title: "Attendance", description: "Real-time attendance tracking" },
    { icon: Bell, title: "Announcements", description: "Stay updated with class news" },
    { icon: MessageSquare, title: "Chat", description: "Connect with teachers and parents" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="container relative py-12 md:py-20">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center shadow-glow">
              <GraduationCap className="w-7 h-7 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-foreground">ClassBuddy</span>
          </div>

          {/* Hero Content */}
          <div className="max-w-2xl mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6 leading-tight">
              Learning made{" "}
              <span className="text-primary">simple</span> for everyone
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Connect teachers, students, and parents in one friendly platform. 
              Track progress, manage homework, and stay connected.
            </p>
            <Button variant="hero" size="xl" onClick={() => document.getElementById('roles')?.scrollIntoView({ behavior: 'smooth' })}>
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-4 rounded-2xl bg-card border border-border shadow-card animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground mb-1">{feature.title}</h3>
                <p className="text-xs text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Role Selection */}
      <section id="roles" className="container py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose your role
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Select how you'll use ClassBuddy to get a personalized experience
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <RoleCard
            role="teacher"
            title="Teacher"
            description="Manage classes, track attendance, create assignments, and communicate with parents"
            icon={GraduationCap}
            onClick={() => handleRoleSelect("teacher")}
          />
          <RoleCard
            role="student"
            title="Student"
            description="View homework, submit assignments, track your progress, and stay organized"
            icon={Users}
            onClick={() => handleRoleSelect("student")}
          />
          <RoleCard
            role="parent"
            title="Parent"
            description="Monitor your child's progress, view attendance, and communicate with teachers"
            icon={UserCircle}
            onClick={() => handleRoleSelect("parent")}
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2024 ClassBuddy. Making education more connected.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
