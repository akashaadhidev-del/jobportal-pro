import { r as reactExports, j as jsxRuntimeExports, u as useNavigate } from "./index-9_dld51r.js";
import { B as Button } from "./button-BkxzZbSc.js";
import { I as Input } from "./input-6hn19Cyt.js";
import { P as Primitive, S as Separator } from "./separator-B2gbavkG.js";
import { c as createLucideIcon, j as cn, u as useAuth, A as AppLayout, m as motion, l as User, a as Briefcase, F as FileText, X } from "./AppLayout-BcyRbxfL.js";
import { S as Skeleton } from "./skeleton-BnY-4Omp.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as useSeekerProfile, n as useUpsertSeekerProfile } from "./useQueries-DkMfcUh-.js";
import { S as Save } from "./save-BrftYLZk.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
import { E as ExternalLink } from "./external-link-C80mo6r5.js";
import { P as Plus } from "./plus-4JPVqBoq.js";
import "./index-CVeKncIE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
  ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
  ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }]
];
const Link2 = createLucideIcon("link-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m10 17 5-5-5-5", key: "1bsop3" }],
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", key: "u53s6r" }]
];
const LogIn = createLucideIcon("log-in", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const SUGGESTED_SKILLS = [
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Java",
  "Go",
  "SQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "GraphQL",
  "REST APIs",
  "Machine Learning",
  "UI/UX Design",
  "Product Management"
];
function ProfileSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-2xl p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: ["f1", "f2", "f3", "f4"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" })
    ] }, k)) })
  ] }) });
}
function SkillTag({
  skill,
  onRemove
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.span,
    {
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.8 },
      className: "inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/25 text-primary text-sm rounded-full",
      children: [
        skill,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onRemove,
            className: "text-primary/60 hover:text-primary transition-colors",
            "aria-label": `Remove ${skill}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
          }
        )
      ]
    }
  );
}
function SeekerProfilePage() {
  const { user, isAuthenticated, isInitializing, login } = useAuth();
  const navigate = useNavigate();
  const { data: profile, isLoading: profileLoading } = useSeekerProfile(
    (user == null ? void 0 : user.id) ?? null
  );
  const upsertProfile = useUpsertSeekerProfile();
  const [bio, setBio] = reactExports.useState("");
  const [location, setLocation] = reactExports.useState("");
  const [resumeUrl, setResumeUrl] = reactExports.useState("");
  const [skills, setSkills] = reactExports.useState([]);
  const [skillInput, setSkillInput] = reactExports.useState("");
  const [showSuggestions, setShowSuggestions] = reactExports.useState(false);
  const [isDirty, setIsDirty] = reactExports.useState(false);
  const skillInputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (profile) {
      setBio(profile.bio ?? "");
      setLocation(profile.location ?? "");
      setResumeUrl(profile.resumeUrl ?? "");
      setSkills(profile.skills ?? []);
    }
  }, [profile]);
  const handleChange = (setter) => (v) => {
    setter(v);
    setIsDirty(true);
  };
  const addSkill = (skill) => {
    const trimmed = skill.trim();
    if (!trimmed || skills.includes(trimmed)) return;
    handleChange(setSkills)([...skills, trimmed]);
    setSkillInput("");
    setShowSuggestions(false);
  };
  const removeSkill = (skill) => {
    handleChange(setSkills)(skills.filter((s) => s !== skill));
  };
  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(skillInput);
    }
  };
  const filteredSuggestions = SUGGESTED_SKILLS.filter(
    (s) => s.toLowerCase().includes(skillInput.toLowerCase()) && !skills.includes(s)
  ).slice(0, 6);
  const handleSave = async () => {
    if (!isAuthenticated) return;
    upsertProfile.mutate(
      { bio, location, resumeUrl, skills },
      {
        onSuccess: () => {
          ue.success("Profile saved successfully!");
          setIsDirty(false);
        },
        onError: () => {
          ue.error("Failed to save profile. Please try again.");
        }
      }
    );
  };
  if (!isInitializing && !isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-lg mx-auto px-4 py-20 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        className: "glass rounded-2xl p-12",
        "data-ocid": "profile.auth_required",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 28, className: "text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "Sign in to view your profile" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Create your professional profile and start applying to top companies." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              size: "lg",
              className: "gap-2",
              "data-ocid": "profile.login_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { size: 18 }),
                "Sign In with Internet Identity"
              ]
            }
          )
        ]
      }
    ) }) });
  }
  if (isInitializing || profileLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileSkeleton, {}) }) });
  }
  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent((user == null ? void 0 : user.name) ?? "User")}&background=6366F1&color=fff&size=80&bold=true`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-center justify-between",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "My Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Keep your profile updated to attract the best opportunities." })
          ] }),
          isDirty && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSave,
              disabled: upsertProfile.isPending,
              className: "gap-2 shrink-0",
              "data-ocid": "profile.save_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 16 }),
                upsertProfile.isPending ? "Saving…" : "Save changes"
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.05 },
        className: "glass rounded-2xl p-6 shadow-elevated",
        "data-ocid": "profile.identity_card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: avatarUrl,
                alt: (user == null ? void 0 : user.name) ?? "Profile",
                className: "w-20 h-20 rounded-full ring-2 ring-primary/30 object-cover"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-1 -right-1 w-6 h-6 bg-[oklch(0.6_0.18_150)] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { size: 12, className: "text-white" }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-xl truncate", children: (user == null ? void 0 : user.name) ?? "Your Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm truncate", children: (user == null ? void 0 : user.email) ?? "" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block px-2.5 py-0.5 bg-primary/10 border border-primary/25 text-primary text-xs rounded-full font-medium", children: "Job Seeker" }),
              location && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 11 }),
                location
              ] })
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.1 },
        className: "glass rounded-2xl p-6",
        "data-ocid": "profile.bio_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 16, className: "text-primary" }),
            "About Me"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "bio",
                className: "text-xs text-muted-foreground uppercase tracking-wider",
                children: "Bio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "bio",
                placeholder: "Describe your experience, skills, and career goals…",
                value: bio,
                onChange: (e) => handleChange(setBio)(e.target.value),
                className: "min-h-[120px] bg-background/50 border-border/30 resize-none focus:ring-primary/40",
                "data-ocid": "profile.bio_textarea"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
              bio.length,
              "/500"
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15 },
        className: "glass rounded-2xl p-6",
        "data-ocid": "profile.contact_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 16, className: "text-primary" }),
            "Location & Resume"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "location",
                  className: "text-xs text-muted-foreground uppercase tracking-wider",
                  children: "Location"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MapPin,
                  {
                    size: 15,
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "location",
                    placeholder: "San Francisco, CA",
                    value: location,
                    onChange: (e) => handleChange(setLocation)(e.target.value),
                    className: "pl-9 bg-background/50 border-border/30 focus:ring-primary/40",
                    "data-ocid": "profile.location_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "resumeUrl",
                  className: "text-xs text-muted-foreground uppercase tracking-wider",
                  children: "Resume URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link2,
                  {
                    size: 15,
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "resumeUrl",
                    placeholder: "https://drive.google.com/…",
                    value: resumeUrl,
                    onChange: (e) => handleChange(setResumeUrl)(e.target.value),
                    className: "pl-9 bg-background/50 border-border/30 focus:ring-primary/40",
                    "data-ocid": "profile.resume_url_input"
                  }
                )
              ] })
            ] })
          ] }),
          resumeUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: resumeUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "mt-3 inline-flex items-center gap-1.5 text-sm text-primary hover:underline",
              "data-ocid": "profile.resume_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14 }),
                "View Resume",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 12 })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        className: "glass rounded-2xl p-6",
        "data-ocid": "profile.skills_section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 16, className: "text-primary" }),
            "Skills"
          ] }),
          skills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2 mb-4", children: skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            SkillTag,
            {
              skill,
              onRemove: () => removeSkill(skill)
            },
            skill
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Plus,
                  {
                    size: 15,
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    ref: skillInputRef,
                    type: "text",
                    placeholder: "Add a skill (e.g. React, Python)…",
                    value: skillInput,
                    onChange: (e) => {
                      setSkillInput(e.target.value);
                      setShowSuggestions(e.target.value.length > 0);
                    },
                    onKeyDown: handleSkillKeyDown,
                    onFocus: () => setShowSuggestions(skillInput.length > 0),
                    onBlur: () => setTimeout(() => setShowSuggestions(false), 150),
                    className: "w-full bg-background/50 border border-border/30 rounded-lg pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary/50",
                    "data-ocid": "profile.skill_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "outline",
                  size: "sm",
                  onClick: () => addSkill(skillInput),
                  disabled: !skillInput.trim(),
                  className: "px-4",
                  "data-ocid": "profile.add_skill_button",
                  children: "Add"
                }
              )
            ] }),
            showSuggestions && filteredSuggestions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: -4 },
                animate: { opacity: 1, y: 0 },
                className: "absolute z-10 mt-1 w-full bg-popover border border-border/40 rounded-lg shadow-elevated overflow-hidden",
                children: filteredSuggestions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onMouseDown: () => addSkill(s),
                    className: "w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted/60 transition-colors",
                    children: s
                  },
                  s
                ))
              }
            )
          ] }),
          skills.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-2", children: "Popular skills:" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: SUGGESTED_SKILLS.slice(0, 8).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => addSkill(s),
                className: "text-xs px-2.5 py-1 border border-border/40 rounded-full text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors",
                "data-ocid": `profile.suggest_skill_${s.toLowerCase().replace(/\s+/g, "_")}`,
                children: [
                  "+ ",
                  s
                ]
              },
              s
            )) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "opacity-20" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: { delay: 0.25 },
        className: "flex justify-end gap-3 pb-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false }
              }),
              "data-ocid": "profile.cancel_button",
              children: "Browse Jobs"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleSave,
              disabled: upsertProfile.isPending,
              size: "lg",
              className: "px-8 gap-2",
              "data-ocid": "profile.submit_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 16 }),
                upsertProfile.isPending ? "Saving…" : "Save Profile"
              ]
            }
          )
        ]
      }
    )
  ] }) });
}
export {
  SeekerProfilePage as default
};
