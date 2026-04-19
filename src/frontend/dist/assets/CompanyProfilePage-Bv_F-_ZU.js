import { r as reactExports, j as jsxRuntimeExports, a as LoadingSpinner } from "./index-9_dld51r.js";
import { u as ue } from "./index-SLvFq34Q.js";
import { c as createLucideIcon, u as useAuth, A as AppLayout, m as motion } from "./AppLayout-BcyRbxfL.js";
import { s as useEmployerProfile, t as useUpsertEmployerProfile } from "./useQueries-DkMfcUh-.js";
import { C as CircleAlert } from "./circle-alert-DWNlDaNA.js";
import { M as MapPin } from "./map-pin-jnOlkMFk.js";
import { B as Building2 } from "./building-2-BJ8FRHa9.js";
import { S as Save } from "./save-BrftYLZk.js";
import { E as ExternalLink } from "./external-link-C80mo6r5.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode);
function CompanyProfilePage() {
  const { user } = useAuth();
  const userId = (user == null ? void 0 : user.id) ?? null;
  const { data: profile, isLoading } = useEmployerProfile(userId);
  const upsert = useUpsertEmployerProfile();
  const [companyName, setCompanyName] = reactExports.useState("");
  const [companyDescription, setCompanyDescription] = reactExports.useState("");
  const [website, setWebsite] = reactExports.useState("");
  const [location, setLocation] = reactExports.useState("");
  const [companyLogo, setCompanyLogo] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const [logoPreviewError, setLogoPreviewError] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (profile) {
      setCompanyName(profile.companyName || "");
      setCompanyDescription(profile.companyDescription || "");
      setWebsite(profile.website || "");
      setLocation(profile.location || "");
      setCompanyLogo(profile.companyLogo || "");
    }
  }, [profile]);
  function validate() {
    const e = {};
    if (!companyName.trim()) e.companyName = "Company name is required";
    if (website && !/^https?:\/\//.test(website))
      e.website = "Website must start with http:// or https://";
    return e;
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    try {
      await upsert.mutateAsync({
        companyName: companyName.trim() || void 0,
        companyDescription: companyDescription.trim() || void 0,
        website: website.trim() || void 0,
        location: location.trim() || void 0,
        companyLogo: companyLogo.trim() || void 0
      });
      ue.success("Company profile saved!");
    } catch {
      ue.error("Failed to save profile.");
    }
  }
  const logoSrc = (companyLogo == null ? void 0 : companyLogo.startsWith("http")) ? companyLogo : companyName ? `https://logo.clearbit.com/${companyName.toLowerCase().replace(/\s+/g, "")}.com` : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AppLayout, { sidebar: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", "data-ocid": "company-profile.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Company Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Update your company information visible to job seekers" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "lg" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.form,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          onSubmit: handleSubmit,
          className: "lg:col-span-3 glass rounded-2xl p-8 space-y-5",
          "data-ocid": "company-profile.form",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  htmlFor: "cp-company-name",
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
                  id: "cp-company-name",
                  type: "text",
                  value: companyName,
                  onChange: (e) => setCompanyName(e.target.value),
                  placeholder: "e.g. Acme Corp",
                  className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                  "data-ocid": "company-profile.company_name_input"
                }
              ),
              errors.companyName && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "flex items-center gap-1 text-destructive text-xs mt-1",
                  "data-ocid": "company-profile.company_name_field_error",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                    " ",
                    errors.companyName
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "cp-desc",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Company Description"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "textarea",
                {
                  id: "cp-desc",
                  value: companyDescription,
                  onChange: (e) => setCompanyDescription(e.target.value),
                  rows: 4,
                  placeholder: "Tell candidates about your company culture, mission, and values...",
                  className: "w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none",
                  "data-ocid": "company-profile.description_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "cp-website",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Website"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Globe,
                  {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                    size: 15
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "cp-website",
                    type: "url",
                    value: website,
                    onChange: (e) => setWebsite(e.target.value),
                    placeholder: "https://yourcompany.com",
                    className: "w-full bg-muted/40 border border-input rounded-lg pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "company-profile.website_input"
                  }
                )
              ] }),
              errors.website && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "flex items-center gap-1 text-destructive text-xs mt-1",
                  "data-ocid": "company-profile.website_field_error",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12 }),
                    " ",
                    errors.website
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "cp-location",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Location"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MapPin,
                  {
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
                    size: 15
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "cp-location",
                    type: "text",
                    value: location,
                    onChange: (e) => setLocation(e.target.value),
                    placeholder: "e.g. San Francisco, CA",
                    className: "w-full bg-muted/40 border border-input rounded-lg pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "company-profile.location_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "label",
                {
                  htmlFor: "cp-logo",
                  className: "block text-sm font-medium text-foreground mb-1.5",
                  children: "Company Logo URL"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0", children: logoSrc && !logoPreviewError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: logoSrc,
                    alt: "logo preview",
                    className: "w-8 h-8 object-contain",
                    onError: () => setLogoPreviewError(true)
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 18, className: "text-muted-foreground" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "cp-logo",
                    type: "url",
                    value: companyLogo,
                    onChange: (e) => {
                      setCompanyLogo(e.target.value);
                      setLogoPreviewError(false);
                    },
                    placeholder: "https://logo.clearbit.com/yourcompany.com",
                    className: "flex-1 bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "company-profile.logo_url_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1.5", children: [
                "Tip: Use",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-mono", children: "https://logo.clearbit.com/yourcompany.com" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-2 border-t border-border/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "submit",
                disabled: upsert.isPending,
                className: "flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium transition-smooth shadow-elevated disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90",
                "data-ocid": "company-profile.save_button",
                children: upsert.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, { size: "sm" }),
                  " Saving..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 15 }),
                  "Save Profile"
                ] })
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 16 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.15 },
          className: "lg:col-span-2 space-y-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm font-medium", children: "Preview" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-hover rounded-2xl overflow-hidden group", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-28 relative",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.45 0.2 265 / 0.6) 0%, oklch(0.65 0.25 300 / 0.4) 100%)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute inset-0 opacity-20",
                      style: {
                        backgroundImage: "radial-gradient(circle at 30% 70%, oklch(0.65 0.25 300) 0%, transparent 50%)"
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative -mt-8 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-xl bg-card border-2 border-border/40 flex items-center justify-center overflow-hidden shadow-elevated", children: logoSrc && !logoPreviewError ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: logoSrc,
                    alt: companyName || "Company",
                    className: "w-12 h-12 object-contain",
                    onError: () => setLogoPreviewError(true)
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Building2,
                  {
                    size: 28,
                    className: "text-muted-foreground"
                  }
                ) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-bold text-foreground", children: companyName || "Your Company Name" }),
                location && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground text-sm mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 13 }),
                  location
                ] }),
                companyDescription ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-3 line-clamp-3", children: companyDescription }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/40 text-sm mt-3 italic", children: "Your company description will appear here..." }),
                website && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: website,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-flex items-center gap-1.5 text-primary text-sm mt-3 hover:underline",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 13 }),
                      website.replace(/^https?:\/\//, "")
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 pt-4 border-t border-border/30 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "Active Jobs" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground text-sm", children: "–" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground/60 text-xs text-center", children: "This is how your company card appears to job seekers" })
          ]
        }
      )
    ] })
  ] }) });
}
export {
  CompanyProfilePage as default
};
