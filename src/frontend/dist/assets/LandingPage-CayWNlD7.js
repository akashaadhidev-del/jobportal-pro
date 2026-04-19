import { r as reactExports, u as useNavigate, j as jsxRuntimeExports, L as Link, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as useAuth, A as AppLayout, m as motion, S as Search, B as Button, a as Briefcase, U as Users } from "./AppLayout-BcyRbxfL.js";
import { J as JobCard } from "./JobCard-BHli7_-d.js";
import { u as useActiveJobs } from "./useQueries-DkMfcUh-.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
import { B as Building2 } from "./building-2-BJ8FRHa9.js";
import { T as TrendingUp } from "./trending-up-Bm4sd817.js";
import { A as ArrowRight } from "./arrow-right-CsUihZjx.js";
import { C as CircleCheck } from "./circle-check-CN1j2PuP.js";
import "./badge-BW0xsBrt.js";
import "./index-CVeKncIE.js";
const FEATURED_COMPANIES = [
  { name: "Google", domain: "google" },
  { name: "Meta", domain: "meta" },
  { name: "Microsoft", domain: "microsoft" },
  { name: "Amazon", domain: "amazon" },
  { name: "Apple", domain: "apple" },
  { name: "Netflix", domain: "netflix" },
  { name: "Spotify", domain: "spotify" },
  { name: "Stripe", domain: "stripe" }
];
const MOCK_JOBS = [
  {
    id: 1n,
    title: "Senior Frontend Engineer",
    company: "Google",
    companyLogo: "https://logo.clearbit.com/google.com",
    location: "San Francisco, CA",
    jobType: "FullTime",
    salaryMin: 160000n,
    salaryMax: 220000n,
    category: "Engineering",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 2n,
    title: "Product Designer",
    company: "Meta",
    companyLogo: "https://logo.clearbit.com/meta.com",
    location: "Menlo Park, CA",
    jobType: "FullTime",
    salaryMin: 140000n,
    salaryMax: 195000n,
    category: "Design",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 3n,
    title: "Staff Software Engineer",
    company: "Microsoft",
    companyLogo: "https://logo.clearbit.com/microsoft.com",
    location: "Seattle, WA",
    jobType: "FullTime",
    salaryMin: 180000n,
    salaryMax: 250000n,
    category: "Engineering",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 4n,
    title: "Senior Data Scientist",
    company: "Amazon",
    companyLogo: "https://logo.clearbit.com/amazon.com",
    location: "Remote",
    jobType: "Remote",
    salaryMin: 155000n,
    salaryMax: 210000n,
    category: "Data Science",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 5n,
    title: "iOS Software Engineer",
    company: "Apple",
    companyLogo: "https://logo.clearbit.com/apple.com",
    location: "Cupertino, CA",
    jobType: "FullTime",
    salaryMin: 170000n,
    salaryMax: 240000n,
    category: "Engineering",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 6n,
    title: "Backend Engineer",
    company: "Stripe",
    companyLogo: "https://logo.clearbit.com/stripe.com",
    location: "San Francisco, CA",
    jobType: "FullTime",
    salaryMin: 165000n,
    salaryMax: 230000n,
    category: "Engineering",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 7n,
    title: "Machine Learning Engineer",
    company: "Netflix",
    companyLogo: "https://logo.clearbit.com/netflix.com",
    location: "Los Gatos, CA",
    jobType: "FullTime",
    salaryMin: 190000n,
    salaryMax: 270000n,
    category: "Engineering",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  },
  {
    id: 8n,
    title: "DevOps Engineer",
    company: "Spotify",
    companyLogo: "https://logo.clearbit.com/spotify.com",
    location: "Remote",
    jobType: "Remote",
    salaryMin: 130000n,
    salaryMax: 180000n,
    category: "DevOps",
    description: "",
    status: "Active",
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: ""
  }
];
const STATS = [
  { icon: Briefcase, label: "Open Positions", value: "12,400+" },
  { icon: Building2, label: "Top Companies", value: "2,800+" },
  { icon: Users, label: "Active Candidates", value: "340,000+" },
  { icon: TrendingUp, label: "Jobs Filled / Month", value: "4,200+" }
];
const PERKS = [
  "Personalized job recommendations",
  "One-click application tracking",
  "Direct messages with recruiters",
  "Salary insights & benchmarks"
];
function LandingPage() {
  const [searchText, setSearchText] = reactExports.useState("");
  const [locationText, setLocationText] = reactExports.useState("");
  const { data: liveJobs, isLoading } = useActiveJobs();
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const displayJobs = liveJobs && liveJobs.length > 0 ? liveJobs.slice(0, 8) : MOCK_JOBS;
  const handleSearch = () => {
    navigate({
      to: "/jobs",
      search: { q: searchText, location: locationText, saved: false }
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppLayout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden min-h-[88vh] flex items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/hero-bg.dim_1600x900.jpg",
            alt: "",
            className: "w-full h-full object-cover opacity-30"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -8 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4 },
            className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/30 border text-primary text-sm font-medium mb-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary animate-pulse-subtle" }),
              "Over 12,000 new jobs added this month"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.1 },
            className: "font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-4",
            children: [
              "Find your",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "bg-gradient-to-r from-primary to-[oklch(0.6_0.18_150)] bg-clip-text text-transparent", children: "dream job." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.5, delay: 0.2 },
            className: "text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto mb-10",
            children: "Discover thousands of job opportunities from top companies worldwide. Your next career move starts here."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.3 },
            className: "max-w-2xl mx-auto",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 glass rounded-2xl p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex items-center gap-2 px-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Search,
                  {
                    size: 18,
                    className: "text-muted-foreground flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "e.g., Senior Product Designer",
                    value: searchText,
                    onChange: (e) => setSearchText(e.target.value),
                    onKeyDown: (e) => e.key === "Enter" && handleSearch(),
                    className: "flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0",
                    "data-ocid": "hero.search_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden sm:flex w-px bg-border/40 self-stretch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex items-center gap-2 px-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MapPin,
                  {
                    size: 18,
                    className: "text-muted-foreground flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    placeholder: "e.g., San Francisco, CA",
                    value: locationText,
                    onChange: (e) => setLocationText(e.target.value),
                    onKeyDown: (e) => e.key === "Enter" && handleSearch(),
                    className: "flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0",
                    "data-ocid": "hero.location_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "hero",
                  onClick: handleSearch,
                  "data-ocid": "hero.search_button",
                  children: "Search Jobs"
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.5, delay: 0.5 },
            className: "flex flex-wrap items-center justify-center gap-2 mt-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "Popular:" }),
              ["Engineering", "Design", "Product", "Data Science", "Remote"].map(
                (tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/jobs",
                    search: { q: tag, location: "", saved: false },
                    className: "px-3 py-1 rounded-full text-xs font-medium bg-muted/40 border border-border/30 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-smooth",
                    children: tag
                  },
                  tag
                )
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-y border-border/30 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-6", children: STATS.map((stat, i) => {
      const Icon = stat.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.3, delay: i * 0.07 },
          className: "text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold text-foreground", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: stat.label })
          ]
        },
        stat.label
      );
    }) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Featured Jobs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Hand-picked opportunities from top employers" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/jobs",
            search: { q: "", location: "", saved: false },
            className: "flex items-center gap-1.5 text-primary text-sm font-medium hover:underline",
            "data-ocid": "landing.view_all_jobs.link",
            children: [
              "View all ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { message: "Loading jobs..." }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: displayJobs.map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        JobCard,
        {
          job,
          index: i,
          onClick: () => navigate({
            to: "/jobs/$id",
            params: { id: job.id.toString() }
          })
        },
        job.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-14 bg-muted/20 border-y border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground text-sm font-medium mb-8 uppercase tracking-wider", children: "Trusted by teams at" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center justify-center gap-8", children: FEATURED_COMPANIES.map((company, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          transition: { duration: 0.3, delay: i * 0.06 },
          className: "flex items-center justify-center",
          title: company.name,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: `https://logo.clearbit.com/${company.domain}.com`,
              alt: `${company.name} logo`,
              className: "h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-smooth grayscale hover:grayscale-0",
              onError: (e) => {
                e.currentTarget.style.display = "none";
              }
            }
          )
        },
        company.name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground mb-4", children: "Your career, reimagined." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8 leading-relaxed", children: "Workforce connects ambitious professionals with world-class companies. Streamline your job search with intelligent matching and real-time insights." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-3 mb-8", children: PERKS.map((perk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-center gap-3 text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CircleCheck,
                    {
                      size: 18,
                      className: "text-[oklch(0.75_0.18_150)] flex-shrink-0"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: perk })
                ]
              },
              perk
            )) }),
            !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "hero",
                onClick: login,
                "data-ocid": "landing.cta_signup.button",
                children: [
                  "Start your search — it's free",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/jobs", search: { q: "", location: "", saved: false }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "hero", "data-ocid": "landing.cta_browse.button", children: [
              "Browse all jobs",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
            ] }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.5, delay: 0.1 },
          className: "relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass rounded-2xl p-6 space-y-3", children: MOCK_JOBS.slice(0, 4).map((job, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: 10 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.1 },
                className: "flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/20 hover:border-primary/30 transition-smooth cursor-pointer",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: job.companyLogo,
                      alt: job.company,
                      className: "w-9 h-9 rounded-md object-contain bg-card p-1",
                      onError: (e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=36&bold=true`;
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: job.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      job.company,
                      " · ",
                      job.location
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-[oklch(0.75_0.18_150)] font-medium whitespace-nowrap", children: [
                    "$",
                    Number(job.salaryMin) / 1e3,
                    "k+"
                  ] })
                ]
              },
              job.id.toString()
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border-primary/30 border animate-float", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-primary", children: "🔥 247 applied today" }) })
          ]
        }
      )
    ] }) }) }),
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 bg-muted/30 border-t border-border/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-3", children: "Ready to land your next role?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Join 340,000+ professionals finding their dream careers through Workforce." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "hero",
                onClick: login,
                "data-ocid": "landing.cta_bottom.button",
                children: "Sign up — it's free"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/jobs", search: { q: "", location: "", saved: false }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                "data-ocid": "landing.browse_jobs.button",
                children: "Browse jobs"
              }
            ) })
          ] })
        ]
      }
    ) }) })
  ] });
}
export {
  LandingPage as default
};
