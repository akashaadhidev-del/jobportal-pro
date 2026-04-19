import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  CheckCircle2,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { AppLayout } from "../components/AppLayout";
import { useAuth } from "../hooks/useAuth";

const FEATURES = [
  {
    icon: <Briefcase size={16} />,
    label: "10,000+ live job listings",
  },
  {
    icon: <TrendingUp size={16} />,
    label: "AI-powered job matching",
  },
  {
    icon: <Shield size={16} />,
    label: "Secure Internet Identity login",
  },
  {
    icon: <Users size={16} />,
    label: "Connect with top employers",
  },
];

const ROLE_FEATURES = [
  {
    role: "Job Seekers",
    color: "text-primary",
    items: [
      "Discover personalized job recommendations",
      "Track application statuses in real-time",
      "Save jobs and apply with one click",
    ],
  },
  {
    role: "Employers",
    color: "text-[oklch(0.75_0.18_150)]",
    items: [
      "Post jobs and reach thousands of candidates",
      "Manage applicants with intuitive tools",
      "Build your employer brand profile",
    ],
  },
  {
    role: "Admins",
    color: "text-[oklch(0.75_0.15_85)]",
    items: [
      "Full platform oversight and analytics",
      "User management and moderation",
      "Real-time statistics dashboard",
    ],
  },
];

export default function LoginPage() {
  const { login, isLoggingIn, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    const t = setInterval(
      () => setActiveRole((r) => (r + 1) % ROLE_FEATURES.length),
      3000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <AppLayout sidebar={false}>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
        {/* Background glow */}
        <div
          className="fixed inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -20%, oklch(0.65 0.25 300 / 0.12), transparent)",
          }}
        />

        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
          {/* Left — branding */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:flex flex-col gap-8"
          >
            {/* Animated logo */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center"
              >
                <Briefcase size={24} className="text-primary" />
              </motion.div>
              <div>
                <h1 className="font-display text-2xl font-bold text-foreground">
                  CareerHub
                </h1>
                <p className="text-muted-foreground text-xs">
                  Professional Job Portal
                </p>
              </div>
            </motion.div>

            <div>
              <h2 className="font-display text-4xl font-bold text-foreground leading-tight mb-3">
                Find your <span className="text-primary">dream career</span>
                <br />
                with confidence
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Join thousands of professionals discovering opportunities at
                world-class companies. Your next chapter starts here.
              </p>
            </div>

            {/* Feature bullets */}
            <ul className="flex flex-col gap-3">
              {FEATURES.map((f, i) => (
                <motion.li
                  key={f.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-3 text-muted-foreground text-sm"
                >
                  <span className="text-primary">{f.icon}</span>
                  {f.label}
                </motion.li>
              ))}
            </ul>

            {/* Rotating role features */}
            <div className="glass rounded-xl p-5 min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <p
                    className={`font-display font-semibold text-sm mb-2 ${ROLE_FEATURES[activeRole].color}`}
                  >
                    For {ROLE_FEATURES[activeRole].role}
                  </p>
                  <ul className="flex flex-col gap-1.5">
                    {ROLE_FEATURES[activeRole].items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-muted-foreground text-xs"
                      >
                        <CheckCircle2
                          size={12}
                          className="mt-0.5 flex-shrink-0 text-[oklch(0.75_0.18_150)]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
              {/* Dots indicator */}
              <div className="flex gap-1.5 mt-4">
                {ROLE_FEATURES.map((rf, i) => (
                  <button
                    key={rf.role}
                    type="button"
                    onClick={() => setActiveRole(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === activeRole ? "w-5 bg-primary" : "w-1.5 bg-border/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right — sign-in card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass rounded-2xl p-8 shadow-elevated"
            data-ocid="login.card"
          >
            {/* Mobile logo */}
            <div className="flex lg:hidden items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                <Briefcase size={20} className="text-primary" />
              </div>
              <h1 className="font-display text-xl font-bold text-foreground">
                CareerHub
              </h1>
            </div>

            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                Welcome back
              </h2>
              <p className="text-muted-foreground text-sm">
                Sign in securely with Internet Identity — no password required.
              </p>
            </div>

            {/* Internet Identity button */}
            <motion.button
              type="button"
              onClick={() => login()}
              disabled={isLoggingIn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-base transition-smooth hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed shadow-elevated"
              data-ocid="login.primary_button"
            >
              {isLoggingIn ? (
                <>
                  <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Connecting…
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Sign in with Internet Identity
                </>
              )}
            </motion.button>

            {/* Divider */}
            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-border/40" />
              <p className="text-muted-foreground text-xs">New to CareerHub?</p>
              <div className="flex-1 h-px bg-border/40" />
            </div>

            {/* Register CTA */}
            <button
              type="button"
              onClick={() => navigate({ to: "/register" })}
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border/60 text-foreground font-medium text-sm transition-smooth hover:border-primary/50 hover:bg-card/60"
              data-ocid="login.register_button"
            >
              Create an account
            </button>

            {/* Trust note */}
            <p className="text-muted-foreground text-xs text-center mt-6 leading-relaxed">
              <Shield size={12} className="inline mr-1 mb-0.5" />
              Secured by Internet Identity — your data stays private and
              on-chain
            </p>
          </motion.div>
        </div>
      </div>
    </AppLayout>
  );
}
