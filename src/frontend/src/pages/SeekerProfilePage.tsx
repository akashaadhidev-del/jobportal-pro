import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  ExternalLink,
  FileText,
  Link2,
  LogIn,
  MapPin,
  Plus,
  Save,
  Tag,
  User,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { useAuth } from "../hooks/useAuth";
import { useSeekerProfile, useUpsertSeekerProfile } from "../hooks/useQueries";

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
  "Product Management",
];

function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <div className="glass rounded-2xl p-8">
        <div className="flex items-center gap-5 mb-6">
          <Skeleton className="w-20 h-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["f1", "f2", "f3", "f4"].map((k) => (
            <div key={k} className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-10 w-full rounded-lg" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillTag({
  skill,
  onRemove,
}: {
  skill: string;
  onRemove: () => void;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/25 text-primary text-sm rounded-full"
    >
      {skill}
      <button
        type="button"
        onClick={onRemove}
        className="text-primary/60 hover:text-primary transition-colors"
        aria-label={`Remove ${skill}`}
      >
        <X size={12} />
      </button>
    </motion.span>
  );
}

export default function SeekerProfilePage() {
  const { user, isAuthenticated, isInitializing, login } = useAuth();
  const navigate = useNavigate();

  const { data: profile, isLoading: profileLoading } = useSeekerProfile(
    user?.id ?? null,
  );
  const upsertProfile = useUpsertSeekerProfile();

  // Form state
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isDirty, setIsDirty] = useState(false);
  const skillInputRef = useRef<HTMLInputElement>(null);

  // Load profile data when available
  useEffect(() => {
    if (profile) {
      setBio(profile.bio ?? "");
      setLocation(profile.location ?? "");
      setResumeUrl(profile.resumeUrl ?? "");
      setSkills(profile.skills ?? []);
    }
  }, [profile]);

  const handleChange =
    <T,>(setter: (v: T) => void) =>
    (v: T) => {
      setter(v);
      setIsDirty(true);
    };

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (!trimmed || skills.includes(trimmed)) return;
    handleChange(setSkills)([...skills, trimmed]);
    setSkillInput("");
    setShowSuggestions(false);
  };

  const removeSkill = (skill: string) => {
    handleChange(setSkills)(skills.filter((s) => s !== skill));
  };

  const handleSkillKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addSkill(skillInput);
    }
  };

  const filteredSuggestions = SUGGESTED_SKILLS.filter(
    (s) =>
      s.toLowerCase().includes(skillInput.toLowerCase()) && !skills.includes(s),
  ).slice(0, 6);

  const handleSave = async () => {
    if (!isAuthenticated) return;
    upsertProfile.mutate(
      { bio, location, resumeUrl, skills },
      {
        onSuccess: () => {
          toast.success("Profile saved successfully!");
          setIsDirty(false);
        },
        onError: () => {
          toast.error("Failed to save profile. Please try again.");
        },
      },
    );
  };

  // Redirect if auth is initialized and not authenticated
  if (!isInitializing && !isAuthenticated) {
    return (
      <AppLayout sidebar={false}>
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-12"
            data-ocid="profile.auth_required"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <User size={28} className="text-primary" />
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground mb-2">
              Sign in to view your profile
            </h2>
            <p className="text-muted-foreground text-sm mb-6">
              Create your professional profile and start applying to top
              companies.
            </p>
            <Button
              onClick={login}
              size="lg"
              className="gap-2"
              data-ocid="profile.login_button"
            >
              <LogIn size={18} />
              Sign In with Internet Identity
            </Button>
          </motion.div>
        </div>
      </AppLayout>
    );
  }

  if (isInitializing || profileLoading) {
    return (
      <AppLayout sidebar={false}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
          <ProfileSkeleton />
        </div>
      </AppLayout>
    );
  }

  const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name ?? "User")}&background=6366F1&color=fff&size=80&bold=true`;

  return (
    <AppLayout sidebar={false}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              My Profile
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Keep your profile updated to attract the best opportunities.
            </p>
          </div>
          {isDirty && (
            <Button
              onClick={handleSave}
              disabled={upsertProfile.isPending}
              className="gap-2 shrink-0"
              data-ocid="profile.save_button"
            >
              <Save size={16} />
              {upsertProfile.isPending ? "Saving…" : "Save changes"}
            </Button>
          )}
        </motion.div>

        {/* Identity card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass rounded-2xl p-6 shadow-elevated"
          data-ocid="profile.identity_card"
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={avatarUrl}
                alt={user?.name ?? "Profile"}
                className="w-20 h-20 rounded-full ring-2 ring-primary/30 object-cover"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[oklch(0.6_0.18_150)] rounded-full flex items-center justify-center">
                <Briefcase size={12} className="text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-display font-bold text-foreground text-xl truncate">
                {user?.name ?? "Your Name"}
              </h2>
              <p className="text-muted-foreground text-sm truncate">
                {user?.email ?? ""}
              </p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 bg-primary/10 border border-primary/25 text-primary text-xs rounded-full font-medium">
                  Job Seeker
                </span>
                {location && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={11} />
                    {location}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6"
          data-ocid="profile.bio_section"
        >
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <User size={16} className="text-primary" />
            About Me
          </h3>
          <div className="space-y-1.5">
            <Label
              htmlFor="bio"
              className="text-xs text-muted-foreground uppercase tracking-wider"
            >
              Bio
            </Label>
            <Textarea
              id="bio"
              placeholder="Describe your experience, skills, and career goals…"
              value={bio}
              onChange={(e) => handleChange(setBio)(e.target.value)}
              className="min-h-[120px] bg-background/50 border-border/30 resize-none focus:ring-primary/40"
              data-ocid="profile.bio_textarea"
            />
            <p className="text-xs text-muted-foreground text-right">
              {bio.length}/500
            </p>
          </div>
        </motion.div>

        {/* Location + Resume */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass rounded-2xl p-6"
          data-ocid="profile.contact_section"
        >
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <MapPin size={16} className="text-primary" />
            Location & Resume
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label
                htmlFor="location"
                className="text-xs text-muted-foreground uppercase tracking-wider"
              >
                Location
              </Label>
              <div className="relative">
                <MapPin
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="location"
                  placeholder="San Francisco, CA"
                  value={location}
                  onChange={(e) => handleChange(setLocation)(e.target.value)}
                  className="pl-9 bg-background/50 border-border/30 focus:ring-primary/40"
                  data-ocid="profile.location_input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="resumeUrl"
                className="text-xs text-muted-foreground uppercase tracking-wider"
              >
                Resume URL
              </Label>
              <div className="relative">
                <Link2
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  id="resumeUrl"
                  placeholder="https://drive.google.com/…"
                  value={resumeUrl}
                  onChange={(e) => handleChange(setResumeUrl)(e.target.value)}
                  className="pl-9 bg-background/50 border-border/30 focus:ring-primary/40"
                  data-ocid="profile.resume_url_input"
                />
              </div>
            </div>
          </div>
          {resumeUrl && (
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm text-primary hover:underline"
              data-ocid="profile.resume_link"
            >
              <FileText size={14} />
              View Resume
              <ExternalLink size={12} />
            </a>
          )}
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
          data-ocid="profile.skills_section"
        >
          <h3 className="font-display font-semibold text-foreground mb-4 flex items-center gap-2">
            <Tag size={16} className="text-primary" />
            Skills
          </h3>

          {/* Existing skill tags */}
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {skills.map((skill) => (
                <SkillTag
                  key={skill}
                  skill={skill}
                  onRemove={() => removeSkill(skill)}
                />
              ))}
            </div>
          )}

          {/* Add skill input */}
          <div className="relative">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Plus
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  ref={skillInputRef}
                  type="text"
                  placeholder="Add a skill (e.g. React, Python)…"
                  value={skillInput}
                  onChange={(e) => {
                    setSkillInput(e.target.value);
                    setShowSuggestions(e.target.value.length > 0);
                  }}
                  onKeyDown={handleSkillKeyDown}
                  onFocus={() => setShowSuggestions(skillInput.length > 0)}
                  onBlur={() =>
                    setTimeout(() => setShowSuggestions(false), 150)
                  }
                  className="w-full bg-background/50 border border-border/30 rounded-lg pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary/50"
                  data-ocid="profile.skill_input"
                />
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => addSkill(skillInput)}
                disabled={!skillInput.trim()}
                className="px-4"
                data-ocid="profile.add_skill_button"
              >
                Add
              </Button>
            </div>

            {/* Suggestions dropdown */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute z-10 mt-1 w-full bg-popover border border-border/40 rounded-lg shadow-elevated overflow-hidden"
              >
                {filteredSuggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onMouseDown={() => addSkill(s)}
                    className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-muted/60 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </motion.div>
            )}
          </div>

          {/* Quick-add suggestions */}
          {skills.length === 0 && (
            <div className="mt-3">
              <p className="text-xs text-muted-foreground mb-2">
                Popular skills:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_SKILLS.slice(0, 8).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => addSkill(s)}
                    className="text-xs px-2.5 py-1 border border-border/40 rounded-full text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                    data-ocid={`profile.suggest_skill_${s.toLowerCase().replace(/\s+/g, "_")}`}
                  >
                    + {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <Separator className="opacity-20" />

        {/* Save button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="flex justify-end gap-3 pb-4"
        >
          <Button
            variant="outline"
            onClick={() =>
              navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false },
              })
            }
            data-ocid="profile.cancel_button"
          >
            Browse Jobs
          </Button>
          <Button
            onClick={handleSave}
            disabled={upsertProfile.isPending}
            size="lg"
            className="px-8 gap-2"
            data-ocid="profile.submit_button"
          >
            <Save size={16} />
            {upsertProfile.isPending ? "Saving…" : "Save Profile"}
          </Button>
        </motion.div>
      </div>
    </AppLayout>
  );
}
