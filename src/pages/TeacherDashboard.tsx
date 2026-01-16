import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { QuickAction } from "@/components/QuickAction";
import { AnnouncementCard } from "@/components/AnnouncementCard";
import {
  LayoutDashboard,
  Users,
  ClipboardCheck,
  FileText,
  MessageSquare,
  Bell,
  Calendar,
  UserPlus,
  FilePlus,
  Megaphone,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard/teacher" },
  { label: "Attendance", icon: ClipboardCheck, path: "/dashboard/teacher/attendance" },
  { label: "Assignments", icon: FileText, path: "/dashboard/teacher/assignments" },
  { label: "Students", icon: Users, path: "/dashboard/teacher/students" },
  { label: "Announcements", icon: Bell, path: "/dashboard/teacher/announcements" },
  { label: "Messages", icon: MessageSquare, path: "/dashboard/teacher/messages" },
];

const TeacherDashboard = () => {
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
          userName="Ms. Johnson"
          userRole="teacher"
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* Stats */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              title="Total Students"
              value={32}
              icon={Users}
              variant="teacher"
              trend={{ value: 2, isPositive: true }}
            />
            <StatCard
              title="Today's Attendance"
              value="94%"
              icon={ClipboardCheck}
              variant="default"
              subtitle="30 present"
            />
            <StatCard
              title="Pending Assignments"
              value={5}
              icon={FileText}
              variant="accent"
            />
            <StatCard
              title="Unread Messages"
              value={8}
              icon={MessageSquare}
              variant="student"
            />
          </section>

          {/* Quick Actions */}
          <section>
            <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
            <div className="grid grid-cols-4 gap-3">
              <QuickAction
                label="Take Attendance"
                icon={ClipboardCheck}
                variant="teacher"
                onClick={() => {}}
              />
              <QuickAction
                label="New Assignment"
                icon={FilePlus}
                variant="accent"
                onClick={() => {}}
              />
              <QuickAction
                label="Announcement"
                icon={Megaphone}
                variant="student"
                onClick={() => {}}
              />
              <QuickAction
                label="Schedule"
                icon={Calendar}
                variant="parent"
                onClick={() => {}}
              />
            </div>
          </section>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Announcements */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Recent Announcements</h2>
                <button className="text-sm font-semibold text-primary hover:underline">
                  View all
                </button>
              </div>
              <div className="space-y-3">
                <AnnouncementCard
                  title="Parent-Teacher Meeting"
                  content="Reminder: The parent-teacher meeting is scheduled for this Friday at 3 PM in the auditorium."
                  author="You"
                  time="2 hours ago"
                  isNew
                />
                <AnnouncementCard
                  title="Science Project Deadline"
                  content="All science projects must be submitted by next Monday. Late submissions will not be accepted."
                  author="You"
                  time="Yesterday"
                />
                <AnnouncementCard
                  title="Field Trip Permission"
                  content="Please ensure all permission slips for the museum field trip are submitted by Wednesday."
                  author="You"
                  time="2 days ago"
                />
              </div>
            </section>

            {/* Today's Schedule */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-foreground">Today's Schedule</h2>
                <button className="text-sm font-semibold text-primary hover:underline">
                  Full schedule
                </button>
              </div>
              <div className="space-y-3">
                {[
                  { time: "8:00 AM", subject: "Mathematics", class: "Grade 5A", status: "completed" },
                  { time: "9:30 AM", subject: "Science", class: "Grade 5B", status: "current" },
                  { time: "11:00 AM", subject: "Mathematics", class: "Grade 6A", status: "upcoming" },
                  { time: "1:00 PM", subject: "Science Lab", class: "Grade 5A", status: "upcoming" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-2xl border transition-all ${
                      item.status === "current"
                        ? "bg-teacher-light border-teacher/30"
                        : item.status === "completed"
                        ? "bg-secondary border-border opacity-60"
                        : "bg-card border-border"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{item.time}</p>
                        <p className="font-bold text-foreground">{item.subject}</p>
                        <p className="text-sm text-muted-foreground">{item.class}</p>
                      </div>
                      {item.status === "current" && (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teacher text-primary-foreground">
                          Now
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TeacherDashboard;
