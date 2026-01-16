import { cn } from "@/lib/utils";
import { Calendar, CheckCircle2, Clock, FileText } from "lucide-react";

interface HomeworkCardProps {
  subject: string;
  title: string;
  dueDate: string;
  status: "pending" | "submitted" | "overdue" | "graded";
  grade?: string;
  onClick?: () => void;
}

const statusStyles = {
  pending: {
    bg: "bg-accent/10",
    text: "text-accent",
    label: "Pending",
    icon: Clock,
  },
  submitted: {
    bg: "bg-student/10",
    text: "text-student",
    label: "Submitted",
    icon: CheckCircle2,
  },
  overdue: {
    bg: "bg-destructive/10",
    text: "text-destructive",
    label: "Overdue",
    icon: Clock,
  },
  graded: {
    bg: "bg-success/10",
    text: "text-success",
    label: "Graded",
    icon: CheckCircle2,
  },
};

export function HomeworkCard({ subject, title, dueDate, status, grade, onClick }: HomeworkCardProps) {
  const styles = statusStyles[status];
  const StatusIcon = styles.icon;

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full p-4 rounded-2xl bg-card border border-border text-left",
        "transition-all duration-200 hover:shadow-card hover:border-primary/20"
      )}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex-1">
          <span className="text-xs font-semibold text-primary uppercase tracking-wide">
            {subject}
          </span>
          <h4 className="font-bold text-foreground mt-1">{title}</h4>
        </div>
        <div className={cn("flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold", styles.bg, styles.text)}>
          <StatusIcon className="w-3 h-3" />
          <span>{styles.label}</span>
        </div>
      </div>
      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>Due: {dueDate}</span>
        </div>
        {grade && (
          <span className="text-sm font-bold text-success">{grade}</span>
        )}
      </div>
    </button>
  );
}
