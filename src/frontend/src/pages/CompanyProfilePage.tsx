import {
  AlertCircle,
  Building2,
  ExternalLink,
  Globe,
  MapPin,
  Save,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import {
  useEmployerProfile,
  useUpsertEmployerProfile,
} from "../hooks/useQueries";

export default function CompanyProfilePage() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const { data: profile, isLoading } = useEmployerProfile(userId);
  const upsert = useUpsertEmployerProfile();

  const [companyName, setCompanyName] = useState("");
  const [companyDescription, setCompanyDescription] = useState("");
  const [website, setWebsite] = useState("");
  const [location, setLocation] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [logoPreviewError, setLogoPreviewError] = useState(false);

  // Pre-fill from existing profile
  useEffect(() => {
    if (profile) {
      setCompanyName(profile.companyName || "");
      setCompanyDescription(profile.companyDescription || "");
      setWebsite(profile.website || "");
      setLocation(profile.location || "");
      setCompanyLogo(profile.companyLogo || "");
    }
  }, [profile]);

  function validate() {
    const e: Record<string, string> = {};
    if (!companyName.trim()) e.companyName = "Company name is required";
    if (website && !/^https?:\/\//.test(website))
      e.website = "Website must start with http:// or https://";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      await upsert.mutateAsync({
        companyName: companyName.trim() || undefined,
        companyDescription: companyDescription.trim() || undefined,
        website: website.trim() || undefined,
        location: location.trim() || undefined,
        companyLogo: companyLogo.trim() || undefined,
      });
      toast.success("Company profile saved!");
    } catch {
      toast.error("Failed to save profile.");
    }
  }

  const logoSrc = companyLogo?.startsWith("http")
    ? companyLogo
    : companyName
      ? `https://logo.clearbit.com/${companyName.toLowerCase().replace(/\s+/g, "")}.com`
      : null;

  return (
    <AppLayout sidebar>
      <div className="max-w-5xl mx-auto" data-ocid="company-profile.page">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Company Profile
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Update your company information visible to job seekers
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form */}
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="lg:col-span-3 glass rounded-2xl p-8 space-y-5"
              data-ocid="company-profile.form"
            >
              {/* Company Name */}
              <div>
                <label
                  htmlFor="cp-company-name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Company Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="cp-company-name"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Acme Corp"
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="company-profile.company_name_input"
                />
                {errors.companyName && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="company-profile.company_name_field_error"
                  >
                    <AlertCircle size={12} /> {errors.companyName}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="cp-desc"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Company Description
                </label>
                <textarea
                  id="cp-desc"
                  value={companyDescription}
                  onChange={(e) => setCompanyDescription(e.target.value)}
                  rows={4}
                  placeholder="Tell candidates about your company culture, mission, and values..."
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
                  data-ocid="company-profile.description_textarea"
                />
              </div>

              {/* Website */}
              <div>
                <label
                  htmlFor="cp-website"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Website
                </label>
                <div className="relative">
                  <Globe
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={15}
                  />
                  <input
                    id="cp-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full bg-muted/40 border border-input rounded-lg pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="company-profile.website_input"
                  />
                </div>
                {errors.website && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="company-profile.website_field_error"
                  >
                    <AlertCircle size={12} /> {errors.website}
                  </p>
                )}
              </div>

              {/* Location */}
              <div>
                <label
                  htmlFor="cp-location"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Location
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={15}
                  />
                  <input
                    id="cp-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full bg-muted/40 border border-input rounded-lg pl-9 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="company-profile.location_input"
                  />
                </div>
              </div>

              {/* Company Logo URL */}
              <div>
                <label
                  htmlFor="cp-logo"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Company Logo URL
                </label>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0">
                    {logoSrc && !logoPreviewError ? (
                      <img
                        src={logoSrc}
                        alt="logo preview"
                        className="w-8 h-8 object-contain"
                        onError={() => setLogoPreviewError(true)}
                      />
                    ) : (
                      <Building2 size={18} className="text-muted-foreground" />
                    )}
                  </div>
                  <input
                    id="cp-logo"
                    type="url"
                    value={companyLogo}
                    onChange={(e) => {
                      setCompanyLogo(e.target.value);
                      setLogoPreviewError(false);
                    }}
                    placeholder="https://logo.clearbit.com/yourcompany.com"
                    className="flex-1 bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="company-profile.logo_url_input"
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1.5">
                  Tip: Use{" "}
                  <span className="text-primary font-mono">
                    https://logo.clearbit.com/yourcompany.com
                  </span>
                </p>
              </div>

              {/* Submit */}
              <div className="pt-2 border-t border-border/30">
                <button
                  type="submit"
                  disabled={upsert.isPending}
                  className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium transition-smooth shadow-elevated disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
                  data-ocid="company-profile.save_button"
                >
                  {upsert.isPending ? (
                    <>
                      <LoadingSpinner size="sm" /> Saving...
                    </>
                  ) : (
                    <>
                      <Save size={15} />
                      Save Profile
                    </>
                  )}
                </button>
              </div>
            </motion.form>

            {/* Preview Card */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-2 space-y-4"
            >
              <p className="text-muted-foreground text-sm font-medium">
                Preview
              </p>

              <div className="glass-hover rounded-2xl overflow-hidden group">
                {/* Hero gradient */}
                <div
                  className="h-28 relative"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.45 0.2 265 / 0.6) 0%, oklch(0.65 0.25 300 / 0.4) 100%)",
                  }}
                >
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 30% 70%, oklch(0.65 0.25 300) 0%, transparent 50%)",
                    }}
                  />
                </div>

                <div className="px-6 pb-6">
                  {/* Logo overlapping hero */}
                  <div className="relative -mt-8 mb-4">
                    <div className="w-16 h-16 rounded-xl bg-card border-2 border-border/40 flex items-center justify-center overflow-hidden shadow-elevated">
                      {logoSrc && !logoPreviewError ? (
                        <img
                          src={logoSrc}
                          alt={companyName || "Company"}
                          className="w-12 h-12 object-contain"
                          onError={() => setLogoPreviewError(true)}
                        />
                      ) : (
                        <Building2
                          size={28}
                          className="text-muted-foreground"
                        />
                      )}
                    </div>
                  </div>

                  <h2 className="font-display text-lg font-bold text-foreground">
                    {companyName || "Your Company Name"}
                  </h2>

                  {location && (
                    <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
                      <MapPin size={13} />
                      {location}
                    </div>
                  )}

                  {companyDescription ? (
                    <p className="text-muted-foreground text-sm mt-3 line-clamp-3">
                      {companyDescription}
                    </p>
                  ) : (
                    <p className="text-muted-foreground/40 text-sm mt-3 italic">
                      Your company description will appear here...
                    </p>
                  )}

                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-primary text-sm mt-3 hover:underline"
                    >
                      <ExternalLink size={13} />
                      {website.replace(/^https?:\/\//, "")}
                    </a>
                  )}

                  <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between">
                    <span className="text-muted-foreground text-xs">
                      Active Jobs
                    </span>
                    <span className="font-medium text-foreground text-sm">
                      –
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground/60 text-xs text-center">
                This is how your company card appears to job seekers
              </p>
            </motion.div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
