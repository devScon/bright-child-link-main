import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { HomeworkCard } from "@/components/HomeworkCard";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import {
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  MessageSquare,
  Bell,
  Calendar,
  Trophy,
  Clock,
  CheckCircle,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard/student" },
  { label: "Homework", icon: BookOpen, path: "/dashboard/student/homework" },
  { label: "Progress", icon: TrendingUp, path: "/dashboard/student/progress" },
  { label: "Schedule", icon: Calendar, path: "/dashboard/student/schedule" },
  { label: "Announcements", icon: Bell, path: "/dashboard/student/announcements" },
  { label: "Messages", icon: MessageSquare, path: "/dashboard/student/messages" },
];

const StudentDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar
        items={navItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col md:ml-0">
        <DashboardHeader
          userName="Alex"
          userRole="student"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* Welcome Banner */}
          <section className="gradient-student rounded-3xl p-6 text-primary-foreground">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/20 flex items-center justify-center">
                <Trophy className="w-7 h-7" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Great job this week!</h2>
                <p className="text-primary-foreground/80">You completed 5 assignments and maintained 100% attendance</p>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Attendance"
              value="98%"
              icon={CheckCircle}
              variant="student"
              trend={{ value: 2, isPositive: true }}
            />
            <StatCard
              title="Pending Homework"
              value={3}
              icon={Clock}
              variant="accent"
            />
            <StatCard
              title="Completed"
              value={12}
              icon={BookOpen}
              variant="default"
            />
            <StatCard
              title="Average Grade"
              value="A-"
              icon={TrendingUp}
              variant="teacher"
            />
          </section>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Upcoming Homework */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Upcoming Homework</h2>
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

            {/* Announcements & Schedule */}
            <div className="space-y-6">
              {/* Announcements */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-foreground">Announcements</h2>
                  <button className="text-sm font-semibold text-primary hover:underline">
                    View all
                  </button>
                </div>
                <div className="space-y-3">
                  <AnnouncementCard
                    title="Science Fair Registration"
                    content="Don't forget to register for the science fair by Friday. Great prizes await!"
                    author="Ms. Johnson"
                    time="3 hours ago"
                    isNew
                  />
                  <AnnouncementCard
                    title="Library Hours Extended"
                    content="The school library will now be open until 6 PM on weekdays."
                    author="Principal Smith"
                    time="Yesterday"
                  />
                </div>
              </section>

              {/* Today's Classes */}
              <section>
                <h2 className="text-lg font-bold text-foreground mb-4">Today's Classes</h2>
                <div className="space-y-2">
                  {[
                    { time: "8:00 AM", subject: "Mathematics", room: "Room 101", status: "completed" },
                    { time: "9:30 AM", subject: "Science", room: "Lab 2", status: "current" },
                    { time: "11:00 AM", subject: "English", room: "Room 203", status: "upcoming" },
                    { time: "1:00 PM", subject: "History", room: "Room 105", status: "upcoming" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-3 rounded-xl border ${
                        item.status === "current"
                          ? "bg-student-light border-student/30"
                          : item.status === "completed"
                          ? "bg-secondary/50 border-border opacity-60"
                          : "bg-card border-border"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-muted-foreground w-16">{item.time}</span>
                        <div>
                          <p className="font-semibold text-foreground text-sm">{item.subject}</p>
                          <p className="text-xs text-muted-foreground">{item.room}</p>
                        </div>
                      </div>
                      {item.status === "current" && (
                        <span className="w-2 h-2 rounded-full bg-student animate-pulse" />
                      )}
                    </div>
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

export default StudentDashboard;
