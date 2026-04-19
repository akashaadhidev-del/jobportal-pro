import { u as useNavigate, r as reactExports, j as jsxRuntimeExports } from "./index-9_dld51r.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, u as useAuth, A as AppLayout, m as motion, a as Briefcase, C as ChevronRight, R as Role } from "./AppLayout-BcyRbxfL.js";
import { C as CircleCheck } from "./circle-check-CN1j2PuP.js";
import { A as AnimatePresence } from "./index-iy7rvKKf.js";
import { A as ArrowLeft } from "./arrow-left-DPlFIgp3.js";
import { B as Building2 } from "./building-2-BJ8FRHa9.js";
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
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const ShieldCheck = createLucideIcon("shield-check", __iconNode);
const ROLE_CARDS = [
  {
    role: Role.JobSeeker,
    label: "Job Seeker",
    description: "Find your dream role at top companies",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 28 }),
    color: "text-primary",
    borderColor: "border-primary/60",
    perks: [
      "Browse thousands of live job listings",
      "One-click apply to any job",
      "Track all your applications"
    ]
  },
  {
    role: Role.Employer,
    label: "Employer",
    description: "Post jobs and hire the best talent",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 28 }),
    color: "text-[oklch(0.75_0.18_150)]",
    borderColor: "border-[oklch(0.6_0.18_150/0.6)]",
    perks: [
      "Reach thousands of qualified candidates",
      "Manage applicants from your dashboard",
      "Build a compelling company profile"
    ]
  },
  {
    role: Role.Admin,
    label: "Admin",
    description: "Manage the platform and users",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldCheck, { size: 28 }),
    color: "text-[oklch(0.75_0.15_85)]",
    borderColor: "border-[oklch(0.65_0.15_85/0.6)]",
    perks: [
      "Full platform oversight",
      "User management tools",
      "Analytics and insights"
    ]
  }
];
function RegisterPage() {
  var _a, _b, _c, _d;
  const navigate = useNavigate();
  const { registerUser, isRegistering, login, isLoggingIn } = useAuth();
  const [step, setStep] = reactExports.useState(1);
  const [selectedRole, setSelectedRole] = reactExports.useState(null);
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!selectedRole || !validate()) return;
    try {
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        role: selectedRole
      });
      ue.success("Account created! Welcome to CareerHub.");
      navigate({ to: "/dashboard" });
    } catch {
      ue.error("Registration failed. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "fixed inset-0 pointer-events-none",
        "aria-hidden": "true",
        style: {
          background: "radial-gradient(ellipse 70% 40% at 60% 0%, oklch(0.65 0.25 300 / 0.1), transparent)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full max-w-2xl relative z-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: -12 },
          animate: { opacity: 1, y: 0 },
          className: "text-center mb-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 20, className: "text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "CareerHub" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold text-foreground mb-2", children: "Create your account" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: step === 1 ? "Choose how you want to use CareerHub" : "Tell us a bit about yourself" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-3 mb-8", children: [1, 2].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-smooth ${s < step ? "bg-[oklch(0.6_0.18_150)] text-background" : s === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`,
            children: s < step ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14 }) : s
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-medium ${s === step ? "text-foreground" : "text-muted-foreground"}`,
            children: s === 1 ? "Choose Role" : "Your Details"
          }
        ),
        s < 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "text-border" })
      ] }, s)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20 },
            transition: { duration: 0.3 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6", children: ROLE_CARDS.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.button,
                {
                  type: "button",
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.1 },
                  onClick: () => setSelectedRole(card.role),
                  className: `glass rounded-xl p-5 text-left transition-smooth hover:scale-[1.02] border-2 ${selectedRole === card.role ? card.borderColor : "border-transparent hover:border-border/40"}`,
                  "data-ocid": `register.role.${card.label.toLowerCase().replace(" ", "_")}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mb-3 ${card.color}`, children: card.icon }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base mb-1", children: card.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-4 leading-relaxed", children: card.description }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1.5", children: card.perks.map((perk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex items-start gap-1.5 text-xs text-muted-foreground",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            CircleCheck,
                            {
                              size: 11,
                              className: "mt-0.5 flex-shrink-0 text-[oklch(0.75_0.18_150)]"
                            }
                          ),
                          perk
                        ]
                      },
                      perk
                    )) }),
                    selectedRole === card.role && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: `mt-3 text-xs font-medium ${card.color} flex items-center gap-1`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 12 }),
                          " Selected"
                        ]
                      }
                    )
                  ]
                },
                card.role
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  disabled: !selectedRole,
                  onClick: () => setStep(2),
                  className: "w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed",
                  "data-ocid": "register.next_button",
                  children: [
                    "Continue as",
                    " ",
                    selectedRole ? (_a = ROLE_CARDS.find((c) => c.role === selectedRole)) == null ? void 0 : _a.label : "…"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-muted-foreground text-sm mt-4", children: [
                "Already have an account?",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => navigate({ to: "/login" }),
                    className: "text-primary hover:underline",
                    "data-ocid": "register.login_link",
                    children: "Sign in"
                  }
                )
              ] })
            ]
          },
          "step1"
        ),
        step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            exit: { opacity: 0, x: -20 },
            transition: { duration: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8 shadow-elevated", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setStep(1),
                  className: "flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth",
                  "data-ocid": "register.back_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
                    " Back"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "reg-name",
                      className: "block text-sm font-medium text-foreground mb-1.5",
                      children: "Full Name"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "reg-name",
                      type: "text",
                      value: name,
                      onChange: (e) => {
                        setName(e.target.value);
                        if (errors.name)
                          setErrors((prev) => ({ ...prev, name: void 0 }));
                      },
                      placeholder: "Jane Smith",
                      className: "w-full px-4 py-3 rounded-xl bg-muted/40 border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth text-sm",
                      "data-ocid": "register.name_input"
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs mt-1",
                      "data-ocid": "register.name.field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "reg-email",
                      className: "block text-sm font-medium text-foreground mb-1.5",
                      children: "Email Address"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "reg-email",
                      type: "email",
                      value: email,
                      onChange: (e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((prev) => ({
                            ...prev,
                            email: void 0
                          }));
                      },
                      placeholder: "jane@example.com",
                      className: "w-full px-4 py-3 rounded-xl bg-muted/40 border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth text-sm",
                      "data-ocid": "register.email_input"
                    }
                  ),
                  errors.email && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs mt-1",
                      "data-ocid": "register.email.field_error",
                      children: errors.email
                    }
                  )
                ] }),
                selectedRole && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-primary", children: (_b = ROLE_CARDS.find((c) => c.role === selectedRole)) == null ? void 0 : _b.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground text-sm font-medium", children: [
                      "Registering as",
                      " ",
                      (_c = ROLE_CARDS.find((c) => c.role === selectedRole)) == null ? void 0 : _c.label
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: (_d = ROLE_CARDS.find((c) => c.role === selectedRole)) == null ? void 0 : _d.description })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-xl bg-muted/40 border border-border/40 px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs leading-relaxed", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ShieldCheck,
                    {
                      size: 12,
                      className: "inline mr-1 text-[oklch(0.75_0.18_150)]"
                    }
                  ),
                  "You'll need to authenticate with",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "Internet Identity" }),
                  " ",
                  "before your account is created. Click below to proceed."
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => login(),
                    disabled: isLoggingIn,
                    className: "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-primary/40 text-primary font-medium text-sm transition-smooth hover:bg-primary/10 disabled:opacity-60",
                    "data-ocid": "register.connect_identity_button",
                    children: isLoggingIn ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" }),
                      "Connecting…"
                    ] }) : "Connect Internet Identity"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    disabled: isRegistering,
                    className: "w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:bg-primary/90 disabled:opacity-50",
                    "data-ocid": "register.submit_button",
                    children: isRegistering ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" }),
                      "Creating account…"
                    ] }) : "Create Account"
                  }
                )
              ] })
            ] })
          },
          "step2"
        )
      ] })
    ] })
  ] }) });
}
export {
  RegisterPage as default
};
