import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  role: "teacher" | "student" | "parent";
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
}

const roleStyles = {
  teacher: {
    bg: "bg-teacher-light",
    border: "border-teacher/20",
    iconBg: "gradient-teacher",
    hover: "hover:border-teacher/40",
  },
  student: {
    bg: "bg-student-light",
    border: "border-student/20",
    iconBg: "gradient-student",
    hover: "hover:border-student/40",
  },
  parent: {
    bg: "bg-parent-light",
    border: "border-parent/20",
    iconBg: "gradient-parent",
    hover: "hover:border-parent/40",
  },
};

export function RoleCard({ role, title, description, icon: Icon, onClick }: RoleCardProps) {
  const styles = roleStyles[role];

  return (
    <button
      onClick={onClick}
      className={cn(
        "role-card w-full text-left border-2",
        styles.bg,
        styles.border,
        styles.hover,
        "group"
      )}
    >
      <div
        className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center mb-4",
          "transition-transform duration-300 group-hover:scale-110",
          styles.iconBg
        )}
      >
        <Icon className="w-7 h-7 text-primary-foreground" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </button>
  );
}
