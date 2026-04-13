
import { Camera, LayoutDashboard, UserPlus, CalendarDays, Images, Heart } from "lucide-react";
import { StatCards } from "./StatCards";
import { RecentLeadsTable } from "./recent-leads-table";
const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/", active: true },
  { label: "Leads", icon: UserPlus, href: "/leads" },
  { label: "Calendar", icon: CalendarDays, href: "/calendar" },
  { label: "Galleries", icon: Images, href: "/galleries" },
  { label: "Favorites", icon: Heart, href: "/favorites" },
];

export default function Dashboard() {
  return (
    <div>
       <main className="flex-1 overflow-auto">
          <div className="container mx-auto space-y-6 p-6">
            {/* Page Title */}
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Welcome back, Sarah. Here&apos;s what&apos;s happening with your studio.
              </p>
            </div>

            {/* Stat Cards */}
            <StatCards />

            {/* Main Content Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Leads Table */}
              <div className="lg:col-span-2">
                <RecentLeadsTable />
              </div>

              {/* Upcoming Shoots */}
              {/* <UpcomingShoots /> */}

              {/* Recent Galleries */}
              {/* <RecentGalleriesTable /> */}
            </div>
          </div>
        </main>

      {/* <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Recent Leads (Coming Soon)</h3>
            <p>Leads table will be here.</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold mb-4">Upcoming Shoots (Coming Soon)</h3>
            <p>Calendar integration coming soon.</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 mt-6">
          <h3 className="text-lg font-semibold mb-4">Recent Galleries (Coming Soon)</h3>
          <p>Gallery previews will be here.</p>
        </div>
      </main> */}
    </div>
  );
}
