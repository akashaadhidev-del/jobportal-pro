import { Building2, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import {
  Area,
  AreaChart,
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
import {
  useActiveJobs,
  useAdminStats,
  useCategories,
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
const tooltipStyle = {
  backgroundColor: "#1E293B",
  border: "1px solid rgba(99,102,241,0.3)",
  borderRadius: "8px",
  color: "#F8FAFC",
  fontSize: "12px",
};

// Mock growth data (7 months)
const GROWTH_DATA = [
  { month: "Oct", users: 42, jobs: 18, applications: 95 },
  { month: "Nov", users: 61, jobs: 25, applications: 140 },
  { month: "Dec", users: 78, jobs: 31, applications: 178 },
  { month: "Jan", users: 95, jobs: 44, applications: 212 },
  { month: "Feb", users: 134, jobs: 58, applications: 287 },
  { month: "Mar", users: 162, jobs: 73, applications: 341 },
  { month: "Apr", users: 198, jobs: 89, applications: 403 },
];

// Top hiring companies with Clearbit logos
const TOP_COMPANIES = [
  {
    name: "Google",
    logo: "https://logo.clearbit.com/google.com",
    jobs: 24,
    applications: 312,
  },
  {
    name: "Meta",
    logo: "https://logo.clearbit.com/meta.com",
    jobs: 18,
    applications: 256,
  },
  {
    name: "Microsoft",
    logo: "https://logo.clearbit.com/microsoft.com",
    jobs: 22,
    applications: 287,
  },
  {
    name: "Amazon",
    logo: "https://logo.clearbit.com/amazon.com",
    jobs: 31,
    applications: 398,
  },
  {
    name: "Apple",
    logo: "https://logo.clearbit.com/apple.com",
    jobs: 15,
    applications: 201,
  },
  {
    name: "Netflix",
    logo: "https://logo.clearbit.com/netflix.com",
    jobs: 9,
    applications: 145,
  },
  {
    name: "Stripe",
    logo: "https://logo.clearbit.com/stripe.com",
    jobs: 12,
    applications: 163,
  },
  {
    name: "Airbnb",
    logo: "https://logo.clearbit.com/airbnb.com",
    jobs: 8,
    applications: 119,
  },
];

function SectionTitle({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h3 className="font-display font-semibold text-foreground">{title}</h3>
      {subtitle && (
        <p className="text-muted-foreground text-xs mt-0.5">{subtitle}</p>
      )}
    </div>
  );
}

export default function AdminAnalyticsPage() {
  const { data: stats } = useAdminStats();
  const { data: jobs = [] } = useActiveJobs();
  const { data: categories = [] } = useCategories();

  const appsByStatus = stats?.applicationsByStatus ?? [];
  const barData = appsByStatus.map(([status, count]) => ({
    status,
    count: Number(count),
  }));

  // Category distribution derived from active jobs
  const catMap: Record<string, number> = {};
  for (const job of jobs) {
    catMap[job.category] = (catMap[job.category] ?? 0) + 1;
  }
  const categoryPieData = Object.entries(catMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, value], i) => ({
      name,
      value,
      color: CHART_COLORS[i % CHART_COLORS.length],
    }));

  // If no real data, use category names from list
  const pieData =
    categoryPieData.length > 0
      ? categoryPieData
      : categories.slice(0, 6).map((cat, i) => ({
          name: cat.name,
          value: Math.floor(15 + i * 8),
          color: CHART_COLORS[i % CHART_COLORS.length],
        }));

  return (
    <AppLayout sidebar>
      <div
        className="max-w-7xl mx-auto space-y-6"
        data-ocid="admin_analytics.page"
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
              Analytics
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              Platform performance and hiring trends
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-primary text-sm font-medium">Apr 2026</span>
          </div>
        </motion.div>

        {/* Row 1: Bar + Pie */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="glass rounded-xl p-5"
            data-ocid="admin_analytics.applications_bar.section"
          >
            <SectionTitle
              title="Applications by Status"
              subtitle="Current distribution across all stages"
            />
            {barData.length === 0 ? (
              <div className="flex items-center justify-center h-52 text-muted-foreground text-sm">
                No data available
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
                  <Bar dataKey="count" name="Count" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, i) => (
                      <Cell
                        key={entry.status}
                        fill={CHART_COLORS[i % CHART_COLORS.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="glass rounded-xl p-5"
            data-ocid="admin_analytics.categories_pie.section"
          >
            <SectionTitle
              title="Jobs by Category"
              subtitle="Active listings per category"
            />
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend
                  iconSize={8}
                  formatter={(value) => (
                    <span style={{ color: TICK_COLOR, fontSize: 11 }}>
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Row 2: Growth Area Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="glass rounded-xl p-5"
          data-ocid="admin_analytics.growth_area.section"
        >
          <SectionTitle
            title="Platform Growth Over Time"
            subtitle="Users, jobs, and applications — last 7 months"
          />
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart
              data={GROWTH_DATA}
              margin={{ top: 4, right: 24, left: -10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="jobsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="appsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="users"
                name="Users"
                stroke="#6366F1"
                strokeWidth={2}
                fill="url(#usersGrad)"
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="jobs"
                name="Jobs"
                stroke="#10B981"
                strokeWidth={2}
                fill="url(#jobsGrad)"
                dot={false}
                activeDot={{ r: 4 }}
              />
              <Area
                type="monotone"
                dataKey="applications"
                name="Applications"
                stroke="#F59E0B"
                strokeWidth={2}
                fill="url(#appsGrad)"
                dot={false}
                activeDot={{ r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Row 3: Top Hiring Companies */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="glass rounded-xl p-5"
          data-ocid="admin_analytics.top_companies.section"
        >
          <SectionTitle
            title="Top Hiring Companies"
            subtitle="By total active job listings"
          />
          <div className="space-y-3">
            {TOP_COMPANIES.map((company, idx) => {
              const maxJobs = TOP_COMPANIES[0].jobs;
              const pct = Math.round((company.jobs / maxJobs) * 100);
              return (
                <motion.div
                  key={company.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.28 + idx * 0.05 }}
                  className="flex items-center gap-4"
                  data-ocid={`admin_analytics.company.item.${idx + 1}`}
                >
                  <div className="w-7 h-7 rounded-lg bg-muted/60 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="w-5 h-5 object-contain"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                        (
                          e.currentTarget
                            .nextElementSibling as HTMLElement | null
                        )?.classList.remove("hidden");
                      }}
                    />
                    <Building2
                      size={14}
                      className="text-muted-foreground hidden"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium text-foreground">
                        {company.name}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span>{company.jobs} jobs</span>
                        <span>{company.applications} applicants</span>
                      </div>
                    </div>
                    <div className="h-1.5 bg-muted/40 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: CHART_COLORS[idx % CHART_COLORS.length],
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{
                          duration: 0.6,
                          delay: 0.4 + idx * 0.05,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Row 4: User Registrations Line Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="glass rounded-xl p-5"
          data-ocid="admin_analytics.registrations_line.section"
        >
          <SectionTitle
            title="User Registrations Over Time"
            subtitle="New sign-ups per month"
          />
          <ResponsiveContainer width="100%" height={200}>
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
              <Line
                type="monotone"
                dataKey="users"
                name="Registrations"
                stroke="#6366F1"
                strokeWidth={2.5}
                dot={{ fill: "#6366F1", r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: "#6366F1" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </AppLayout>
  );
}
