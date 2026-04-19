import { b as useSearch, u as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-9_dld51r.js";
import { B as Badge } from "./badge-BW0xsBrt.js";
import { B as Button } from "./button-BkxzZbSc.js";
import { I as Input } from "./input-6hn19Cyt.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { c as createLucideIcon, u as useAuth, A as AppLayout, m as motion, S as Search, X, J as JobType } from "./AppLayout-BcyRbxfL.js";
import { J as JobCard } from "./JobCard-BHli7_-d.js";
import { j as useCategories, b as useMySavedJobs, e as useSaveJob, g as useUnsaveJob, l as useSearchJobs } from "./useQueries-DkMfcUh-.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
import "./index-CVeKncIE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M3 9h18", key: "1pudct" }],
  ["path", { d: "M3 15h18", key: "5xshup" }],
  ["path", { d: "M9 3v18", key: "fh3hqa" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }]
];
const Grid3x3 = createLucideIcon("grid-3x3", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }],
  ["path", { d: "M14 4h7", key: "3xa0d5" }],
  ["path", { d: "M14 9h7", key: "1icrd9" }],
  ["path", { d: "M14 15h7", key: "1mj8o2" }],
  ["path", { d: "M14 20h7", key: "11slyb" }]
];
const LayoutList = createLucideIcon("layout-list", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const PAGE_SIZE = 20;
const JOB_TYPE_OPTIONS = [
  { label: "Full Time", value: JobType.FullTime },
  { label: "Part Time", value: JobType.PartTime },
  { label: "Remote", value: JobType.Remote }
];
function JobCardSkeleton({ index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { delay: index * 0.05 },
      className: "glass rounded-xl p-5 space-y-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-lg flex-shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" })
        ] })
      ]
    }
  );
}
function JobSearchPage() {
  const search = useSearch({ from: "/jobs" });
  const navigate = useNavigate({ from: "/jobs" });
  const { isAuthenticated } = useAuth();
  const [searchInput, setSearchInput] = reactExports.useState(search.q ?? "");
  const [locationInput, setLocationInput] = reactExports.useState(search.location ?? "");
  const [selectedTypes, setSelectedTypes] = reactExports.useState([]);
  const [selectedCategory, setSelectedCategory] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [viewMode, setViewMode] = reactExports.useState("grid");
  const [sidebarOpen, setSidebarOpen] = reactExports.useState(false);
  const { data: categories = [] } = useCategories();
  const { data: savedJobsRaw = [] } = useMySavedJobs();
  const saveJob = useSaveJob();
  const unsaveJob = useUnsaveJob();
  const savedJobIds = reactExports.useMemo(
    () => new Set(savedJobsRaw.map((s) => s.jobId.toString())),
    [savedJobsRaw]
  );
  const filter = reactExports.useMemo(
    () => ({
      searchText: search.q || void 0,
      location: search.location || void 0,
      category: selectedCategory || void 0,
      jobType: selectedTypes.length === 1 ? selectedTypes[0] : void 0
    }),
    [search.q, search.location, selectedCategory, selectedTypes]
  );
  const { data: jobs = [], isLoading } = useSearchJobs(filter);
  const totalPages = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));
  const paginatedJobs = jobs.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );
  const filterKey = `${search.q}|${search.location}|${selectedCategory}|${selectedTypes.join(",")}`;
  const prevFilterKey = reactExports.useRef(filterKey);
  if (prevFilterKey.current !== filterKey) {
    prevFilterKey.current = filterKey;
    setPage(1);
  }
  const handleSearch = reactExports.useCallback(() => {
    navigate({
      search: { q: searchInput, location: locationInput, saved: false }
    });
  }, [navigate, searchInput, locationInput]);
  const handleKeyDown = reactExports.useCallback(
    (e) => {
      if (e.key === "Enter") handleSearch();
    },
    [handleSearch]
  );
  const toggleJobType = (type) => {
    setSelectedTypes(
      (prev) => prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };
  const handleSaveToggle = (jobId) => {
    if (!isAuthenticated) return;
    if (savedJobIds.has(jobId.toString())) {
      unsaveJob.mutate(jobId);
    } else {
      saveJob.mutate(jobId);
    }
  };
  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedCategory("");
    setLocationInput("");
    setSearchInput("");
    navigate({ search: { q: "", location: "", saved: false } });
  };
  const hasActiveFilters = selectedTypes.length > 0 || selectedCategory || search.q || search.location;
  const FilterPanel = () => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm", children: "Filters" }),
      hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: clearFilters,
          className: "text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1",
          "data-ocid": "jobs.clear_filters_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 }),
            " Clear all"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "category-select",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
          children: "Category"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "category-select",
          value: selectedCategory,
          onChange: (e) => setSelectedCategory(e.target.value),
          className: "w-full bg-card border border-border/40 rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50",
          "data-ocid": "jobs.category_select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Categories" }),
            categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat.name, children: cat.name }, cat.id.toString()))
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Job Type" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: JOB_TYPE_OPTIONS.map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          className: "flex items-center gap-2 cursor-pointer group",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                checked: selectedTypes.includes(value),
                onChange: () => toggleJobType(value),
                className: "w-4 h-4 rounded border-border accent-primary",
                "data-ocid": `jobs.type_checkbox_${value.toLowerCase()}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground group-hover:text-foreground transition-colors", children: label })
          ]
        },
        value
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "sidebar-location",
          className: "text-xs font-medium text-muted-foreground uppercase tracking-wider",
          children: "Location"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          MapPin,
          {
            size: 14,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "sidebar-location",
            type: "text",
            placeholder: "City or remote",
            value: locationInput,
            onChange: (e) => setLocationInput(e.target.value),
            onKeyDown: handleKeyDown,
            className: "w-full bg-card border border-border/40 rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary/50",
            "data-ocid": "jobs.location_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        onClick: handleSearch,
        className: "w-full",
        size: "sm",
        "data-ocid": "jobs.apply_filters_button",
        children: "Apply Filters"
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        className: "glass rounded-2xl p-4 shadow-elevated",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Search,
              {
                size: 18,
                className: "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Job title, company, or keywords…",
                value: searchInput,
                onChange: (e) => setSearchInput(e.target.value),
                onKeyDown: handleKeyDown,
                className: "pl-11 h-12 bg-background/50 border-border/30 text-base focus:ring-primary/40",
                "data-ocid": "jobs.search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative sm:w-56", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapPin,
              {
                size: 18,
                className: "absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                placeholder: "Location…",
                value: locationInput,
                onChange: (e) => setLocationInput(e.target.value),
                onKeyDown: handleKeyDown,
                className: "pl-11 h-12 bg-background/50 border-border/30",
                "data-ocid": "jobs.location_search_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSearch,
              size: "lg",
              className: "h-12 px-8 font-semibold shrink-0",
              "data-ocid": "jobs.search_button",
              children: "Search Jobs"
            }
          )
        ] })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-64 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-xl p-5 sticky top-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterPanel, {}) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4 flex-wrap gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28 inline-block" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: jobs.length }),
              " ",
              "jobs found"
            ] }) }),
            selectedTypes.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs border-primary/40 text-primary cursor-pointer",
                onClick: () => toggleJobType(t),
                "data-ocid": `jobs.active_filter_${t.toLowerCase()}`,
                children: [
                  t,
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, className: "ml-1" })
                ]
              },
              t
            )),
            selectedCategory && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs border-primary/40 text-primary cursor-pointer",
                onClick: () => setSelectedCategory(""),
                "data-ocid": "jobs.active_filter_category",
                children: [
                  selectedCategory,
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 10, className: "ml-1" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                className: "lg:hidden",
                onClick: () => setSidebarOpen(!sidebarOpen),
                "data-ocid": "jobs.mobile_filter_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { size: 14, className: "mr-1.5" }),
                  "Filters"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("grid"),
                className: `p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"}`,
                "aria-label": "Grid view",
                "data-ocid": "jobs.grid_view_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Grid3x3, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setViewMode("list"),
                className: `p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"}`,
                "aria-label": "List view",
                "data-ocid": "jobs.list_view_toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutList, { size: 16 })
              }
            )
          ] })
        ] }),
        sidebarOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            className: "lg:hidden mb-4 glass rounded-xl p-5",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterPanel, {})
          }
        ),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4",
            children: Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(JobCardSkeleton, { index: i }, `skeleton-item-${i + 1}`))
          }
        ) : paginatedJobs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.96 },
            animate: { opacity: 1, scale: 1 },
            className: "glass rounded-2xl p-12 text-center",
            "data-ocid": "jobs.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 28, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg mb-2", children: "No jobs found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-sm mx-auto", children: "Try broadening your search or adjusting your filters to discover more opportunities." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: clearFilters,
                  "data-ocid": "jobs.reset_search_button",
                  children: "Reset search"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: viewMode === "grid" ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4",
            children: paginatedJobs.map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/jobs/$id",
                params: { id: job.id.toString() },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  JobCard,
                  {
                    job,
                    index: i,
                    isSaved: savedJobIds.has(job.id.toString()),
                    onSave: isAuthenticated ? handleSaveToggle : void 0
                  }
                )
              },
              job.id.toString()
            ))
          }
        ),
        !isLoading && totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setPage((p) => Math.max(1, p - 1)),
              disabled: page === 1,
              "data-ocid": "jobs.pagination_prev",
              children: "Previous"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: Array.from({ length: Math.min(totalPages, 5) }).map(
            (_, i) => {
              const pageNum = totalPages <= 5 ? i + 1 : page <= 3 ? i + 1 : page >= totalPages - 2 ? totalPages - 4 + i : page - 2 + i;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setPage(pageNum),
                  className: `w-8 h-8 rounded-lg text-sm transition-colors ${page === pageNum ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`,
                  "data-ocid": `jobs.page_button_${pageNum}`,
                  children: pageNum
                },
                pageNum
              );
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setPage((p) => Math.min(totalPages, p + 1)),
              disabled: page === totalPages,
              "data-ocid": "jobs.pagination_next",
              children: "Next"
            }
          )
        ] })
      ] })
    ] })
  ] }) });
}
export {
  JobSearchPage as default
};
