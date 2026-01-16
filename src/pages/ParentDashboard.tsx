import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { HomeworkCard } from "@/components/HomeworkCard";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import {
  LayoutDashboard,
  ClipboardCheck,
  BookOpen,
  TrendingUp,
  MessageSquare,
  Bell,
  Calendar,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard/parent" },
  { label: "Attendance", icon: ClipboardCheck, path: "/dashboard/parent/attendance" },
  { label: "Homework", icon: BookOpen, path: "/dashboard/parent/homework" },
  { label: "Progress", icon: TrendingUp, path: "/dashboard/parent/progress" },
  { label: "Announcements", icon: Bell, path: "/dashboard/parent/announcements" },
  { label: "Messages", icon: MessageSquare, path: "/dashboard/parent/messages" },
];

const children = [
  { id: 1, name: "Alex", grade: "Grade 5A", avatar: "A" },
  { id: 2, name: "Emma", grade: "Grade 3B", avatar: "E" },
];

const ParentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedChild, setSelectedChild] = useState(children[0]);

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar
        items={navItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col md:ml-0">
        <DashboardHeader
          userName="Mrs. Anderson"
          userRole="parent"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* Child Selector */}
          <section className="flex gap-3 overflow-x-auto pb-2">
            {children.map((child) => (
              <button
                key={child.id}
                onClick={() => setSelectedChild(child)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-2xl border-2 transition-all min-w-max",
                  selectedChild.id === child.id
                    ? "border-parent bg-parent-light"
                    : "border-border bg-card hover:border-parent/30"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-primary-foreground",
                  selectedChild.id === child.id ? "gradient-parent" : "bg-muted text-muted-foreground"
                )}>
                  {child.avatar}
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">{child.name}</p>
                  <p className="text-xs text-muted-foreground">{child.grade}</p>
                </div>
              </button>
            ))}
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Attendance"
              value="98%"
              icon={ClipboardCheck}
              variant="parent"
              trend={{ value: 2, isPositive: true }}
            />
            <StatCard
              title="Pending Homework"
              value={3}
              icon={BookOpen}
              variant="accent"
            />
            <StatCard
              title="Average Grade"
              value="A-"
              icon={TrendingUp}
              variant="teacher"
            />
            <StatCard
              title="Announcements"
              value={2}
              icon={Bell}
              variant="student"
              subtitle="Unread"
            />
          </section>

          {/* Attendance Summary */}
          <section className="p-5 rounded-2xl bg-card border border-border shadow-card">
            <h2 className="text-lg font-bold text-foreground mb-4">This Week's Attendance</h2>
            <div className="flex gap-2">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => {
                const isToday = i === 2;
                const status = i < 3 ? "present" : i === 3 ? "today" : "upcoming";
                return (
                  <div key={day} className="flex-1 text-center">
                    <p className="text-xs text-muted-foreground mb-2">{day}</p>
                    <div
                      className={cn(
                        "aspect-square rounded-xl flex items-center justify-center",
                        status === "present" && "bg-success/10 text-success",
                        status === "today" && "gradient-parent text-primary-foreground",
                        status === "upcoming" && "bg-secondary text-muted-foreground"
                      )}
                    >
                      {status === "present" && "✓"}
                      {status === "today" && "•"}
                      {status === "upcoming" && "-"}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Child's Homework */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">{selectedChild.name}'s Homework</h2>
                <button className="text-sm font-semibold text-primary hover:underline">
                  View all
                </button>
              </div>
              <div className="space-y-3">
                <HomeworkCard
                  subject="Mathematics"
                  title="Chapter 5 Exercises"
                  dueDate="Tomorrow"
                  status="pending"
                />
                <HomeworkCard
                  subject="Science"
                  title="Lab Report: Photosynthesis"
                  dueDate="Jan 18"
                  status="pending"
                />
                <HomeworkCard
                  subject="English"
                  title="Essay: My Hero"
                  dueDate="Jan 15"
                  status="submitted"
                />
                <HomeworkCard
                  subject="History"
                  title="World War II Timeline"
                  dueDate="Jan 12"
                  status="graded"
                  grade="A"
                />
              </div>
            </section>

            {/* Announcements & Messages */}
            <div className="space-y-6">
              {/* Announcements */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-foreground">School Announcements</h2>
                  <button className="text-sm font-semibold text-primary hover:underline">
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  <AnnouncementCard
                    title="Parent-Teacher Meeting"
                    content="Reminder: The parent-teacher meeting is scheduled for this Friday at 3 PM."
                    author="Ms. Johnson"
                    time="2 hours ago"
                    isNew
                  />
                  <AnnouncementCard
                    title="Science Fair Registration"
                    content="Please help your child register for the science fair by this Friday."
                    author="Ms. Johnson"
                    time="Yesterday"
                  />
                </div>
              </section>

              {/* Quick Contact */}
              <section className="p-5 rounded-2xl bg-card border border-border shadow-card">
                <h2 className="text-lg font-bold text-foreground mb-4">Teachers</h2>
                <div className="space-y-3">
                  {[
                    { name: "Ms. Johnson", subject: "Mathematics & Science", unread: 1 },
                    { name: "Mr. Davis", subject: "English & History", unread: 0 },
                  ].map((teacher) => (
                    <button
                      key={teacher.name}
                      className="w-full flex items-center justify-between p-3 rounded-xl border border-border hover:bg-secondary transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl gradient-teacher flex items-center justify-center text-primary-foreground font-bold">
                          {teacher.name.charAt(0)}
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-foreground text-sm">{teacher.name}</p>
                          <p className="text-xs text-muted-foreground">{teacher.subject}</p>
                        </div>
                      </div>
                      {teacher.unread > 0 && (
                        <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                          {teacher.unread}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ParentDashboard;
