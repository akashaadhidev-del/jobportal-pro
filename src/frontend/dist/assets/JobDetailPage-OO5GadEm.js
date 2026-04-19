import { d as useParams, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { B as Button } from "./button-BkxzZbSc.js";
import { S as Separator } from "./separator-B2gbavkG.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, u as useAuth, A as AppLayout, J as JobType, m as motion, a as Briefcase, g as Bookmark } from "./AppLayout-BcyRbxfL.js";
import { B as BookmarkCheck, J as JobCard } from "./JobCard-BHli7_-d.js";
import { m as useJob, b as useMySavedJobs, e as useSaveJob, g as useUnsaveJob, d as useApplyForJob, l as useSearchJobs } from "./useQueries-DkMfcUh-.js";
import { B as Building2 } from "./building-2-BJ8FRHa9.js";
import { A as ArrowLeft } from "./arrow-left-DPlFIgp3.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
import { C as Calendar } from "./calendar-xUtPaRsZ.js";
import { C as CircleCheck } from "./circle-check-CN1j2PuP.js";
import { E as ExternalLink } from "./external-link-C80mo6r5.js";
import "./index-CVeKncIE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
const JOB_TYPE_LABELS = {
  [JobType.FullTime]: "Full Time",
  [JobType.PartTime]: "Part Time",
  [JobType.Remote]: "Remote"
};
const JOB_TYPE_COLORS = {
  [JobType.FullTime]: "bg-primary/20 text-primary border-primary/30",
  [JobType.PartTime]: "bg-accent/20 text-accent-foreground border-accent/30",
  [JobType.Remote]: "bg-[oklch(0.6_0.18_150/0.2)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]"
};
function formatSalary(min, max) {
  const minK = Number(min) / 1e3;
  const maxK = Number(max) / 1e3;
  if (minK === 0 && maxK === 0) return "Competitive salary";
  return `$${minK}k – $${maxK}k / year`;
}
function getLogoUrl(company, logo) {
  if (logo == null ? void 0 : logo.startsWith("http")) return logo;
  const slug = company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}
function formatDate(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-xl flex-shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-24 rounded-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-20 rounded-full" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: ["s1", "s2", "s3", "s4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, k)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-8 space-y-3", children: ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"].map((k, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Skeleton,
      {
        className: `h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`
      },
      k
    )) })
  ] });
}
function JobDetailPage() {
  const { id } = useParams({ from: "/jobs/$id" });
  const jobId = reactExports.useMemo(() => {
    try {
      return BigInt(id);
    } catch {
      return null;
    }
  }, [id]);
  const { isAuthenticated } = useAuth();
  const { data: job, isLoading } = useJob(jobId);
  const { data: savedJobsRaw = [] } = useMySavedJobs();
  const saveJob = useSaveJob();
  const unsaveJob = useUnsaveJob();
  const applyMutation = useApplyForJob();
  const [applied, setApplied] = reactExports.useState(false);
  const savedJobIds = reactExports.useMemo(
    () => new Set(savedJobsRaw.map((s) => s.jobId.toString())),
    [savedJobsRaw]
  );
  const isSaved = job ? savedJobIds.has(job.id.toString()) : false;
  const { data: similarJobs = [] } = useSearchJobs(
    job ? { category: job.category } : {}
  );
  const filteredSimilar = similarJobs.filter((j) => j.id.toString() !== id).slice(0, 3);
  const handleSave = () => {
    if (!isAuthenticated) {
      ue.error("Sign in to save jobs");
      return;
    }
    if (!job) return;
    if (isSaved) {
      unsaveJob.mutate(job.id, {
        onSuccess: () => ue.success("Removed from saved jobs")
      });
    } else {
      saveJob.mutate(job.id, {
        onSuccess: () => ue.success("Job saved!")
      });
    }
  };
  const handleApply = () => {
    if (!isAuthenticated) {
      ue.error("Sign in to apply for this job");
      return;
    }
    if (!job) return;
    applyMutation.mutate(job.id, {
      onSuccess: () => {
        setApplied(true);
        ue.success("Application submitted successfully!");
      },
      onError: () => {
        ue.error("Failed to apply. You may have already applied.");
      }
    });
  };
  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    ue.success("Link copied to clipboard!");
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {}) }) });
  }
  if (!job) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "glass rounded-2xl p-16 text-center",
        "data-ocid": "job_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Building2,
            {
              size: 48,
              className: "text-muted-foreground mx-auto mb-4"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "Job not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "This listing may have been removed or the link is incorrect." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/jobs", search: { q: "", location: "", saved: false }, children: "Browse all jobs" }) })
        ]
      }
    ) }) });
  }
  const logoUrl = getLogoUrl(job.company, job.companyLogo);
  const typeColor = JOB_TYPE_COLORS[job.jobType] ?? JOB_TYPE_COLORS[JobType.FullTime];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, x: -10 },
        animate: { opacity: 1, x: 0 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/jobs",
            search: { q: "", location: "", saved: false },
            className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors",
            "data-ocid": "job_detail.back_link",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
              "Back to Jobs"
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "glass rounded-2xl overflow-hidden shadow-elevated",
        "data-ocid": "job_detail.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-1.5 w-full",
              style: {
                background: "linear-gradient(90deg, oklch(0.65 0.25 300), oklch(0.6 0.22 240))"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start gap-5 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-xl bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: logoUrl,
                  alt: `${job.company} logo`,
                  className: "w-16 h-16 object-contain",
                  onError: (e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=64&bold=true`;
                  }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight mb-1", children: job.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground font-medium mb-3", children: job.company }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs px-3 py-1 border font-medium ${typeColor}`,
                      children: JOB_TYPE_LABELS[job.jobType]
                    }
                  ),
                  job.category && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-xs px-3 py-1 text-muted-foreground border-border/40",
                      children: job.category
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8", children: [
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-primary" }),
                label: "Location",
                value: job.location || "Remote"
              },
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  DollarSign,
                  {
                    size: 16,
                    className: "text-[oklch(0.75_0.18_150)]"
                  }
                ),
                label: "Salary",
                value: formatSalary(job.salaryMin, job.salaryMax)
              },
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 16, className: "text-primary" }),
                label: "Type",
                value: JOB_TYPE_LABELS[job.jobType]
              },
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 16, className: "text-muted-foreground" }),
                label: "Posted",
                value: formatDate(job.postedAt)
              }
            ].map(({ icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-muted/40 rounded-xl p-3 border border-border/20",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-1", children: [
                    icon,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: value })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-3 mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  onClick: handleApply,
                  disabled: applied || applyMutation.isPending,
                  className: "px-8 font-semibold",
                  "data-ocid": "job_detail.apply_button",
                  children: applied ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 18, className: "mr-2" }),
                    "Applied!"
                  ] }) : applyMutation.isPending ? "Submitting…" : "Apply Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "lg",
                  onClick: handleSave,
                  disabled: saveJob.isPending || unsaveJob.isPending,
                  className: "gap-2",
                  "data-ocid": "job_detail.save_button",
                  children: isSaved ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { size: 18, className: "text-primary" }),
                    "Saved"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 18 }),
                    "Save Job"
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "ghost",
                  size: "lg",
                  onClick: handleShare,
                  className: "gap-2 text-muted-foreground",
                  "data-ocid": "job_detail.share_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 18 }),
                    "Share"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "opacity-20 mb-8" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-4", children: "Job Description" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-muted-foreground leading-relaxed text-sm space-y-3 whitespace-pre-line",
                  "data-ocid": "job_detail.description",
                  children: job.description || /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "italic text-muted-foreground/60", children: "No description provided." })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 p-5 bg-muted/30 rounded-xl border border-border/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: logoUrl,
                    alt: job.company,
                    className: "w-8 h-8 object-contain",
                    onError: (e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=32&bold=true`;
                    }
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-sm", children: job.company }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: job.location })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: `https://${job.company.toLowerCase().replace(/\s+/g, "")}.com`,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "ml-auto text-muted-foreground hover:text-primary transition-colors",
                    "aria-label": `Visit ${job.company} website`,
                    "data-ocid": "job_detail.company_link",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 16 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Learn more about working at ",
                job.company,
                " and explore career opportunities."
              ] })
            ] })
          ] })
        ]
      }
    ),
    filteredSimilar.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground mb-4", children: "Similar Jobs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: filteredSimilar.map((similarJob, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/jobs/$id",
              params: { id: similarJob.id.toString() },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                JobCard,
                {
                  job: similarJob,
                  index: i,
                  isSaved: savedJobIds.has(similarJob.id.toString())
                }
              )
            },
            similarJob.id.toString()
          )) })
        ]
      }
    )
  ] }) });
}
export {
  JobDetailPage as default
};
