import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, u as useAuth, f as ApplicationStatus, A as AppLayout, m as motion, F as FileText, g as Bookmark } from "./AppLayout-BcyRbxfL.js";
import { J as JobCard } from "./JobCard-BHli7_-d.js";
import { S as StatCard, C as Clock } from "./StatCard-Bfml7675.js";
import { a as useMyApplications, b as useMySavedJobs, u as useActiveJobs, c as useSeekerProfile, d as useApplyForJob, e as useSaveJob } from "./useQueries-DkMfcUh-.js";
import { C as Calendar } from "./calendar-xUtPaRsZ.js";
import { E as Eye } from "./eye-Bqaeq9BV.js";
import { A as ArrowRight } from "./arrow-right-CsUihZjx.js";
import { T as TrendingUp } from "./trending-up-Bm4sd817.js";
import "./index-CVeKncIE.js";
import "./map-pin-jnOlkMFk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const STATUS_COLORS = {
  [ApplicationStatus.Applied]: "bg-primary/20 text-primary border-primary/30",
  [ApplicationStatus.Reviewed]: "bg-[oklch(0.65_0.25_300/0.2)] text-[oklch(0.75_0.25_300)] border-[oklch(0.65_0.25_300/0.3)]",
  [ApplicationStatus.Interviewed]: "bg-[oklch(0.75_0.15_85/0.2)] text-[oklch(0.82_0.15_85)] border-[oklch(0.75_0.15_85/0.3)]",
  [ApplicationStatus.Offered]: "bg-[oklch(0.6_0.18_150/0.2)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
  [ApplicationStatus.Hired]: "bg-[oklch(0.6_0.18_150/0.3)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.4)]",
  [ApplicationStatus.Rejected]: "bg-destructive/20 text-destructive border-destructive/30"
};
const SKILLS_MOCK = [
  { name: "React", level: 85 },
  { name: "TypeScript", level: 75 },
  { name: "Node.js", level: 60 },
  { name: "UI/UX Design", level: 50 }
];
function SkeletonCard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5 flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-10 h-10 rounded-lg" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-16" })
    ] })
  ] });
}
function SeekerDashboard() {
  var _a;
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: applications = [], isLoading: appsLoading } = useMyApplications();
  const { data: savedJobs = [], isLoading: savedLoading } = useMySavedJobs();
  const { data: activeJobs = [], isLoading: jobsLoading } = useActiveJobs();
  const { data: seekerProfile } = useSeekerProfile((user == null ? void 0 : user.id) ?? null);
  const applyMutation = useApplyForJob();
  const saveMutation = useSaveJob();
  const savedJobIds = reactExports.useMemo(
    () => new Set(savedJobs.map((s) => s.jobId.toString())),
    [savedJobs]
  );
  const interviews = reactExports.useMemo(
    () => applications.filter((a) => a.status === ApplicationStatus.Interviewed).length,
    [applications]
  );
  const recentApps = reactExports.useMemo(
    () => [...applications].sort((a, b) => Number(b.appliedAt) - Number(a.appliedAt)).slice(0, 3),
    [applications]
  );
  const recommendedJobs = reactExports.useMemo(() => activeJobs.slice(0, 6), [activeJobs]);
  async function handleApply(jobId) {
    try {
      await applyMutation.mutateAsync(jobId);
      ue.success("Application submitted!");
    } catch {
      ue.error("Could not apply. Please try again.");
    }
  }
  async function handleSave(jobId) {
    try {
      await saveMutation.mutateAsync(jobId);
      ue.success("Job saved!");
    } catch {
      ue.error("Could not save job.");
    }
  }
  function getJobForApp(jobId) {
    return activeJobs.find((j) => j.id === jobId);
  }
  function formatDate(ts) {
    return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric"
    });
  }
  const greeting = () => {
    const h = (/* @__PURE__ */ new Date()).getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto space-y-8", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground", children: [
              greeting(),
              ",",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: (user == null ? void 0 : user.name) ?? "there" }),
              " 👋"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              (seekerProfile == null ? void 0 : seekerProfile.location) ? `📍 ${seekerProfile.location} · ` : "",
              "Here's your career overview for today"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false }
              }),
              className: "flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:bg-primary/90",
              "data-ocid": "dashboard.browse_jobs_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 15 }),
                "Browse Jobs"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: appsLoading || savedLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {})
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Applications",
          value: applications.length,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 }),
          index: 0,
          trend: "submitted",
          trendUp: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Interviews",
          value: interviews,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18 }),
          index: 1,
          trend: "scheduled",
          trendUp: interviews > 0
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Saved Jobs",
          value: savedJobs.length,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 18 }),
          index: 2
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Profile Views",
          value: 42,
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 18 }),
          index: 3,
          trend: "this week",
          trendUp: true
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18, className: "text-primary" }),
            "Continue where you left off"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/applications" }),
              className: "text-primary text-sm flex items-center gap-1 hover:underline",
              "data-ocid": "dashboard.view_all_applications_link",
              children: [
                "View all ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
              ]
            }
          )
        ] }),
        appsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
        ] }, i)) }) : recentApps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass rounded-xl p-8 text-center",
            "data-ocid": "dashboard.applications.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FileText,
                {
                  size: 36,
                  className: "text-muted-foreground mx-auto mb-3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: "No applications yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "Start applying to jobs to track them here" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navigate({
                    to: "/jobs",
                    search: { q: "", location: "", saved: false }
                  }),
                  className: "px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:bg-primary/90",
                  "data-ocid": "dashboard.start_applying_button",
                  children: "Browse Jobs"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: recentApps.map((app, i) => {
          const job = getJobForApp(app.jobId);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: -12 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: i * 0.1 },
              className: "glass-hover rounded-xl p-4 flex items-center gap-4",
              "data-ocid": `dashboard.application.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0", children: job && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: `https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "")}.com`,
                    alt: job == null ? void 0 : job.company,
                    className: "w-8 h-8 object-contain",
                    onError: (e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent((job == null ? void 0 : job.company) ?? "?")}&background=6366F1&color=fff&size=40&bold=true`;
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-medium text-foreground text-sm truncate", children: (job == null ? void 0 : job.title) ?? `Job #${app.jobId.toString()}` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs truncate", children: [
                    (job == null ? void 0 : job.company) ?? "Unknown",
                    " ·",
                    " ",
                    formatDate(app.appliedAt)
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: `text-xs px-2.5 py-0.5 border flex-shrink-0 ${STATUS_COLORS[app.status]}`,
                    children: app.status
                  }
                )
              ]
            },
            app.id.toString()
          );
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 18, className: "text-primary" }),
          "Skills Match"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5 space-y-4", children: [
          (((_a = seekerProfile == null ? void 0 : seekerProfile.skills) == null ? void 0 : _a.length) ? seekerProfile.skills.map((s, i) => ({
            name: s,
            level: Math.max(30, 90 - i * 15)
          })) : SKILLS_MOCK).map((skill, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 12 },
              animate: { opacity: 1, x: 0 },
              transition: { delay: 0.2 + i * 0.1 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs mb-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: skill.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    skill.level,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { width: 0 },
                    animate: { width: `${skill.level}%` },
                    transition: {
                      duration: 0.8,
                      delay: 0.3 + i * 0.1,
                      ease: "easeOut"
                    },
                    className: "h-full rounded-full bg-primary"
                  }
                ) })
              ]
            },
            skill.name
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => navigate({ to: "/profile" }),
              className: "w-full text-xs text-primary hover:underline mt-2",
              "data-ocid": "dashboard.edit_skills_link",
              children: "Edit skills in profile →"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 16, className: "text-[oklch(0.75_0.15_85)]" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: "Profile Strength" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative h-2 bg-muted rounded-full overflow-hidden mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { width: 0 },
              animate: { width: seekerProfile ? "72%" : "35%" },
              transition: { duration: 1, ease: "easeOut", delay: 0.5 },
              className: "h-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.65_0.25_300)]"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: seekerProfile ? "72% complete — add a resume to boost visibility" : "35% complete — fill in your profile to attract employers" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold text-foreground flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 18, className: "text-primary" }),
          "Recommended for You"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => navigate({
              to: "/jobs",
              search: { q: "", location: "", saved: false }
            }),
            className: "text-primary text-sm flex items-center gap-1 hover:underline",
            "data-ocid": "dashboard.view_all_jobs_link",
            children: [
              "See all ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      jobsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-lg" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
        ] })
      ] }, i)) }) : recommendedJobs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "glass rounded-xl p-10 text-center",
          "data-ocid": "dashboard.jobs.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 36, className: "text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No active jobs at the moment. Check back soon!" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: recommendedJobs.map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          JobCard,
          {
            job,
            index: i,
            isSaved: savedJobIds.has(job.id.toString()),
            onSave: handleSave,
            onClick: () => navigate({
              to: "/jobs/$id",
              params: { id: job.id.toString() }
            })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-5 right-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.stopPropagation();
              handleApply(job.id);
            },
            className: "px-3 py-1.5 rounded-lg bg-primary/20 text-primary border border-primary/30 text-xs font-medium transition-smooth hover:bg-primary/30",
            "data-ocid": `dashboard.quick_apply.${i + 1}`,
            children: "Quick Apply"
          }
        ) })
      ] }, job.id.toString())) })
    ] })
  ] }) });
}
export {
  SeekerDashboard as default
};
