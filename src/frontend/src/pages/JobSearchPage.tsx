import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  Grid3x3,
  LayoutList,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { AppLayout } from "../components/AppLayout";
import { JobCard } from "../components/JobCard";
import { useAuth } from "../hooks/useAuth";
import {
  useCategories,
  useMySavedJobs,
  useSaveJob,
  useSearchJobs,
  useUnsaveJob,
} from "../hooks/useQueries";
import type { JobPublic } from "../types";
import { JobType } from "../types";

const PAGE_SIZE = 20;

const JOB_TYPE_OPTIONS: { label: string; value: JobType }[] = [
  { label: "Full Time", value: JobType.FullTime },
  { label: "Part Time", value: JobType.PartTime },
  { label: "Remote", value: JobType.Remote },
];

function JobCardSkeleton({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      className="glass rounded-xl p-5 space-y-3"
    >
      <div className="flex items-start gap-3">
        <Skeleton className="w-12 h-12 rounded-lg flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-3 w-1/3" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
      </div>
    </motion.div>
  );
}

export default function JobSearchPage() {
  const search = useSearch({ from: "/jobs" });
  const navigate = useNavigate({ from: "/jobs" });
  const { isAuthenticated } = useAuth();

  const [searchInput, setSearchInput] = useState(search.q ?? "");
  const [locationInput, setLocationInput] = useState(search.location ?? "");
  const [selectedTypes, setSelectedTypes] = useState<JobType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const { data: categories = [] } = useCategories();
  const { data: savedJobsRaw = [] } = useMySavedJobs();
  const saveJob = useSaveJob();
  const unsaveJob = useUnsaveJob();

  const savedJobIds = useMemo(
    () => new Set(savedJobsRaw.map((s) => s.jobId.toString())),
    [savedJobsRaw],
  );

  const filter = useMemo(
    () => ({
      searchText: search.q || undefined,
      location: search.location || undefined,
      category: selectedCategory || undefined,
      jobType: selectedTypes.length === 1 ? selectedTypes[0] : undefined,
    }),
    [search.q, search.location, selectedCategory, selectedTypes],
  );

  const { data: jobs = [], isLoading } = useSearchJobs(filter);

  const totalPages = Math.max(1, Math.ceil(jobs.length / PAGE_SIZE));
  const paginatedJobs: JobPublic[] = jobs.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  // Reset page to 1 whenever the search filter key changes
  const filterKey = `${search.q}|${search.location}|${selectedCategory}|${selectedTypes.join(",")}`;
  const prevFilterKey = useRef(filterKey);
  if (prevFilterKey.current !== filterKey) {
    prevFilterKey.current = filterKey;
    setPage(1);
  }

  const handleSearch = useCallback(() => {
    navigate({
      search: { q: searchInput, location: locationInput, saved: false },
    });
  }, [navigate, searchInput, locationInput]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleSearch();
    },
    [handleSearch],
  );

  const toggleJobType = (type: JobType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const handleSaveToggle = (jobId: bigint) => {
    if (!isAuthenticated) return;
    if (savedJobIds.has(jobId.toString())) {
      unsaveJob.mutate(jobId);
    } else {
      saveJob.mutate(jobId);
    }
  };

  const clearFilters = () => {
    setSelectedTypes([]);
    setSelectedCategory("");
    setLocationInput("");
    setSearchInput("");
    navigate({ search: { q: "", location: "", saved: false } });
  };

  const hasActiveFilters =
    selectedTypes.length > 0 || selectedCategory || search.q || search.location;

  const FilterPanel = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-semibold text-foreground text-sm">
          Filters
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
            data-ocid="jobs.clear_filters_button"
          >
            <X size={12} /> Clear all
          </button>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label
          htmlFor="category-select"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
        >
          Category
        </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full bg-card border border-border/40 rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
          data-ocid="jobs.category_select"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id.toString()} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Job Type */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Job Type
        </p>
        <div className="space-y-2">
          {JOB_TYPE_OPTIONS.map(({ label, value }) => (
            <label
              key={value}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(value)}
                onChange={() => toggleJobType(value)}
                className="w-4 h-4 rounded border-border accent-primary"
                data-ocid={`jobs.type_checkbox_${value.toLowerCase()}`}
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="space-y-2">
        <label
          htmlFor="sidebar-location"
          className="text-xs font-medium text-muted-foreground uppercase tracking-wider"
        >
          Location
        </label>
        <div className="relative">
          <MapPin
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="sidebar-location"
            type="text"
            placeholder="City or remote"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full bg-card border border-border/40 rounded-lg pl-8 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary/50"
            data-ocid="jobs.location_input"
          />
        </div>
      </div>

      <Button
        onClick={handleSearch}
        className="w-full"
        size="sm"
        data-ocid="jobs.apply_filters_button"
      >
        Apply Filters
      </Button>
    </div>
  );

  return (
    <AppLayout sidebar={false}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero search bar */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl p-4 shadow-elevated"
          >
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  placeholder="Job title, company, or keywords…"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-11 h-12 bg-background/50 border-border/30 text-base focus:ring-primary/40"
                  data-ocid="jobs.search_input"
                />
              </div>
              <div className="relative sm:w-56">
                <MapPin
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  placeholder="Location…"
                  value={locationInput}
                  onChange={(e) => setLocationInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-11 h-12 bg-background/50 border-border/30"
                  data-ocid="jobs.location_search_input"
                />
              </div>
              <Button
                onClick={handleSearch}
                size="lg"
                className="h-12 px-8 font-semibold shrink-0"
                data-ocid="jobs.search_button"
              >
                Search Jobs
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="glass rounded-xl p-5 sticky top-6">
              <FilterPanel />
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <p className="text-sm text-muted-foreground">
                  {isLoading ? (
                    <Skeleton className="h-4 w-28 inline-block" />
                  ) : (
                    <>
                      <span className="font-semibold text-foreground">
                        {jobs.length}
                      </span>{" "}
                      jobs found
                    </>
                  )}
                </p>
                {/* Active filter chips */}
                {selectedTypes.map((t) => (
                  <Badge
                    key={t}
                    variant="outline"
                    className="text-xs border-primary/40 text-primary cursor-pointer"
                    onClick={() => toggleJobType(t)}
                    data-ocid={`jobs.active_filter_${t.toLowerCase()}`}
                  >
                    {t} <X size={10} className="ml-1" />
                  </Badge>
                ))}
                {selectedCategory && (
                  <Badge
                    variant="outline"
                    className="text-xs border-primary/40 text-primary cursor-pointer"
                    onClick={() => setSelectedCategory("")}
                    data-ocid="jobs.active_filter_category"
                  >
                    {selectedCategory} <X size={10} className="ml-1" />
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-2">
                {/* Mobile filter toggle */}
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  data-ocid="jobs.mobile_filter_button"
                >
                  <SlidersHorizontal size={14} className="mr-1.5" />
                  Filters
                </Button>
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === "grid" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="Grid view"
                  data-ocid="jobs.grid_view_toggle"
                >
                  <Grid3x3 size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`p-1.5 rounded-lg transition-colors ${viewMode === "list" ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="List view"
                  data-ocid="jobs.list_view_toggle"
                >
                  <LayoutList size={16} />
                </button>
              </div>
            </div>

            {/* Mobile filter drawer */}
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mb-4 glass rounded-xl p-5"
              >
                <FilterPanel />
              </motion.div>
            )}

            {/* Job grid / list */}
            {isLoading ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                    : "space-y-4"
                }
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <JobCardSkeleton key={`skeleton-item-${i + 1}`} index={i} />
                ))}
              </div>
            ) : paginatedJobs.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass rounded-2xl p-12 text-center"
                data-ocid="jobs.empty_state"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Search size={28} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground text-lg mb-2">
                  No jobs found
                </h3>
                <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
                  Try broadening your search or adjusting your filters to
                  discover more opportunities.
                </p>
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  data-ocid="jobs.reset_search_button"
                >
                  Reset search
                </Button>
              </motion.div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 gap-4"
                    : "space-y-4"
                }
              >
                {paginatedJobs.map((job, i) => (
                  <Link
                    key={job.id.toString()}
                    to="/jobs/$id"
                    params={{ id: job.id.toString() }}
                  >
                    <JobCard
                      job={job}
                      index={i}
                      isSaved={savedJobIds.has(job.id.toString())}
                      onSave={isAuthenticated ? handleSaveToggle : undefined}
                    />
                  </Link>
                ))}
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  data-ocid="jobs.pagination_prev"
                >
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }).map(
                    (_, i) => {
                      const pageNum =
                        totalPages <= 5
                          ? i + 1
                          : page <= 3
                            ? i + 1
                            : page >= totalPages - 2
                              ? totalPages - 4 + i
                              : page - 2 + i;
                      return (
                        <button
                          type="button"
                          key={pageNum}
                          onClick={() => setPage(pageNum)}
                          className={`w-8 h-8 rounded-lg text-sm transition-colors ${page === pageNum ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground hover:bg-muted"}`}
                          data-ocid={`jobs.page_button_${pageNum}`}
                        >
                          {pageNum}
                        </button>
                      );
                    },
                  )}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  data-ocid="jobs.pagination_next"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
