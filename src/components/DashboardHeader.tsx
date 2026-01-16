import { Bell, Menu, Search } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  userName: string;
  userRole: "teacher" | "student" | "parent";
  onMenuClick?: () => void;
}

const roleLabels = {
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
};

const roleColors = {
  teacher: "bg-teacher",
  student: "bg-student",
  parent: "bg-parent",
};

export function DashboardHeader({ userName, userRole, onMenuClick }: DashboardHeaderProps) {
  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <header className="sticky top-0 z-40 glass border-b border-border/50">
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div>
            <p className="text-sm text-muted-foreground">{greeting()}</p>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-foreground">{userName}</h1>
              <span
                className={cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full text-primary-foreground",
                  roleColors[userRole]
                )}
              >
                {roleLabels[userRole]}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
          </Button>
          <div className="w-9 h-9 rounded-full gradient-hero flex items-center justify-center text-primary-foreground font-bold text-sm ml-1">
            {userName.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
