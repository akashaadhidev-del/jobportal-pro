import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  DollarSign,
  ExternalLink,
  MapPin,
  Share2,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { JobCard } from "../components/JobCard";
import { useAuth } from "../hooks/useAuth";
import {
  useApplyForJob,
  useJob,
  useMySavedJobs,
  useSaveJob,
  useSearchJobs,
  useUnsaveJob,
} from "../hooks/useQueries";
import { JobType } from "../types";

const JOB_TYPE_LABELS: Record<JobType, string> = {
  [JobType.FullTime]: "Full Time",
  [JobType.PartTime]: "Part Time",
  [JobType.Remote]: "Remote",
};

const JOB_TYPE_COLORS: Record<JobType, string> = {
  [JobType.FullTime]: "bg-primary/20 text-primary border-primary/30",
  [JobType.PartTime]: "bg-accent/20 text-accent-foreground border-accent/30",
  [JobType.Remote]:
    "bg-[oklch(0.6_0.18_150/0.2)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
};

function formatSalary(min: bigint, max: bigint): string {
  const minK = Number(min) / 1000;
  const maxK = Number(max) / 1000;
  if (minK === 0 && maxK === 0) return "Competitive salary";
  return `$${minK}k – $${maxK}k / year`;
}

function getLogoUrl(company: string, logo: string): string {
  if (logo?.startsWith("http")) return logo;
  const slug = company
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-8">
        <div className="flex items-start gap-6 mb-6">
          <Skeleton className="w-20 h-20 rounded-xl flex-shrink-0" />
          <div className="space-y-3 flex-1">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <div className="flex gap-2">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {["s1", "s2", "s3", "s4"].map((k) => (
            <Skeleton key={k} className="h-16 rounded-lg" />
          ))}
        </div>
      </div>
      <div className="glass rounded-2xl p-8 space-y-3">
        {["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"].map((k, i) => (
          <Skeleton
            key={k}
            className={`h-4 ${i % 3 === 2 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function JobDetailPage() {
  const { id } = useParams({ from: "/jobs/$id" });
  const jobId = useMemo(() => {
    try {
      return BigInt(id);
    } catch {
      return null;
    }
  }, [id]);

  const { isAuthenticated } = useAuth();
  const { data: job, isLoading } = useJob(jobId);
  const { data: savedJobsRaw = [] } = useMySavedJobs();
  const saveJob = useSaveJob();
  const unsaveJob = useUnsaveJob();
  const applyMutation = useApplyForJob();

  const [applied, setApplied] = useState(false);

  const savedJobIds = useMemo(
    () => new Set(savedJobsRaw.map((s) => s.jobId.toString())),
    [savedJobsRaw],
  );

  const isSaved = job ? savedJobIds.has(job.id.toString()) : false;

  // Similar jobs from same category
  const { data: similarJobs = [] } = useSearchJobs(
    job ? { category: job.category } : {},
  );
  const filteredSimilar = similarJobs
    .filter((j) => j.id.toString() !== id)
    .slice(0, 3);

  const handleSave = () => {
    if (!isAuthenticated) {
      toast.error("Sign in to save jobs");
      return;
    }
    if (!job) return;
    if (isSaved) {
      unsaveJob.mutate(job.id, {
        onSuccess: () => toast.success("Removed from saved jobs"),
      });
    } else {
      saveJob.mutate(job.id, {
        onSuccess: () => toast.success("Job saved!"),
      });
    }
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      toast.error("Sign in to apply for this job");
      return;
    }
    if (!job) return;
    applyMutation.mutate(job.id, {
      onSuccess: () => {
        setApplied(true);
        toast.success("Application submitted successfully!");
      },
      onError: () => {
        toast.error("Failed to apply. You may have already applied.");
      },
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied to clipboard!");
  };

  if (isLoading) {
    return (
      <AppLayout sidebar={false}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <DetailSkeleton />
        </div>
      </AppLayout>
    );
  }

  if (!job) {
    return (
      <AppLayout sidebar={false}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <div
            className="glass rounded-2xl p-16 text-center"
            data-ocid="job_detail.error_state"
          >
            <Building2
              size={48}
              className="text-muted-foreground mx-auto mb-4"
            />
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">
              Job not found
            </h2>
            <p className="text-muted-foreground mb-6">
              This listing may have been removed or the link is incorrect.
            </p>
            <Button asChild>
              <Link to="/jobs" search={{ q: "", location: "", saved: false }}>
                Browse all jobs
              </Link>
            </Button>
          </div>
        </div>
      </AppLayout>
    );
  }

  const logoUrl = getLogoUrl(job.company, job.companyLogo);
  const typeColor =
    JOB_TYPE_COLORS[job.jobType] ?? JOB_TYPE_COLORS[JobType.FullTime];

  return (
    <AppLayout sidebar={false}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Back nav */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            to="/jobs"
            search={{ q: "", location: "", saved: false }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="job_detail.back_link"
          >
            <ArrowLeft size={16} />
            Back to Jobs
          </Link>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glass rounded-2xl overflow-hidden shadow-elevated"
          data-ocid="job_detail.card"
        >
          {/* Header gradient bar */}
          <div
            className="h-1.5 w-full"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.65 0.25 300), oklch(0.6 0.22 240))",
            }}
          />

          <div className="p-8">
            {/* Company header */}
            <div className="flex flex-col sm:flex-row items-start gap-5 mb-6">
              <div className="w-20 h-20 rounded-xl bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-subtle">
                <img
                  src={logoUrl}
                  alt={`${job.company} logo`}
                  className="w-16 h-16 object-contain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=64&bold=true`;
                  }}
                />
              </div>

              <div className="flex-1 min-w-0">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight mb-1">
                  {job.title}
                </h1>
                <p className="text-lg text-muted-foreground font-medium mb-3">
                  {job.company}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`text-xs px-3 py-1 border font-medium ${typeColor}`}
                  >
                    {JOB_TYPE_LABELS[job.jobType]}
                  </Badge>
                  {job.category && (
                    <Badge
                      variant="outline"
                      className="text-xs px-3 py-1 text-muted-foreground border-border/40"
                    >
                      {job.category}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {[
                {
                  icon: <MapPin size={16} className="text-primary" />,
                  label: "Location",
                  value: job.location || "Remote",
                },
                {
                  icon: (
                    <DollarSign
                      size={16}
                      className="text-[oklch(0.75_0.18_150)]"
                    />
                  ),
                  label: "Salary",
                  value: formatSalary(job.salaryMin, job.salaryMax),
                },
                {
                  icon: <Briefcase size={16} className="text-primary" />,
                  label: "Type",
                  value: JOB_TYPE_LABELS[job.jobType],
                },
                {
                  icon: (
                    <Calendar size={16} className="text-muted-foreground" />
                  ),
                  label: "Posted",
                  value: formatDate(job.postedAt),
                },
              ].map(({ icon, label, value }) => (
                <div
                  key={label}
                  className="bg-muted/40 rounded-xl p-3 border border-border/20"
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    {icon}
                    <span className="text-xs text-muted-foreground">
                      {label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-foreground truncate">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <Button
                size="lg"
                onClick={handleApply}
                disabled={applied || applyMutation.isPending}
                className="px-8 font-semibold"
                data-ocid="job_detail.apply_button"
              >
                {applied ? (
                  <>
                    <CheckCircle2 size={18} className="mr-2" />
                    Applied!
                  </>
                ) : applyMutation.isPending ? (
                  "Submitting…"
                ) : (
                  "Apply Now"
                )}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleSave}
                disabled={saveJob.isPending || unsaveJob.isPending}
                className="gap-2"
                data-ocid="job_detail.save_button"
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck size={18} className="text-primary" />
                    Saved
                  </>
                ) : (
                  <>
                    <Bookmark size={18} />
                    Save Job
                  </>
                )}
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={handleShare}
                className="gap-2 text-muted-foreground"
                data-ocid="job_detail.share_button"
              >
                <Share2 size={18} />
                Share
              </Button>
            </div>

            <Separator className="opacity-20 mb-8" />

            {/* Description */}
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground mb-4">
                Job Description
              </h2>
              <div
                className="text-muted-foreground leading-relaxed text-sm space-y-3 whitespace-pre-line"
                data-ocid="job_detail.description"
              >
                {job.description || (
                  <p className="italic text-muted-foreground/60">
                    No description provided.
                  </p>
                )}
              </div>
            </div>

            {/* About company */}
            <div className="mt-8 p-5 bg-muted/30 rounded-xl border border-border/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden">
                  <img
                    src={logoUrl}
                    alt={job.company}
                    className="w-8 h-8 object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=32&bold=true`;
                    }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {job.company}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {job.location}
                  </p>
                </div>
                <a
                  href={`https://${job.company.toLowerCase().replace(/\s+/g, "")}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-muted-foreground hover:text-primary transition-colors"
                  aria-label={`Visit ${job.company} website`}
                  data-ocid="job_detail.company_link"
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                Learn more about working at {job.company} and explore career
                opportunities.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Similar Jobs */}
        {filteredSimilar.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-display text-lg font-semibold text-foreground mb-4">
              Similar Jobs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {filteredSimilar.map((similarJob, i) => (
                <Link
                  key={similarJob.id.toString()}
                  to="/jobs/$id"
                  params={{ id: similarJob.id.toString() }}
                >
                  <JobCard
                    job={similarJob}
                    index={i}
                    isSaved={savedJobIds.has(similarJob.id.toString())}
                  />
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </AppLayout>
  );
}
