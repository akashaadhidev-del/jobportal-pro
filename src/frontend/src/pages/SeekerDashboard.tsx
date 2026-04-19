import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Clock,
  Eye,
  FileText,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { JobCard } from "../components/JobCard";
import { StatCard } from "../components/StatCard";
import { useAuth } from "../hooks/useAuth";
import {
  useActiveJobs,
  useApplyForJob,
  useMyApplications,
  useMySavedJobs,
  useSaveJob,
  useSeekerProfile,
} from "../hooks/useQueries";
import { ApplicationStatus } from "../types";

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: "bg-primary/20 text-primary border-primary/30",
  [ApplicationStatus.Reviewed]:
    "bg-[oklch(0.65_0.25_300/0.2)] text-[oklch(0.75_0.25_300)] border-[oklch(0.65_0.25_300/0.3)]",
  [ApplicationStatus.Interviewed]:
    "bg-[oklch(0.75_0.15_85/0.2)] text-[oklch(0.82_0.15_85)] border-[oklch(0.75_0.15_85/0.3)]",
  [ApplicationStatus.Offered]:
    "bg-[oklch(0.6_0.18_150/0.2)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
  [ApplicationStatus.Hired]:
    "bg-[oklch(0.6_0.18_150/0.3)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.4)]",
  [ApplicationStatus.Rejected]:
    "bg-destructive/20 text-destructive border-destructive/30",
};

const SKILLS_MOCK = [
  { name: "React", level: 85 },
  { name: "TypeScript", level: 75 },
  { name: "Node.js", level: 60 },
  { name: "UI/UX Design", level: 50 },
];

function SkeletonCard() {
  return (
    <div className="glass rounded-xl p-5 flex items-start gap-4">
      <Skeleton className="w-10 h-10 rounded-lg" />
      <div className="flex-1">
        <Skeleton className="h-4 w-32 mb-2" />
        <Skeleton className="h-7 w-16" />
      </div>
    </div>
  );
}

