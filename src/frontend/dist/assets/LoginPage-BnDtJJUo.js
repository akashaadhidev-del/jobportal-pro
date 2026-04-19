import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { c as createLucideIcon, u as useAuth, A as AppLayout, m as motion, a as Briefcase, U as Users } from "./AppLayout-BcyRbxfL.js";
import { A as AnimatePresence } from "./index-iy7rvKKf.js";
import { C as CircleCheck } from "./circle-check-CN1j2PuP.js";
import { T as TrendingUp } from "./trending-up-Bm4sd817.js";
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode$1);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const FEATURES = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 16 }),
    label: "10,000+ live job listings"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 16 }),
    label: "AI-powered job matching"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 16 }),
    label: "Secure Internet Identity login"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 16 }),
    label: "Connect with top employers"
  }
];
const ROLE_FEATURES = [
  {
    role: "Job Seekers",
    color: "text-primary",
    items: [
      "Discover personalized job recommendations",
      "Track application statuses in real-time",
      "Save jobs and apply with one click"
    ]
  },
  {
    role: "Employers",
    color: "text-[oklch(0.75_0.18_150)]",
    items: [
      "Post jobs and reach thousands of candidates",
      "Manage applicants with intuitive tools",
      "Build your employer brand profile"
    ]
  },
  {
    role: "Admins",
    color: "text-[oklch(0.75_0.15_85)]",
    items: [
      "Full platform oversight and analytics",
      "User management and moderation",
      "Real-time statistics dashboard"
    ]
  }
];
function LoginPage() {
  const { login, isLoggingIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);
  reactExports.useEffect(() => {
    const t = setInterval(
      () => setActiveRole((r) => (r + 1) % ROLE_FEATURES.length),
      3e3
    );
    return () => clearInterval(t);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 pointer-events-none",
        "aria-hidden": "true",
        style: {
          background: "radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.65 0.25 300 / 0.12), transparent)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -24 },
          animate: { opacity: 1, x: 0 },
          transition: { duration: 0.5 },
          className: "hidden lg:flex flex-col gap-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                className: "flex items-center gap-3",
                initial: { opacity: 0, y: -12 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: 0.1 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      animate: { rotate: [0, 8, -8, 0] },
                      transition: {
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut"
                      },
                      className: "w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 24, className: "text-primary" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "CareerHub" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Professional Job Portal" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl font-bold text-foreground leading-tight mb-3", children: [
                "Find your ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "dream career" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                "with confidence"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed", children: "Join thousands of professionals discovering opportunities at world-class companies. Your next chapter starts here." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-3", children: FEATURES.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.li,
              {
                initial: { opacity: 0, x: -12 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.2 + i * 0.1 },
                className: "flex items-center gap-3 text-muted-foreground text-sm",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: f.icon }),
                  f.label
                ]
              },
              f.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-5 min-h-[140px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  exit: { opacity: 0, y: -8 },
                  transition: { duration: 0.35 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: `font-display font-semibold text-sm mb-2 ${ROLE_FEATURES[activeRole].color}`,
                        children: [
                          "For ",
                          ROLE_FEATURES[activeRole].role
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1.5", children: ROLE_FEATURES[activeRole].items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex items-start gap-2 text-muted-foreground text-xs",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            CircleCheck,
                            {
                              size: 12,
                              className: "mt-0.5 flex-shrink-0 text-[oklch(0.75_0.18_150)]"
                            }
                          ),
                          item
                        ]
                      },
                      item
                    )) })
                  ]
                },
                activeRole
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 mt-4", children: ROLE_FEATURES.map((rf, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveRole(i),
                  className: `h-1.5 rounded-full transition-all ${i === activeRole ? "w-5 bg-primary" : "w-1.5 bg-border/60"}`
                },
                rf.role
              )) })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay: 0.15 },
          className: "glass rounded-2xl p-8 shadow-elevated",
          "data-ocid": "login.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex lg:hidden items-center gap-3 mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 20, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "CareerHub" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Welcome back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in securely with Internet Identity — no password required." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.button,
              {
                type: "button",
                onClick: () => login(),
                disabled: isLoggingIn,
                whileHover: { scale: 1.02 },
                whileTap: { scale: 0.98 },
                className: "w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-base transition-smooth hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed shadow-elevated",
                "data-ocid": "login.primary_button",
                children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                  "Connecting…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 20 }),
                  "Sign in with Internet Identity"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 my-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "New to CareerHub?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => navigate({ to: "/register" }),
                className: "w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border/60 text-foreground font-medium text-sm transition-smooth hover:border-primary/50 hover:bg-card/60",
                "data-ocid": "login.register_button",
                children: "Create an account"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs text-center mt-6 leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 12, className: "inline mr-1 mb-0.5" }),
              "Secured by Internet Identity — your data stays private and on-chain"
            ] })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  LoginPage as default
};
