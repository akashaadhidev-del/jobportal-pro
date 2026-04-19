import { u as useNavigate, r as reactExports, j as jsxRuntimeExports, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { J as JobType, A as AppLayout, m as motion, a as Briefcase } from "./AppLayout-BcyRbxfL.js";
import { q as useCreateJob, j as useCategories } from "./useQueries-DkMfcUh-.js";
import { A as ArrowLeft } from "./arrow-left-DPlFIgp3.js";
import { C as CircleAlert } from "./circle-alert-DWNlDaNA.js";
const JOB_TYPES = [
  { value: JobType.FullTime, label: "Full Time" },
  { value: JobType.PartTime, label: "Part Time" },
  { value: JobType.Remote, label: "Remote" }
];
const POPULAR_COMPANIES = [
  { name: "Google", logo: "https://logo.clearbit.com/google.com" },
  { name: "Meta", logo: "https://logo.clearbit.com/meta.com" },
  { name: "Microsoft", logo: "https://logo.clearbit.com/microsoft.com" },
  { name: "Amazon", logo: "https://logo.clearbit.com/amazon.com" },
  { name: "Apple", logo: "https://logo.clearbit.com/apple.com" },
  { name: "Netflix", logo: "https://logo.clearbit.com/netflix.com" },
  { name: "Stripe", logo: "https://logo.clearbit.com/stripe.com" },
  { name: "Airbnb", logo: "https://logo.clearbit.com/airbnb.com" }
];
function PostJobPage() {
  const navigate = useNavigate();
  const createJob = useCreateJob();
  const { data: categories = [], isLoading: loadingCategories } = useCategories();
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [location, setLocation] = reactExports.useState("");
  const [salaryMin, setSalaryMin] = reactExports.useState("");
  const [salaryMax, setSalaryMax] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("");
  const [jobType, setJobType] = reactExports.useState(JobType.FullTime);
  const [company, setCompany] = reactExports.useState("");
  const [companyLogo, setCompanyLogo] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  function validate() {
    const e = {};
    if (!title.trim()) e.title = "Job title is required";
    if (!description.trim()) e.description = "Description is required";
    if (!company.trim()) e.company = "Company name is required";
    if (!location.trim()) e.location = "Location is required";
    if (!category) e.category = "Please select a category";
    if (salaryMin && salaryMax && Number(salaryMin) > Number(salaryMax))
      e.salaryMax = "Max salary must be ≥ min salary";
    return e;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await createJob.mutateAsync({
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        company: company.trim(),
        companyLogo: companyLogo.trim(),
        category,
        jobType,
        salaryMin: BigInt(salaryMin ? Math.round(Number(salaryMin) * 1e3) : 0),
        salaryMax: BigInt(salaryMax ? Math.round(Number(salaryMax) * 1e3) : 0)
      });
      ue.success("Job posted successfully!");
      navigate({ to: "/my-listings" });
    } catch {
      ue.error("Failed to post job. Please try again.");
    }
  }
  function selectCompany(name, logo) {
    setCompany(name);
    setCompanyLogo(logo);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto", "data-ocid": "post-job.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth",
        onClick: () => navigate({ to: "/employer-dashboard" }),
        "data-ocid": "post-job.back_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
          "Back to Dashboard"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "glass rounded-2xl overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/10 border-b border-border/30 px-8 py-6 flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 rounded-xl bg-primary/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "text-primary", size: 24 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Post a New Job" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Fill in the details to attract great candidates" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "p-8 space-y-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-3 font-medium", children: "Quick select company" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: POPULAR_COMPANIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: `flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-smooth ${company === c.name ? "border-primary bg-primary/10 text-primary" : "border-border/40 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"}`,
                  onClick: () => selectCompany(c.name, c.logo),
                  "data-ocid": `post-job.company_quick.${c.name.toLowerCase()}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: c.logo,
                        alt: c.name,
                        className: "w-4 h-4 object-contain",
                        onError: (e) => {
                          e.currentTarget.style.display = "none";
                        }
                      }
                    ),
                    c.name
                  ]
                },
                c.name
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "pj-title",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: [
                      "Job Title ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "pj-title",
                    type: "text",
                    value: title,
                    onChange: (e) => setTitle(e.target.value),
                    placeholder: "e.g. Senior Frontend Engineer",
                    className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth",
                    "data-ocid": "post-job.title_input"
                  }
                ),
                errors.title && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "flex items-center gap-1 text-destructive text-xs mt-1",
                    "data-ocid": "post-job.title_field_error",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                      " ",
                      errors.title
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "pj-job-type",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: "Job Type"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "select",
                  {
                    id: "pj-job-type",
                    value: jobType,
                    onChange: (e) => setJobType(e.target.value),
                    className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "post-job.job_type_select",
                    children: JOB_TYPES.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t.value, children: t.label }, t.value))
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "pj-company",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: [
                      "Company Name ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "pj-company",
                    type: "text",
                    value: company,
                    onChange: (e) => setCompany(e.target.value),
                    placeholder: "e.g. Google",
                    className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "post-job.company_input"
                  }
                ),
                errors.company && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "flex items-center gap-1 text-destructive text-xs mt-1",
                    "data-ocid": "post-job.company_field_error",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                      " ",
                      errors.company
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "pj-logo",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: "Company Logo URL"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  companyLogo && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: companyLogo,
                      alt: "preview",
                      className: "w-8 h-8 rounded object-contain border border-border/40 flex-shrink-0",
                      onError: (e) => {
                        e.currentTarget.style.display = "none";
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "pj-logo",
                      type: "url",
                      value: companyLogo,
                      onChange: (e) => setCompanyLogo(e.target.value),
                      placeholder: "https://logo.clearbit.com/...",
                      className: "flex-1 bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                      "data-ocid": "post-job.company_logo_input"
                    }
                  )
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "pj-desc",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: [
                    "Job Description ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "pj-desc",
                  value: description,
                  onChange: (e) => setDescription(e.target.value),
                  rows: 6,
                  placeholder: "Describe the role, responsibilities, and requirements...",
                  className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none",
                  "data-ocid": "post-job.description_textarea"
                }
              ),
              errors.description && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "flex items-center gap-1 text-destructive text-xs mt-1",
                  "data-ocid": "post-job.description_field_error",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                    " ",
                    errors.description
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "pj-location",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: [
                      "Location ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "pj-location",
                    type: "text",
                    value: location,
                    onChange: (e) => setLocation(e.target.value),
                    placeholder: "e.g. San Francisco, CA or Remote",
                    className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "post-job.location_input"
                  }
                ),
                errors.location && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "flex items-center gap-1 text-destructive text-xs mt-1",
                    "data-ocid": "post-job.location_field_error",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                      " ",
                      errors.location
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "pj-category",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: [
                      "Category ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                loadingCategories ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 py-2.5 text-muted-foreground text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
                  " Loading categories..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "select",
                  {
                    id: "pj-category",
                    value: category,
                    onChange: (e) => setCategory(e.target.value),
                    className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "post-job.category_select",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a category" }),
                      categories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: cat.name, children: cat.name }, String(cat.id)))
                    ]
                  }
                ),
                errors.category && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "flex items-center gap-1 text-destructive text-xs mt-1",
                    "data-ocid": "post-job.category_field_error",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                      " ",
                      errors.category
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "block text-sm font-medium text-foreground mb-1.5", children: "Annual Salary Range (USD)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "$" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "pj-salary-min",
                      type: "number",
                      value: salaryMin,
                      onChange: (e) => setSalaryMin(e.target.value),
                      placeholder: "60,000",
                      min: 0,
                      "aria-label": "Minimum salary",
                      className: "w-full bg-muted/40 border border-input rounded-lg pl-6 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                      "data-ocid": "post-job.salary_min_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "$" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "pj-salary-max",
                      type: "number",
                      value: salaryMax,
                      onChange: (e) => setSalaryMax(e.target.value),
                      placeholder: "120,000",
                      min: 0,
                      "aria-label": "Maximum salary",
                      className: "w-full bg-muted/40 border border-input rounded-lg pl-6 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                      "data-ocid": "post-job.salary_max_input"
                    }
                  )
                ] })
              ] }),
              errors.salaryMax && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "flex items-center gap-1 text-destructive text-xs mt-1",
                  "data-ocid": "post-job.salary_field_error",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                    " ",
                    errors.salaryMax
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 pt-2 border-t border-border/30", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "px-5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground border border-border/40 hover:border-border transition-smooth",
                  onClick: () => navigate({ to: "/employer-dashboard" }),
                  "data-ocid": "post-job.cancel_button",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: createJob.isPending,
                  className: "flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium transition-smooth shadow-elevated disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90",
                  "data-ocid": "post-job.submit_button",
                  children: createJob.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
                    " Posting..."
                  ] }) : "Post Job"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] }) });
}
export {
  PostJobPage as default
};