export default function SeekerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: applications = [], isLoading: appsLoading } =
    useMyApplications();
  const { data: savedJobs = [], isLoading: savedLoading } = useMySavedJobs();
  const { data: activeJobs = [], isLoading: jobsLoading } = useActiveJobs();
  const { data: seekerProfile } = useSeekerProfile(user?.id ?? null);
  const applyMutation = useApplyForJob();
  const saveMutation = useSaveJob();

  const savedJobIds = useMemo(
    () => new Set(savedJobs.map((s) => s.jobId.toString())),
    [savedJobs],
  );

  const interviews = useMemo(
    () =>
      applications.filter((a) => a.status === ApplicationStatus.Interviewed)
        .length,
    [applications],
  );

  const recentApps = useMemo(
    () =>
      [...applications]
        .sort((a, b) => Number(b.appliedAt) - Number(a.appliedAt))
        .slice(0, 3),
    [applications],
  );

  const recommendedJobs = useMemo(() => activeJobs.slice(0, 6), [activeJobs]);

  async function handleApply(jobId: bigint) {
    try {
      await applyMutation.mutateAsync(jobId);
      toast.success("Application submitted!");
    } catch {
      toast.error("Could not apply. Please try again.");
    }
  }

  async function handleSave(jobId: bigint) {
    try {
      await saveMutation.mutateAsync(jobId);
      toast.success("Job saved!");
    } catch {
      toast.error("Could not save job.");
    }
  }

  function getJobForApp(jobId: bigint) {
    return activeJobs.find((j) => j.id === jobId);
  }

  function formatDate(ts: bigint) {
    return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <AppLayout sidebar={true}>
      <div className="max-w-6xl mx-auto space-y-8" data-ocid="dashboard.page">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              {greeting()},{" "}
              <span className="text-primary">{user?.name ?? "there"}</span> 👋
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {seekerProfile?.location ? `📍 ${seekerProfile.location} · ` : ""}
              Here's your career overview for today
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false },
              })
            }
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:bg-primary/90"
            data-ocid="dashboard.browse_jobs_button"
          >
            <Zap size={15} />
            Browse Jobs
          </button>
        </motion.div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {appsLoading || savedLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            <>
              <StatCard
                label="Applications"
                value={applications.length}
                icon={<FileText size={18} />}
                index={0}
                trend="submitted"
                trendUp={true}
              />
              <StatCard
                label="Interviews"
                value={interviews}
                icon={<Calendar size={18} />}
                index={1}
                trend="scheduled"
                trendUp={interviews > 0}
              />
              <StatCard
                label="Saved Jobs"
                value={savedJobs.length}
                icon={<Bookmark size={18} />}
                index={2}
              />
              <StatCard
                label="Profile Views"
                value={42}
                icon={<Eye size={18} />}
                index={3}
                trend="this week"
                trendUp={true}
              />
            </>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Applications */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                <Clock size={18} className="text-primary" />
                Continue where you left off
              </h2>
              <button
                type="button"
                onClick={() => navigate({ to: "/applications" })}
                className="text-primary text-sm flex items-center gap-1 hover:underline"
                data-ocid="dashboard.view_all_applications_link"
              >
                View all <ArrowRight size={14} />
              </button>
            </div>

            {appsLoading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass rounded-xl p-4">
                    <Skeleton className="h-4 w-48 mb-2" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                ))}
              </div>
            ) : recentApps.length === 0 ? (
              <div
                className="glass rounded-xl p-8 text-center"
                data-ocid="dashboard.applications.empty_state"
              >
                <FileText
                  size={36}
                  className="text-muted-foreground mx-auto mb-3"
                />
                <h3 className="font-display font-semibold text-foreground mb-1">
                  No applications yet
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Start applying to jobs to track them here
                </p>
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/jobs",
                      search: { q: "", location: "", saved: false },
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:bg-primary/90"
                  data-ocid="dashboard.start_applying_button"
                >
                  Browse Jobs
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {recentApps.map((app, i) => {
                  const job = getJobForApp(app.jobId);
                  return (
                    <motion.div
                      key={app.id.toString()}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-hover rounded-xl p-4 flex items-center gap-4"
                      data-ocid={`dashboard.application.item.${i + 1}`}
                    >
                      {/* Company logo */}
                      <div className="w-10 h-10 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0">
                        {job && (
                          <img
                            src={`https://logo.clearbit.com/${job.company
                              .toLowerCase()
                              .replace(/\s+/g, "")
                              .replace(/[^a-z0-9]/g, "")}.com`}
                            alt={job?.company}
                            className="w-8 h-8 object-contain"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src =
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(job?.company ?? "?")}&background=6366F1&color=fff&size=40&bold=true`;
                            }}
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground text-sm truncate">
                          {job?.title ?? `Job #${app.jobId.toString()}`}
                        </h3>
                        <p className="text-muted-foreground text-xs truncate">
                          {job?.company ?? "Unknown"} ·{" "}
                          {formatDate(app.appliedAt)}
                        </p>
                      </div>

                      <Badge
                        variant="outline"
                        className={`text-xs px-2.5 py-0.5 border flex-shrink-0 ${STATUS_COLORS[app.status]}`}
                      >
                        {app.status}
                      </Badge>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Skills progress */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <TrendingUp size={18} className="text-primary" />
              Skills Match
            </h2>
            <div className="glass rounded-xl p-5 space-y-4">
              {(seekerProfile?.skills?.length
                ? seekerProfile.skills.map((s, i) => ({
                    name: s,
                    level: Math.max(30, 90 - i * 15),
                  }))
                : SKILLS_MOCK
              ).map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-foreground font-medium">
                      {skill.name}
                    </span>
                    <span className="text-muted-foreground">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{
                        duration: 0.8,
                        delay: 0.3 + i * 0.1,
                        ease: "easeOut",
                      }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </motion.div>
              ))}
              <button
                type="button"
                onClick={() => navigate({ to: "/profile" })}
                className="w-full text-xs text-primary hover:underline mt-2"
                data-ocid="dashboard.edit_skills_link"
              >
                Edit skills in profile →
              </button>
            </div>

            {/* Quick stats widget */}
            <div className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Star size={16} className="text-[oklch(0.75_0.15_85)]" />
                <p className="font-display font-semibold text-sm text-foreground">
                  Profile Strength
                </p>
              </div>
              <div className="relative h-2 bg-muted rounded-full overflow-hidden mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: seekerProfile ? "72%" : "35%" }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-[oklch(0.65_0.25_300)]"
                />
              </div>
              <p className="text-muted-foreground text-xs">
                {seekerProfile
                  ? "72% complete — add a resume to boost visibility"
                  : "35% complete — fill in your profile to attract employers"}
              </p>
            </div>
          </div>
        </div>

        {/* Recommended Jobs */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
              <Zap size={18} className="text-primary" />
              Recommended for You
            </h2>
            <button
              type="button"
              onClick={() =>
                navigate({
                  to: "/jobs",
                  search: { q: "", location: "", saved: false },
                })
              }
              className="text-primary text-sm flex items-center gap-1 hover:underline"
              data-ocid="dashboard.view_all_jobs_link"
            >
              See all <ArrowRight size={14} />
            </button>
          </div>

          {jobsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex gap-4 mb-4">
                    <Skeleton className="w-12 h-12 rounded-lg" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-32 mb-2" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-24 mb-3" />
                  <div className="flex gap-2">
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="h-5 w-16 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : recommendedJobs.length === 0 ? (
            <div
              className="glass rounded-xl p-10 text-center"
              data-ocid="dashboard.jobs.empty_state"
            >
              <Zap size={36} className="text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">
                No active jobs at the moment. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedJobs.map((job, i) => (
                <div key={job.id.toString()} className="relative">
                  <JobCard
                    job={job}
                    index={i}
                    isSaved={savedJobIds.has(job.id.toString())}
                    onSave={handleSave}
                    onClick={() =>
                      navigate({
                        to: "/jobs/$id",
                        params: { id: job.id.toString() },
                      })
                    }
                  />
                  {/* Quick Apply button */}
                  <div className="absolute bottom-5 right-5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApply(job.id);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary border border-primary/30 text-xs font-medium transition-smooth hover:bg-primary/30"
                      data-ocid={`dashboard.quick_apply.${i + 1}`}
                    >
                      Quick Apply
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
