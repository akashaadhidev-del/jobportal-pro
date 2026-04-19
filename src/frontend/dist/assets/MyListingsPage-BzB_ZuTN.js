import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, n as JobStatus, A as AppLayout, m as motion, a as Briefcase, X, J as JobType } from "./AppLayout-BcyRbxfL.js";
import { E as ErrorMessage } from "./ErrorMessage-BEVVQ1kv.js";
import { o as useMyJobs, r as useCloseJob, p as useJobApplications } from "./useQueries-DkMfcUh-.js";
import { P as Plus } from "./plus-4JPVqBoq.js";
import { E as Eye } from "./eye-Bqaeq9BV.js";
import "./circle-alert-DWNlDaNA.js";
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
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode);
const JOB_TYPE_LABELS = {
  [JobType.FullTime]: "Full Time",
  [JobType.PartTime]: "Part Time",
  [JobType.Remote]: "Remote"
};
function getLogoUrl(company, companyLogo) {
  if (companyLogo == null ? void 0 : companyLogo.startsWith("http")) return companyLogo;
  const slug = company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}
function formatDate(ts) {
  const d = new Date(Number(ts) / 1e6);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function ApplicantCount({ jobId }) {
  const { data = [], isLoading } = useJobApplications(jobId);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "–" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: data.length });
}
function ListingRow({
  job,
  index,
  onClose
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.tr,
    {
      initial: { opacity: 0, x: -12 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.25, delay: index * 0.06 },
      className: "border-b border-border/30 hover:bg-muted/20 transition-colors group",
      "data-ocid": `listings.job.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: getLogoUrl(job.company, job.companyLogo),
              alt: job.company,
              className: "w-9 h-9 rounded-lg object-contain bg-card border border-border/30 flex-shrink-0",
              onError: (e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=36&bold=true`;
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm truncate max-w-[220px]", children: job.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: JOB_TYPE_LABELS[job.jobType] })
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 text-muted-foreground text-sm truncate max-w-[160px]", children: job.company }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${job.status === JobStatus.Active ? "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]" : "bg-muted text-muted-foreground border-border/40"}`,
            children: job.status === JobStatus.Active ? "Active" : "Closed"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ApplicantCount, { jobId: job.id }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4 text-muted-foreground text-xs", children: formatDate(job.postedAt) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-4 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors",
              title: "View applicants",
              onClick: () => navigate({
                to: "/applicants/$jobId",
                params: { jobId: String(job.id) }
              }),
              "data-ocid": `listings.view_applicants_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors",
              title: "Edit job",
              onClick: () => navigate({ to: "/post-job" }),
              "data-ocid": `listings.edit_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 15 })
            }
          ),
          job.status === JobStatus.Active && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors",
              title: "Close job",
              onClick: () => onClose(job.id),
              "data-ocid": `listings.close_button.${index + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 15 })
            }
          )
        ] }) })
      ]
    }
  );
}
function MyListingsPage() {
  const navigate = useNavigate();
  const { data: jobs = [], isLoading, error } = useMyJobs();
  const closeJob = useCloseJob();
  const [filter, setFilter] = reactExports.useState("all");
  async function handleClose(id) {
    try {
      await closeJob.mutateAsync(id);
      ue.success("Job closed successfully.");
    } catch {
      ue.error("Failed to close job.");
    }
  }
  const filtered = jobs.filter((j) => {
    if (filter === "active") return j.status === JobStatus.Active;
    if (filter === "closed") return j.status === JobStatus.Closed;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", "data-ocid": "my-listings.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Listings" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Manage your job postings and track applicants" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-smooth shadow-elevated hover:opacity-90",
          onClick: () => navigate({ to: "/post-job" }),
          "data-ocid": "listings.post_job_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 }),
            "Post a Job"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1 mb-5 bg-muted/30 rounded-lg p-1 w-fit", children: ["all", "active", "closed"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: `px-4 py-1.5 rounded-md text-sm font-medium transition-smooth capitalize ${filter === f ? "bg-card text-foreground shadow-subtle" : "text-muted-foreground hover:text-foreground"}`,
        onClick: () => setFilter(f),
        "data-ocid": `listings.filter.${f}_tab`,
        children: f === "all" ? `All (${jobs.length})` : f === "active" ? `Active (${jobs.filter((j) => j.status === JobStatus.Active).length})` : `Closed (${jobs.filter((j) => j.status === JobStatus.Closed).length})`
      },
      f
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "glass rounded-xl overflow-hidden",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "md" }) }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorMessage, { message: "Failed to load listings." }) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-16 text-center",
            "data-ocid": "listings.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Briefcase,
                {
                  size: 44,
                  className: "text-muted-foreground mb-4 opacity-40"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-medium mb-1", children: "No listings found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: filter === "all" ? "You haven't posted any jobs yet." : `No ${filter} listings.` }),
              filter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "text-primary text-sm hover:underline",
                  onClick: () => navigate({ to: "/post-job" }),
                  children: "Post your first job →"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30 bg-muted/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Job Title" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Company" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Applicants" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Posted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left py-3 px-4 text-muted-foreground font-medium", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ListingRow,
            {
              job,
              index: i,
              onClose: handleClose
            },
            String(job.id)
          )) })
        ] }) })
      }
    )
  ] }) });
}
export {
  MyListingsPage as default
};
