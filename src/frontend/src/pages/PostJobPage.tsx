import { useNavigate } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, Briefcase } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useCategories, useCreateJob } from "../hooks/useQueries";
import { JobType } from "../types";

const JOB_TYPES: { value: JobType; label: string }[] = [
  { value: JobType.FullTime, label: "Full Time" },
  { value: JobType.PartTime, label: "Part Time" },
  { value: JobType.Remote, label: "Remote" },
];

const POPULAR_COMPANIES = [
  { name: "Google", logo: "https://logo.clearbit.com/google.com" },
  { name: "Meta", logo: "https://logo.clearbit.com/meta.com" },
  { name: "Microsoft", logo: "https://logo.clearbit.com/microsoft.com" },
  { name: "Amazon", logo: "https://logo.clearbit.com/amazon.com" },
  { name: "Apple", logo: "https://logo.clearbit.com/apple.com" },
  { name: "Netflix", logo: "https://logo.clearbit.com/netflix.com" },
  { name: "Stripe", logo: "https://logo.clearbit.com/stripe.com" },
  { name: "Airbnb", logo: "https://logo.clearbit.com/airbnb.com" },
];

export default function PostJobPage() {
  const navigate = useNavigate();
  const createJob = useCreateJob();
  const { data: categories = [], isLoading: loadingCategories } =
    useCategories();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [category, setCategory] = useState("");
  const [jobType, setJobType] = useState<JobType>(JobType.FullTime);
  const [company, setCompany] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = "Job title is required";
    if (!description.trim()) e.description = "Description is required";
    if (!company.trim()) e.company = "Company name is required";
    if (!location.trim()) e.location = "Location is required";
    if (!category) e.category = "Please select a category";
    if (salaryMin && salaryMax && Number(salaryMin) > Number(salaryMax))
      e.salaryMax = "Max salary must be ≥ min salary";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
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
        salaryMin: BigInt(salaryMin ? Math.round(Number(salaryMin) * 1000) : 0),
        salaryMax: BigInt(salaryMax ? Math.round(Number(salaryMax) * 1000) : 0),
      });
      toast.success("Job posted successfully!");
      navigate({ to: "/my-listings" });
    } catch {
      toast.error("Failed to post job. Please try again.");
    }
  }

  function selectCompany(name: string, logo: string) {
    setCompany(name);
    setCompanyLogo(logo);
  }

  return (
    <AppLayout sidebar>
      <div className="max-w-3xl mx-auto" data-ocid="post-job.page">
        {/* Back nav */}
        <button
          type="button"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth"
          onClick={() => navigate({ to: "/employer-dashboard" })}
          data-ocid="post-job.back_button"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary/10 border-b border-border/30 px-8 py-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/20">
              <Briefcase className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                Post a New Job
              </h1>
              <p className="text-muted-foreground text-sm">
                Fill in the details to attract great candidates
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Quick company select */}
            <div>
              <p className="text-sm text-muted-foreground mb-3 font-medium">
                Quick select company
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_COMPANIES.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-smooth ${
                      company === c.name
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border/40 bg-card/50 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    }`}
                    onClick={() => selectCompany(c.name, c.logo)}
                    data-ocid={`post-job.company_quick.${c.name.toLowerCase()}`}
                  >
                    <img
                      src={c.logo}
                      alt={c.name}
                      className="w-4 h-4 object-contain"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Row: Title + Job Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pj-title"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Job Title <span className="text-destructive">*</span>
                </label>
                <input
                  id="pj-title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-smooth"
                  data-ocid="post-job.title_input"
                />
                {errors.title && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="post-job.title_field_error"
                  >
                    <AlertCircle size={12} /> {errors.title}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="pj-job-type"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Job Type
                </label>
                <select
                  id="pj-job-type"
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value as JobType)}
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="post-job.job_type_select"
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row: Company + Logo URL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pj-company"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Company Name <span className="text-destructive">*</span>
                </label>
                <input
                  id="pj-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Google"
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="post-job.company_input"
                />
                {errors.company && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="post-job.company_field_error"
                  >
                    <AlertCircle size={12} /> {errors.company}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="pj-logo"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Company Logo URL
                </label>
                <div className="flex items-center gap-2">
                  {companyLogo && (
                    <img
                      src={companyLogo}
                      alt="preview"
                      className="w-8 h-8 rounded object-contain border border-border/40 flex-shrink-0"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />
                  )}
                  <input
                    id="pj-logo"
                    type="url"
                    value={companyLogo}
                    onChange={(e) => setCompanyLogo(e.target.value)}
                    placeholder="https://logo.clearbit.com/..."
                    className="flex-1 bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="post-job.company_logo_input"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="pj-desc"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Job Description <span className="text-destructive">*</span>
              </label>
              <textarea
                id="pj-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                placeholder="Describe the role, responsibilities, and requirements..."
                className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth resize-none"
                data-ocid="post-job.description_textarea"
              />
              {errors.description && (
                <p
                  className="flex items-center gap-1 text-destructive text-xs mt-1"
                  data-ocid="post-job.description_field_error"
                >
                  <AlertCircle size={12} /> {errors.description}
                </p>
              )}
            </div>

            {/* Row: Location + Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pj-location"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Location <span className="text-destructive">*</span>
                </label>
                <input
                  id="pj-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. San Francisco, CA or Remote"
                  className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="post-job.location_input"
                />
                {errors.location && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="post-job.location_field_error"
                  >
                    <AlertCircle size={12} /> {errors.location}
                  </p>
                )}
              </div>
              <div>
                <label
                  htmlFor="pj-category"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Category <span className="text-destructive">*</span>
                </label>
                {loadingCategories ? (
                  <div className="flex items-center gap-2 py-2.5 text-muted-foreground text-sm">
                    <LoadingSpinner size="sm" /> Loading categories...
                  </div>
                ) : (
                  <select
                    id="pj-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-muted/40 border border-input rounded-lg px-3 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="post-job.category_select"
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={String(cat.id)} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                )}
                {errors.category && (
                  <p
                    className="flex items-center gap-1 text-destructive text-xs mt-1"
                    data-ocid="post-job.category_field_error"
                  >
                    <AlertCircle size={12} /> {errors.category}
                  </p>
                )}
              </div>
            </div>

            {/* Salary Range */}
            <div>
              <p className="block text-sm font-medium text-foreground mb-1.5">
                Annual Salary Range (USD)
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                    $
                  </span>
                  <input
                    id="pj-salary-min"
                    type="number"
                    value={salaryMin}
                    onChange={(e) => setSalaryMin(e.target.value)}
                    placeholder="60,000"
                    min={0}
                    aria-label="Minimum salary"
                    className="w-full bg-muted/40 border border-input rounded-lg pl-6 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="post-job.salary_min_input"
                  />
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                    $
                  </span>
                  <input
                    id="pj-salary-max"
                    type="number"
                    value={salaryMax}
                    onChange={(e) => setSalaryMax(e.target.value)}
                    placeholder="120,000"
                    min={0}
                    aria-label="Maximum salary"
                    className="w-full bg-muted/40 border border-input rounded-lg pl-6 pr-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                    data-ocid="post-job.salary_max_input"
                  />
                </div>
              </div>
              {errors.salaryMax && (
                <p
                  className="flex items-center gap-1 text-destructive text-xs mt-1"
                  data-ocid="post-job.salary_field_error"
                >
                  <AlertCircle size={12} /> {errors.salaryMax}
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-border/30">
              <button
                type="button"
                className="px-5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground border border-border/40 hover:border-border transition-smooth"
                onClick={() => navigate({ to: "/employer-dashboard" })}
                data-ocid="post-job.cancel_button"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createJob.isPending}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-lg text-sm font-medium transition-smooth shadow-elevated disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
                data-ocid="post-job.submit_button"
              >
                {createJob.isPending ? (
                  <>
                    <LoadingSpinner size="sm" /> Posting...
                  </>
                ) : (
                  "Post Job"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AppLayout>
  );
}
