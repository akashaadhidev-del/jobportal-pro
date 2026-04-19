import { j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { c as createLucideIcon, J as JobType, m as motion, g as Bookmark } from "./AppLayout-BcyRbxfL.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
];
const BookmarkCheck = createLucideIcon("bookmark-check", __iconNode);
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
  if (minK === 0 && maxK === 0) return "Salary not specified";
  return `$${minK}k – $${maxK}k`;
}
function getLogoUrl(company, companyLogo) {
  if (companyLogo == null ? void 0 : companyLogo.startsWith("http")) return companyLogo;
  const slug = company.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}
function JobCard({
  job,
  index = 0,
  onSave,
  isSaved,
  onClick
}) {
  const logoUrl = getLogoUrl(job.company, job.companyLogo);
  const typeColor = JOB_TYPE_COLORS[job.jobType] ?? JOB_TYPE_COLORS[JobType.FullTime];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.3, delay: index * 0.06 },
      className: "glass-hover rounded-xl p-5 cursor-pointer group relative",
      onClick,
      "data-ocid": `job.item.${index + 1}`,
      children: [
        onSave && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors",
            onClick: (e) => {
              e.stopPropagation();
              onSave(job.id);
            },
            "aria-label": isSaved ? "Unsave job" : "Save job",
            "data-ocid": `job.save_button.${index + 1}`,
            children: isSaved ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { size: 18, className: "text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { size: 18 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: logoUrl,
              alt: `${job.company} logo`,
              className: "w-10 h-10 object-contain",
              onError: (e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=40&bold=true`;
              }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 pr-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight truncate group-hover:text-primary transition-colors", children: job.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5 truncate", children: job.company })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[oklch(0.75_0.18_150)] text-sm font-medium mb-3", children: formatSalary(job.salaryMin, job.salaryMax) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[100px]", children: job.location || "Remote" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `text-xs px-2 py-0.5 border ${typeColor}`,
              children: JOB_TYPE_LABELS[job.jobType]
            }
          ),
          job.category && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-xs px-2 py-0.5 text-muted-foreground border-border/40",
              children: job.category
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",
            style: { boxShadow: "0 0 0 1px oklch(0.65 0.25 300 / 0.3)" }
          }
        )
      ]
    }
  );
}
export {
  BookmarkCheck as B,
  JobCard as J
};
