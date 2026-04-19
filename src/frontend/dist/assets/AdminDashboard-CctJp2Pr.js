import { j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { A as AppLayout, m as motion, U as Users, a as Briefcase, F as FileText } from "./AppLayout-BcyRbxfL.js";
import { S as StatCard, C as Clock } from "./StatCard-Bfml7675.js";
import { h as useAdminStats, i as useListUsers, j as useCategories } from "./useQueries-DkMfcUh-.js";
import { T as TrendingUp } from "./trending-up-Bm4sd817.js";
import { R as ResponsiveContainer, B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis, T as Tooltip, a as Bar, b as Cell, P as PieChart, c as Pie, L as Legend, d as LineChart, e as Line } from "./PieChart-IvnWd9cT.js";
const CHART_COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6"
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
  { month: "Apr", users: 198, jobs: 89 }
];
const tooltipStyle = {
  backgroundColor: "#1E293B",
  border: "1px solid rgba(99,102,241,0.3)",
  borderRadius: "8px",
  color: "#F8FAFC",
  fontSize: "12px"
};
function AdminDashboard() {
  var _a;
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: users = [] } = useListUsers();
  const { data: categories = [] } = useCategories();
  const appsByStatus = (stats == null ? void 0 : stats.applicationsByStatus) ?? [];
  const barData = appsByStatus.map(([status, count]) => ({
    status,
    count: Number(count)
  }));
  const categoryPieData = categories.slice(0, 6).map((cat, i) => ({
    name: cat.name,
    value: Math.floor(Math.random() * 30) + 10,
    // placeholder until backend aggregates
    color: CHART_COLORS[i % CHART_COLORS.length]
  }));
  const activeUsers = users.filter((u) => u.isActive).length;
  const pendingReviews = ((_a = barData.find((d) => d.status === "Reviewed")) == null ? void 0 : _a.count) ?? 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-7xl mx-auto space-y-6",
      "data-ocid": "admin_dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.3 },
            className: "flex items-center justify-between",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Platform overview and real-time metrics" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary text-sm font-medium", children: "Live" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
            "data-ocid": "admin_dashboard.stats.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Total Users",
                  value: statsLoading ? "—" : Number((stats == null ? void 0 : stats.totalUsers) ?? 0).toLocaleString(),
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18 }),
                  trend: `${activeUsers} active`,
                  trendUp: true,
                  index: 0
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Active Jobs",
                  value: statsLoading ? "—" : Number((stats == null ? void 0 : stats.totalJobs) ?? 0).toLocaleString(),
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 18 }),
                  trend: "Live listings",
                  trendUp: true,
                  index: 1
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Total Applications",
                  value: statsLoading ? "—" : Number((stats == null ? void 0 : stats.totalApplications) ?? 0).toLocaleString(),
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 }),
                  trend: "All time",
                  trendUp: true,
                  index: 2
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                StatCard,
                {
                  label: "Pending Reviews",
                  value: statsLoading ? "—" : pendingReviews,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18 }),
                  trend: "Awaiting action",
                  trendUp: pendingReviews === 0,
                  index: 3
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.15 },
              className: "glass rounded-xl p-5",
              "data-ocid": "admin_dashboard.applications_bar.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Applications by Status" }),
                barData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-48 text-muted-foreground text-sm", children: "No application data yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  BarChart,
                  {
                    data: barData,
                    margin: { top: 4, right: 8, left: -10, bottom: 0 },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: GRID_COLOR }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        XAxis,
                        {
                          dataKey: "status",
                          tick: { fill: TICK_COLOR, fontSize: 11 },
                          axisLine: false,
                          tickLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        YAxis,
                        {
                          tick: { fill: TICK_COLOR, fontSize: 11 },
                          axisLine: false,
                          tickLine: false
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Tooltip,
                        {
                          contentStyle: tooltipStyle,
                          cursor: { fill: "rgba(99,102,241,0.08)" }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Bar,
                        {
                          dataKey: "count",
                          name: "Applications",
                          radius: [4, 4, 0, 0],
                          children: barData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Cell,
                            {
                              fill: i % 2 === 0 ? "#6366F1" : "#10B981"
                            },
                            entry.status
                          ))
                        }
                      )
                    ]
                  }
                ) })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: 0.2 },
              className: "glass rounded-xl p-5",
              "data-ocid": "admin_dashboard.categories_pie.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Jobs by Category" }),
                categoryPieData.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center h-48 text-muted-foreground text-sm", children: "No category data yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Pie,
                    {
                      data: categoryPieData,
                      cx: "50%",
                      cy: "50%",
                      innerRadius: 55,
                      outerRadius: 85,
                      paddingAngle: 3,
                      dataKey: "value",
                      children: categoryPieData.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: entry.color }, entry.name))
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: tooltipStyle }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Legend,
                    {
                      formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: TICK_COLOR, fontSize: 11 }, children: value })
                    }
                  )
                ] }) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4, delay: 0.25 },
            className: "glass rounded-xl p-5",
            "data-ocid": "admin_dashboard.growth_line.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-4", children: "Platform Growth (Last 7 Months)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                LineChart,
                {
                  data: GROWTH_DATA,
                  margin: { top: 4, right: 24, left: -10, bottom: 0 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: GRID_COLOR }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      XAxis,
                      {
                        dataKey: "month",
                        tick: { fill: TICK_COLOR, fontSize: 11 },
                        axisLine: false,
                        tickLine: false
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      YAxis,
                      {
                        tick: { fill: TICK_COLOR, fontSize: 11 },
                        axisLine: false,
                        tickLine: false
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { contentStyle: tooltipStyle }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Legend,
                      {
                        formatter: (value) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: TICK_COLOR, fontSize: 11 }, children: value })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Line,
                      {
                        type: "monotone",
                        dataKey: "users",
                        name: "Users",
                        stroke: "#6366F1",
                        strokeWidth: 2,
                        dot: { fill: "#6366F1", r: 3 },
                        activeDot: { r: 5 }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Line,
                      {
                        type: "monotone",
                        dataKey: "jobs",
                        name: "Jobs",
                        stroke: "#10B981",
                        strokeWidth: 2,
                        dot: { fill: "#10B981", r: 3 },
                        activeDot: { r: 5 }
                      }
                    )
                  ]
                }
              ) })
            ]
          }
        )
      ]
    }
  ) });
}
export {
  AdminDashboard as default
};
