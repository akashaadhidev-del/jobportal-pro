import { u as useNavigate, j as jsxRuntimeExports, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as useAuth, n as JobStatus, A as AppLayout, m as motion, a as Briefcase, U as Users } from "./AppLayout-BcyRbxfL.js";
import { E as ErrorMessage } from "./ErrorMessage-BEVVQ1kv.js";
import { S as StatCard, C as Clock } from "./StatCard-Bfml7675.js";
import { o as useMyJobs, p as useJobApplications } from "./useQueries-DkMfcUh-.js";
import { P as Plus } from "./plus-4JPVqBoq.js";
import { T as TrendingUp } from "./trending-up-Bm4sd817.js";
import "./circle-alert-DWNlDaNA.js";
function getLogoUrl(company, companyLogo) {
  if (companyLogo == null ? void 0 : companyLogo.startsWith("http")) return companyLogo;
  const slug = company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}
function RecentJobRow({
  job,
  index
}) {
  const { data: applications = [] } = useJobApplications(job.id);
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border/30 hover:bg-muted/20 transition-colors cursor-pointer",
      onClick: () => navigate({
        to: "/applicants/$jobId",
        params: { jobId: String(job.id) }
      }),
      onKeyDown: (e) => e.key === "Enter" && navigate({
        to: "/applicants/$jobId",
        params: { jobId: String(job.id) }
      }),
      "data-ocid": `dashboard.job.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: getLogoUrl(job.company, job.companyLogo),
              alt: job.company,
              className: "w-8 h-8 rounded-md object-contain bg-card border border-border/30",
              onError: (e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=32&bold=true`;
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: job.title })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-muted-foreground text-sm", children: job.company }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${job.status === JobStatus.Active ? "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border border-[oklch(0.6_0.18_150/0.3)]" : "bg-muted text-muted-foreground border border-border/40"}`,
            children: job.status === JobStatus.Active ? "Active" : "Closed"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-3 px-4 text-foreground text-sm font-medium", children: applications.length })
      ]
    }
  );
}
function EmployerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: jobs = [], isLoading, error } = useMyJobs();
  const activeJobs = jobs.filter((j) => j.status === JobStatus.Active);
  const totalApplicantsEstimate = 0;
  const newToday = jobs.filter((j) => {
    const postedAt = Number(j.postedAt) / 1e6;
    const today = /* @__PURE__ */ new Date();
    const d = new Date(postedAt);
    return d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  }).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "max-w-6xl mx-auto space-y-8",
      "data-ocid": "employer.dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: -8 },
                animate: { opacity: 1, y: 0 },
                className: "font-display text-2xl font-bold text-foreground",
                children: [
                  "Welcome back",
                  (user == null ? void 0 : user.name) ? `, ${user.name}` : ""
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Here's what's happening with your job listings today." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.button,
            {
              initial: { opacity: 0, scale: 0.95 },
              animate: { opacity: 1, scale: 1 },
              whileHover: { scale: 1.03 },
              whileTap: { scale: 0.97 },
              className: "flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-smooth shadow-elevated",
              onClick: () => navigate({ to: "/post-job" }),
              "data-ocid": "dashboard.post_job_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
                "Post a Job"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Active Job Listings",
              value: activeJobs.length,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 20 }),
              index: 0
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Applicants",
              value: totalApplicantsEstimate,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 20 }),
              trend: "updated live",
              trendUp: true,
              index: 1
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Interviews Scheduled",
              value: 0,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 20 }),
              index: 2
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "New Applications Today",
              value: newToday,
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 20 }),
              index: 3
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.2 },
            className: "glass rounded-xl overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-6 py-4 border-b border-border/30", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground", children: "My Job Listings" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "text-primary text-sm hover:underline transition-smooth",
                    onClick: () => navigate({ to: "/my-listings" }),
                    "data-ocid": "dashboard.view_all_listings_link",
                    children: "View all →"
                  }
                )
              ] }),
              isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorMessage, { message: "Failed to load your listings." }) }) : jobs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center py-12 text-center",
                  "data-ocid": "dashboard.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Briefcase,
                      {
                        size: 40,
                        className: "text-muted-foreground mb-3 opacity-50"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No job listings yet." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        className: "mt-3 text-primary text-sm hover:underline",
                        onClick: () => navigate({ to: "/post-job" }),
                        children: "Post your first job →"
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30 bg-muted/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Title" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Company" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Applicants" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: jobs.slice(0, 5).map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RecentJobRow, { job, index: i }, String(job.id))) })
              ] }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.35, delay: 0.3 },
            className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
            children: [
              {
                label: "Post a New Job",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 20 }),
                to: "/post-job",
                ocid: "dashboard.quick.post_job_button"
              },
              {
                label: "Manage Listings",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 20 }),
                to: "/my-listings",
                ocid: "dashboard.quick.my_listings_button"
              },
              {
                label: "Company Profile",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 20 }),
                to: "/company-profile",
                ocid: "dashboard.quick.company_profile_button"
              }
            ].map((action) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "glass-hover rounded-xl p-5 flex items-center gap-3 text-left group",
                onClick: () => navigate({ to: action.to }),
                "data-ocid": action.ocid,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-lg bg-primary/10 text-primary flex-shrink-0 group-hover:bg-primary/20 transition-colors", children: action.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: action.label })
                ]
              },
              action.to
            ))
          }
        )
      ]
    }
  ) });
}
export {
  EmployerDashboard as default
};
