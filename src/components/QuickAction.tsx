import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface QuickActionProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: "default" | "teacher" | "student" | "parent" | "accent";
}

const variantStyles = {
  default: "bg-primary/10 text-primary hover:bg-primary/20",
  teacher: "bg-teacher-light text-teacher hover:bg-teacher/20",
  student: "bg-student-light text-student hover:bg-student/20",
  parent: "bg-parent-light text-parent hover:bg-parent/20",
  accent: "bg-accent/10 text-accent hover:bg-accent/20",
};

export function QuickAction({ label, icon: Icon, onClick, variant = "default" }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 rounded-2xl",
        "transition-all duration-200 hover:scale-105",
        variantStyles[variant]
      )}
    >
      <Icon className="w-6 h-6" />
      <span className="text-xs font-semibold text-center">{label}</span>
    </button>
  );
}
