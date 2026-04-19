import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { useAuth } from "../hooks/useAuth";
import { Role } from "../types";

interface RoleCard {
  role: Role;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  borderColor: string;
  perks: string[];
}

const ROLE_CARDS: RoleCard[] = [
  {
    role: Role.JobSeeker,
    label: "Job Seeker",
    description: "Find your dream role at top companies",
    icon: <Briefcase size={28} />,
    color: "text-primary",
    borderColor: "border-primary/60",
    perks: [
      "Browse thousands of live job listings",
      "One-click apply to any job",
      "Track all your applications",
    ],
  },
  {
    role: Role.Employer,
    label: "Employer",
    description: "Post jobs and hire the best talent",
    icon: <Building2 size={28} />,
    color: "text-[oklch(0.75_0.18_150)]",
    borderColor: "border-[oklch(0.6_0.18_150/0.6)]",
    perks: [
      "Reach thousands of qualified candidates",
      "Manage applicants from your dashboard",
      "Build a compelling company profile",
    ],
  },
  {
    role: Role.Admin,
    label: "Admin",
    description: "Manage the platform and users",
    icon: <ShieldCheck size={28} />,
    color: "text-[oklch(0.75_0.15_85)]",
    borderColor: "border-[oklch(0.65_0.15_85/0.6)]",
    perks: [
      "Full platform oversight",
      "User management tools",
      "Analytics and insights",
    ],
  },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { registerUser, isRegistering, login, isLoggingIn } = useAuth();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function validate() {
    const e: { name?: string; email?: string } = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email address";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedRole || !validate()) return;
    try {
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        role: selectedRole,
      });
      toast.success("Account created! Welcome to CareerHub.");
      navigate({ to: "/dashboard" });
    } catch {
      toast.error("Registration failed. Please try again.");
    }
  }

  return (
    <AppLayout sidebar={false}>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
        <div
          className="fixed inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 70% 40% at 60% 0%, oklch(0.65 0.25 300 / 0.1), transparent)",
          }}
        />

        <div className="w-full max-w-2xl relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Briefcase size={20} className="text-primary" />
              </div>
              <h1 className="font-display text-xl font-bold text-foreground">
                CareerHub
              </h1>
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-2">
              Create your account
            </h2>
            <p className="text-muted-foreground text-sm">
              {step === 1
                ? "Choose how you want to use CareerHub"
                : "Tell us a bit about yourself"}
            </p>
          </motion.div>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-smooth ${
                    s < step
                      ? "bg-[oklch(0.6_0.18_150)] text-background"
                      : s === step
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {s < step ? <CheckCircle2 size={14} /> : s}
                </div>
                <span
                  className={`text-xs font-medium ${s === step ? "text-foreground" : "text-muted-foreground"}`}
                >
                  {s === 1 ? "Choose Role" : "Your Details"}
                </span>
                {s < 2 && <ChevronRight size={14} className="text-border" />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  {ROLE_CARDS.map((card, i) => (
                    <motion.button
                      key={card.role}
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      onClick={() => setSelectedRole(card.role)}
                      className={`glass rounded-xl p-5 text-left transition-smooth hover:scale-[1.02] border-2 ${
                        selectedRole === card.role
                          ? card.borderColor
                          : "border-transparent hover:border-border/40"
                      }`}
                      data-ocid={`register.role.${card.label.toLowerCase().replace(" ", "_")}`}
                    >
                      <div className={`mb-3 ${card.color}`}>{card.icon}</div>
                      <h3 className="font-display font-semibold text-foreground text-base mb-1">
                        {card.label}
                      </h3>
                      <p className="text-muted-foreground text-xs mb-4 leading-relaxed">
                        {card.description}
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {card.perks.map((perk) => (
                          <li
                            key={perk}
                            className="flex items-start gap-1.5 text-xs text-muted-foreground"
                          >
                            <CheckCircle2
                              size={11}
                              className="mt-0.5 flex-shrink-0 text-[oklch(0.75_0.18_150)]"
                            />
                            {perk}
                          </li>
                        ))}
                      </ul>
                      {selectedRole === card.role && (
                        <div
                          className={`mt-3 text-xs font-medium ${card.color} flex items-center gap-1`}
                        >
                          <CheckCircle2 size={12} /> Selected
                        </div>
                      )}
                    </motion.button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={!selectedRole}
                  onClick={() => setStep(2)}
                  className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed"
                  data-ocid="register.next_button"
                >
                  Continue as{" "}
                  {selectedRole
                    ? ROLE_CARDS.find((c) => c.role === selectedRole)?.label
                    : "…"}
                </button>

                <p className="text-center text-muted-foreground text-sm mt-4">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/login" })}
                    className="text-primary hover:underline"
                    data-ocid="register.login_link"
                  >
                    Sign in
                  </button>
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="glass rounded-2xl p-8 shadow-elevated">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth"
                    data-ocid="register.back_button"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="reg-name"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name)
                            setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth text-sm"
                        data-ocid="register.name_input"
                      />
                      {errors.name && (
                        <p
                          className="text-destructive text-xs mt-1"
                          data-ocid="register.name.field_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="reg-email"
                        className="block text-sm font-medium text-foreground mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="reg-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email)
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                        }}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-muted/40 border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth text-sm"
                        data-ocid="register.email_input"
                      />
                      {errors.email && (
                        <p
                          className="text-destructive text-xs mt-1"
                          data-ocid="register.email.field_error"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Role info */}
                    {selectedRole && (
                      <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 border border-primary/20">
                        <div className="text-primary">
                          {
                            ROLE_CARDS.find((c) => c.role === selectedRole)
                              ?.icon
                          }
                        </div>
                        <div>
                          <p className="text-foreground text-sm font-medium">
                            Registering as{" "}
                            {
                              ROLE_CARDS.find((c) => c.role === selectedRole)
                                ?.label
                            }
                          </p>
                          <p className="text-muted-foreground text-xs">
                            {
                              ROLE_CARDS.find((c) => c.role === selectedRole)
                                ?.description
                            }
                          </p>
                        </div>
                      </div>
                    )}

                    {/* You need to login first */}
                    <div className="rounded-xl bg-muted/40 border border-border/40 px-4 py-3">
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        <ShieldCheck
                          size={12}
                          className="inline mr-1 text-[oklch(0.75_0.18_150)]"
                        />
                        You'll need to authenticate with{" "}
                        <strong className="text-foreground">
                          Internet Identity
                        </strong>{" "}
                        before your account is created. Click below to proceed.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => login()}
                      disabled={isLoggingIn}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-primary/40 text-primary font-medium text-sm transition-smooth hover:bg-primary/10 disabled:opacity-60"
                      data-ocid="register.connect_identity_button"
                    >
                      {isLoggingIn ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                          Connecting…
                        </>
                      ) : (
                        "Connect Internet Identity"
                      )}
                    </button>

                    <button
                      type="submit"
                      disabled={isRegistering}
                      className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-primary text-primary-foreground font-display font-semibold transition-smooth hover:bg-primary/90 disabled:opacity-50"
                      data-ocid="register.submit_button"
                    >
                      {isRegistering ? (
                        <>
                          <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                          Creating account…
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
