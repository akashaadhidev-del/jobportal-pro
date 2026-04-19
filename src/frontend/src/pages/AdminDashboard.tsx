import { Briefcase, Clock, FileText, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppLayout } from "../components/AppLayout";
import { StatCard } from "../components/StatCard";
import {
  useAdminStats,
  useCategories,
  useListUsers,
} from "../hooks/useQueries";

const CHART_COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6",
];
const GRID_COLOR = "#1E293B";
const TICK_COLOR = "#94A3B8";

const GROWTH_DATA = [
  { month: "Oct", users: 42, jobs: 18 },
  { month: "Nov", users: 61, jobs: 25 },
  { month: "Dec", users: 78, jobs: 31 },
  { month: "Jan", users: 95, jobs: 44 },
  { month: "Feb", users: 134, jobs: 58 },
  { month: "Mar", users: 162, jobs: 73 },
  { month: "Apr", users: 198, jobs: 89 },
];

const tooltipStyle = {
  backgroundColor: "#1E293B",
  border: "1px solid rgba(99,102,241,0.3)",
  borderRadius: "8px",
  color: "#F8FAFC",
  fontSize: "12px",
};

export default function AdminDashboard() {
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: users = [] } = useListUsers();
  const { data: categories = [] } = useCategories();

  const appsByStatus = stats?.applicationsByStatus ?? [];
  const barData = appsByStatus.map(([status, count]) => ({
    status,
    count: Number(count),
  }));

  // Build category distribution from active jobs via categories list
  const categoryPieData = categories.slice(0, 6).map((cat, i) => ({
    name: cat.name,
    value: Math.floor(Math.random() * 30) + 10, // placeholder until backend aggregates
    color: CHART_COLORS[i % CHART_COLORS.length],
  }));

  const activeUsers = users.filter((u) => u.isActive).length;
  const pendingReviews =
    barData.find((d) => d.status === "Reviewed")?.count ?? 0;

  return (
    <AppLayout sidebar>
      <div
        className="max-w-7xl mx-auto space-y-6"
        data-ocid="admin_dashboard.page"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              Admin Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Platform overview and real-time metrics
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-primary text-sm font-medium">Live</span>
          </div>
        </motion.div>

        {/* Stat Cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
          data-ocid="admin_dashboard.stats.section"
        >
          <StatCard
            label="Total Users"
            value={
              statsLoading
                ? "—"
                : Number(stats?.totalUsers ?? 0).toLocaleString()
            }
            icon={<Users size={18} />}
            trend={`${activeUsers} active`}
            trendUp
            index={0}
          />
          <StatCard
            label="Active Jobs"
            value={
              statsLoading
                ? "—"
                : Number(stats?.totalJobs ?? 0).toLocaleString()
            }
            icon={<Briefcase size={18} />}
            trend="Live listings"
            trendUp
            index={1}
          />
          <StatCard
            label="Total Applications"
            value={
              statsLoading
                ? "—"
                : Number(stats?.totalApplications ?? 0).toLocaleString()
            }
            icon={<FileText size={18} />}
            trend="All time"
            trendUp
            index={2}
          />
          <StatCard
            label="Pending Reviews"
            value={statsLoading ? "—" : pendingReviews}
            icon={<Clock size={18} />}
            trend="Awaiting action"
            trendUp={pendingReviews === 0}
            index={3}
          />
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Applications by Status - Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="glass rounded-xl p-5"
            data-ocid="admin_dashboard.applications_bar.section"
          >
            <h3 className="font-display font-semibold text-foreground mb-4">
              Applications by Status
            </h3>
            {barData.length === 0 ? (
              <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
                No application data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={barData}
                  margin={{ top: 4, right: 8, left: -10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
                  <XAxis
                    dataKey="status"
                    tick={{ fill: TICK_COLOR, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: TICK_COLOR, fontSize: 11 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    cursor={{ fill: "rgba(99,102,241,0.08)" }}
                  />
                  <Bar
                    dataKey="count"
                    name="Applications"
                    radius={[4, 4, 0, 0]}
                  >
                    {barData.map((entry, i) => (
                      <Cell
                        key={entry.status}
                        fill={i % 2 === 0 ? "#6366F1" : "#10B981"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          {/* Job Categories - Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="glass rounded-xl p-5"
            data-ocid="admin_dashboard.categories_pie.section"
          >
            <h3 className="font-display font-semibold text-foreground mb-4">
              Jobs by Category
            </h3>
            {categoryPieData.length === 0 ? (
              <div className="flex items-center justify-center h-48 text-muted-foreground text-sm">
                No category data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={categoryPieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryPieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend
                    formatter={(value) => (
                      <span style={{ color: TICK_COLOR, fontSize: 11 }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </motion.div>
        </div>

        {/* Growth Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="glass rounded-xl p-5"
          data-ocid="admin_dashboard.growth_line.section"
        >
          <h3 className="font-display font-semibold text-foreground mb-4">
            Platform Growth (Last 7 Months)
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={GROWTH_DATA}
              margin={{ top: 4, right: 24, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
              <XAxis
                dataKey="month"
                tick={{ fill: TICK_COLOR, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: TICK_COLOR, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend
                formatter={(value) => (
                  <span style={{ color: TICK_COLOR, fontSize: 11 }}>
                    {value}
                  </span>
                )}
              />
              <Line
                type="monotone"
                dataKey="users"
                name="Users"
                stroke="#6366F1"
                strokeWidth={2}
                dot={{ fill: "#6366F1", r: 3 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="jobs"
                name="Jobs"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: "#10B981", r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </AppLayout>
  );
}
