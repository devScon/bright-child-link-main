import { cn } from "@/lib/utils";
import { Clock, User } from "lucide-react";

interface AnnouncementCardProps {
  title: string;
  content: string;
  author: string;
  time: string;
  isNew?: boolean;
}

export function AnnouncementCard({ title, content, author, time, isNew }: AnnouncementCardProps) {
  return (
    <div className={cn(
      "p-4 rounded-2xl bg-card border border-border transition-all duration-200",
      "hover:shadow-card cursor-pointer",
      isNew && "border-l-4 border-l-accent"
    )}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <h4 className="font-bold text-foreground">{title}</h4>
        {isNew && (
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-accent/10 text-accent">
            New
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{content}</p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <User className="w-3 h-3" />
          <span>{author}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
}
