import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, A as AppLayout, m as motion, g as Bookmark, S as Search } from "./AppLayout-BcyRbxfL.js";
import { J as JobCard } from "./JobCard-BHli7_-d.js";
import { b as useMySavedJobs, u as useActiveJobs, g as useUnsaveJob, d as useApplyForJob } from "./useQueries-DkMfcUh-.js";
import "./badge-BW0xsBrt.js";
import "./index-CVeKncIE.js";
import "./map-pin-jnOlkMFk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function SavedJobsPage() {
  const navigate = useNavigate();
  const { data: savedJobs = [], isLoading: savedLoading } = useMySavedJobs();
  const { data: activeJobs = [], isLoading: jobsLoading } = useActiveJobs();
  const unsaveMutation = useUnsaveJob();
  const applyMutation = useApplyForJob();
  const savedJobMap = reactExports.useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const j of activeJobs) m.set(j.id.toString(), j);
    return m;
  }, [activeJobs]);
  const savedJobsList = reactExports.useMemo(() => {
    return savedJobs.map((s) => savedJobMap.get(s.jobId.toString())).filter((j) => j !== void 0);
  }, [savedJobs, savedJobMap]);
  async function handleUnsave(jobId) {
    try {
      await unsaveMutation.mutateAsync(jobId);
      ue.success("Job removed from saved list");
    } catch {
      ue.error("Could not remove job. Please try again.");
    }
  }
  async function handleApply(jobId) {
    try {
      await applyMutation.mutateAsync(jobId);
      ue.success("Application submitted!");
    } catch {
      ue.error("Could not submit application. Please try again.");
    }
  }
  const isLoading = savedLoading || jobsLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto space-y-6", "data-ocid": "saved_jobs.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-2xl font-bold text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 22, className: "text-primary" }),
              "Saved Jobs"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-1", children: [
              savedJobsList.length,
              " job",
              savedJobsList.length !== 1 ? "s" : "",
              " saved · Ready to apply when you are"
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
              "data-ocid": "saved_jobs.browse_more_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 15 }),
                "Browse More Jobs"
              ]
            }
          )
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 mb-2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24 mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
      ] })
    ] }, i)) }) : savedJobsList.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        className: "glass rounded-2xl p-16 text-center",
        "data-ocid": "saved_jobs.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 36, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground mb-2", children: "No saved jobs yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-sm mx-auto leading-relaxed", children: "Bookmark jobs you're interested in so you can come back and apply when you're ready. Use the bookmark icon on any job card." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false }
              }),
              className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-sm transition-smooth hover:bg-primary/90",
              "data-ocid": "saved_jobs.start_browsing_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 16 }),
                "Browse Jobs"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: savedJobsList.map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: i * 0.06 },
        className: "relative group",
        "data-ocid": `saved_jobs.item.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            JobCard,
            {
              job,
              index: i,
              isSaved: true,
              onSave: handleUnsave,
              onClick: () => navigate({
                to: "/jobs/$id",
                params: { id: job.id.toString() }
              })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-4 pt-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-smooth", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  handleApply(job.id);
                },
                className: "flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium transition-smooth hover:bg-primary/90",
                "data-ocid": `saved_jobs.apply_button.${i + 1}`,
                children: "Apply Now"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  handleUnsave(job.id);
                },
                className: "p-2 rounded-lg bg-destructive/20 text-destructive border border-destructive/30 text-xs transition-smooth hover:bg-destructive/30",
                "aria-label": "Remove from saved",
                "data-ocid": `saved_jobs.delete_button.${i + 1}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
              }
            )
          ] })
        ]
      },
      job.id.toString()
    )) }),
    savedJobsList.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.4 },
        className: "glass rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 16, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm font-medium", children: [
                savedJobsList.length,
                " saved job",
                savedJobsList.length !== 1 ? "s" : ""
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Apply before positions close" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  for (const j of savedJobsList) {
                    applyMutation.mutate(j.id);
                  }
                  ue.success("Applying to all saved jobs…");
                },
                className: "px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium transition-smooth hover:bg-primary/90",
                "data-ocid": "saved_jobs.apply_all_button",
                children: "Apply to All"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => navigate({
                  to: "/jobs",
                  search: { q: "", location: "", saved: false }
                }),
                className: "px-4 py-2 rounded-lg border border-border/40 text-muted-foreground text-xs transition-smooth hover:text-foreground hover:border-border",
                "data-ocid": "saved_jobs.find_more_button",
                children: "Find More"
              }
            )
          ] })
        ]
      }
    )
  ] }) });
}
export {
  SavedJobsPage as default
};
