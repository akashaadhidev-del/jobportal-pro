import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  MapPin,
  Search,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { AppLayout } from "../components/AppLayout";
import { Button } from "../components/Button";
import { JobCard } from "../components/JobCard";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useActiveJobs } from "../hooks/useQueries";
import type { JobPublic } from "../types";

const FEATURED_COMPANIES = [
  { name: "Google", domain: "google" },
  { name: "Meta", domain: "meta" },
  { name: "Microsoft", domain: "microsoft" },
  { name: "Amazon", domain: "amazon" },
  { name: "Apple", domain: "apple" },
  { name: "Netflix", domain: "netflix" },
  { name: "Spotify", domain: "spotify" },
  { name: "Stripe", domain: "stripe" },
];

const MOCK_JOBS: JobPublic[] = [
  {
    id: 1n,
    title: "Senior Frontend Engineer",
    company: "Google",
    companyLogo: "https://logo.clearbit.com/google.com",
    location: "San Francisco, CA",
    jobType: "FullTime" as never,
    salaryMin: 160000n,
    salaryMax: 220000n,
    category: "Engineering",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 2n,
    title: "Product Designer",
    company: "Meta",
    companyLogo: "https://logo.clearbit.com/meta.com",
    location: "Menlo Park, CA",
    jobType: "FullTime" as never,
    salaryMin: 140000n,
    salaryMax: 195000n,
    category: "Design",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 3n,
    title: "Staff Software Engineer",
    company: "Microsoft",
    companyLogo: "https://logo.clearbit.com/microsoft.com",
    location: "Seattle, WA",
    jobType: "FullTime" as never,
    salaryMin: 180000n,
    salaryMax: 250000n,
    category: "Engineering",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 4n,
    title: "Senior Data Scientist",
    company: "Amazon",
    companyLogo: "https://logo.clearbit.com/amazon.com",
    location: "Remote",
    jobType: "Remote" as never,
    salaryMin: 155000n,
    salaryMax: 210000n,
    category: "Data Science",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 5n,
    title: "iOS Software Engineer",
    company: "Apple",
    companyLogo: "https://logo.clearbit.com/apple.com",
    location: "Cupertino, CA",
    jobType: "FullTime" as never,
    salaryMin: 170000n,
    salaryMax: 240000n,
    category: "Engineering",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 6n,
    title: "Backend Engineer",
    company: "Stripe",
    companyLogo: "https://logo.clearbit.com/stripe.com",
    location: "San Francisco, CA",
    jobType: "FullTime" as never,
    salaryMin: 165000n,
    salaryMax: 230000n,
    category: "Engineering",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 7n,
    title: "Machine Learning Engineer",
    company: "Netflix",
    companyLogo: "https://logo.clearbit.com/netflix.com",
    location: "Los Gatos, CA",
    jobType: "FullTime" as never,
    salaryMin: 190000n,
    salaryMax: 270000n,
    category: "Engineering",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
  {
    id: 8n,
    title: "DevOps Engineer",
    company: "Spotify",
    companyLogo: "https://logo.clearbit.com/spotify.com",
    location: "Remote",
    jobType: "Remote" as never,
    salaryMin: 130000n,
    salaryMax: 180000n,
    category: "DevOps",
    description: "",
    status: "Active" as never,
    postedAt: BigInt(Date.now()) * 1000000n,
    employerId: "" as never,
  },
];

const STATS = [
  { icon: Briefcase, label: "Open Positions", value: "12,400+" },
  { icon: Building2, label: "Top Companies", value: "2,800+" },
  { icon: Users, label: "Active Candidates", value: "340,000+" },
  { icon: TrendingUp, label: "Jobs Filled / Month", value: "4,200+" },
];

const PERKS = [
  "Personalized job recommendations",
  "One-click application tracking",
  "Direct messages with recruiters",
  "Salary insights & benchmarks",
];

export default function LandingPage() {
  const [searchText, setSearchText] = useState("");
  const [locationText, setLocationText] = useState("");
  const { data: liveJobs, isLoading } = useActiveJobs();
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const displayJobs =
    liveJobs && liveJobs.length > 0 ? liveJobs.slice(0, 8) : MOCK_JOBS;

  const handleSearch = () => {
    navigate({
      to: "/jobs",
      search: { q: searchText, location: locationText, saved: false },
    });
  };

  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[88vh] flex items-center">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-bg.dim_1600x900.jpg"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center w-full">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border-primary/30 border text-primary text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
            Over 12,000 new jobs added this month
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-4"
          >
            Find your{" "}
            <span className="bg-gradient-to-r from-primary to-[oklch(0.6_0.18_150)] bg-clip-text text-transparent">
              dream job.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-lg sm:text-xl max-w-xl mx-auto mb-10"
          >
            Discover thousands of job opportunities from top companies
            worldwide. Your next career move starts here.
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 glass rounded-2xl p-2">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search
                  size={18}
                  className="text-muted-foreground flex-shrink-0"
                />
                <input
                  type="text"
                  placeholder="e.g., Senior Product Designer"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0"
                  data-ocid="hero.search_input"
                />
              </div>
              <div className="hidden sm:flex w-px bg-border/40 self-stretch" />
              <div className="flex-1 flex items-center gap-2 px-3">
                <MapPin
                  size={18}
                  className="text-muted-foreground flex-shrink-0"
                />
                <input
                  type="text"
                  placeholder="e.g., San Francisco, CA"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm outline-none min-w-0"
                  data-ocid="hero.location_input"
                />
              </div>
              <Button
                variant="hero"
                onClick={handleSearch}
                data-ocid="hero.search_button"
              >
                Search Jobs
              </Button>
            </div>
          </motion.div>

          {/* Quick tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-2 mt-6"
          >
            <span className="text-muted-foreground text-sm">Popular:</span>
            {["Engineering", "Design", "Product", "Data Science", "Remote"].map(
              (tag) => (
                <Link
                  key={tag}
                  to="/jobs"
                  search={{ q: tag, location: "", saved: false }}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-muted/40 border border-border/30 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-smooth"
                >
                  {tag}
                </Link>
              ),
            )}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/30 border-y border-border/30 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.07 }}
                  className="text-center"
                >
                  <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary mb-3">
                    <Icon size={22} />
                  </div>
                  <p className="font-display text-3xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground text-sm mt-1">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-2">
                Featured Jobs
              </h2>
              <p className="text-muted-foreground">
                Hand-picked opportunities from top employers
              </p>
            </div>
            <Link
              to="/jobs"
              search={{ q: "", location: "", saved: false }}
              className="flex items-center gap-1.5 text-primary text-sm font-medium hover:underline"
              data-ocid="landing.view_all_jobs.link"
            >
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner message="Loading jobs..." />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {displayJobs.map((job, i) => (
                <JobCard
                  key={job.id.toString()}
                  job={job}
                  index={i}
                  onClick={() =>
                    navigate({
                      to: "/jobs/$id",
                      params: { id: job.id.toString() },
                    })
                  }
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Company logos */}
      <section className="py-14 bg-muted/20 border-y border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-muted-foreground text-sm font-medium mb-8 uppercase tracking-wider">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {FEATURED_COMPANIES.map((company, i) => (
              <motion.div
                key={company.name}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
                className="flex items-center justify-center"
                title={company.name}
              >
                <img
                  src={`https://logo.clearbit.com/${company.domain}.com`}
                  alt={`${company.name} logo`}
                  className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-smooth grayscale hover:grayscale-0"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      "none";
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Workforce */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                Your career, reimagined.
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Workforce connects ambitious professionals with world-class
                companies. Streamline your job search with intelligent matching
                and real-time insights.
              </p>
              <ul className="space-y-3 mb-8">
                {PERKS.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <CheckCircle2
                      size={18}
                      className="text-[oklch(0.75_0.18_150)] flex-shrink-0"
                    />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              {!isAuthenticated ? (
                <Button
                  variant="hero"
                  onClick={login}
                  data-ocid="landing.cta_signup.button"
                >
                  Start your search — it&apos;s free
                  <ArrowRight size={16} />
                </Button>
              ) : (
                <Link to="/jobs" search={{ q: "", location: "", saved: false }}>
                  <Button variant="hero" data-ocid="landing.cta_browse.button">
                    Browse all jobs
                    <ArrowRight size={16} />
                  </Button>
                </Link>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-6 space-y-3">
                {MOCK_JOBS.slice(0, 4).map((job, i) => (
                  <motion.div
                    key={job.id.toString()}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/20 hover:border-primary/30 transition-smooth cursor-pointer"
                  >
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-9 h-9 rounded-md object-contain bg-card p-1"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=36&bold=true`;
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">
                        {job.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {job.company} · {job.location}
                      </p>
                    </div>
                    <span className="text-xs text-[oklch(0.75_0.18_150)] font-medium whitespace-nowrap">
                      ${Number(job.salaryMin) / 1000}k+
                    </span>
                  </motion.div>
                ))}
              </div>
              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass rounded-xl px-4 py-2 border-primary/30 border animate-float">
                <p className="text-xs font-medium text-primary">
                  🔥 247 applied today
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      {!isAuthenticated && (
        <section className="py-16 bg-muted/30 border-t border-border/20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl font-bold text-foreground mb-3">
                Ready to land your next role?
              </h2>
              <p className="text-muted-foreground mb-8">
                Join 340,000+ professionals finding their dream careers through
                Workforce.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button
                  variant="hero"
                  onClick={login}
                  data-ocid="landing.cta_bottom.button"
                >
                  Sign up — it&apos;s free
                </Button>
                <Link to="/jobs" search={{ q: "", location: "", saved: false }}>
                  <Button
                    variant="outline"
                    data-ocid="landing.browse_jobs.button"
                  >
                    Browse jobs
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </AppLayout>
  );
}
