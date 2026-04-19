import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { LoadingSpinner } from "./components/LoadingSpinner";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const SeekerDashboard = lazy(() => import("./pages/SeekerDashboard"));
const ApplicationsPage = lazy(() => import("./pages/ApplicationsPage"));
const SavedJobsPage = lazy(() => import("./pages/SavedJobsPage"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminUsersPage = lazy(() => import("./pages/AdminUsersPage"));
const AdminAnalyticsPage = lazy(() => import("./pages/AdminAnalyticsPage"));
const JobSearchPage = lazy(() => import("./pages/JobSearchPage"));
const JobDetailPage = lazy(() => import("./pages/JobDetailPage"));
const SeekerProfilePage = lazy(() => import("./pages/SeekerProfilePage"));
const EmployerDashboard = lazy(() => import("./pages/EmployerDashboard"));
const PostJobPage = lazy(() => import("./pages/PostJobPage"));
const MyListingsPage = lazy(() => import("./pages/MyListingsPage"));
const ApplicantsPage = lazy(() => import("./pages/ApplicantsPage"));
const CompanyProfilePage = lazy(() => import("./pages/CompanyProfilePage"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  );
}

function Lazy({ component: Component }: { component: React.ComponentType }) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );
}

// Placeholder pages — to be built in subsequent tasks
function ComingSoon({ name }: { name: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center glass rounded-2xl p-10">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          {name}
        </h2>
        <p className="text-muted-foreground">This page is coming soon.</p>
      </div>
    </div>
  );
}

// Root route
const rootRoute = createRootRoute();

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => <Lazy component={LandingPage} />,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: () => <Lazy component={LoginPage} />,
});

const registerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/register",
  component: () => <Lazy component={RegisterPage} />,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => <Lazy component={SeekerDashboard} />,
});

const employerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/employer-dashboard",
  component: () => <Lazy component={EmployerDashboard} />,
});

const postJobRoute2 = createRoute({
  getParentRoute: () => rootRoute,
  path: "/post-job",
  component: () => <Lazy component={PostJobPage} />,
});

const myListingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/my-listings",
  component: () => <Lazy component={MyListingsPage} />,
});

const applicantsRoute2 = createRoute({
  getParentRoute: () => rootRoute,
  path: "/applicants/$jobId",
  component: () => <Lazy component={ApplicantsPage} />,
});

const companyProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/company-profile",
  component: () => <Lazy component={CompanyProfilePage} />,
});

const jobsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs",
  validateSearch: (search: Record<string, unknown>) => ({
    q: (search.q as string) ?? "",
    location: (search.location as string) ?? "",
    saved: (search.saved as boolean | undefined) ?? false,
  }),
  component: () => <Lazy component={JobSearchPage} />,
});

const jobDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs/$id",
  component: () => <Lazy component={JobDetailPage} />,
});

const jobPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs/post",
  component: () => <ComingSoon name="Post a Job" />,
});

const jobManageRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/jobs/manage",
  component: () => <ComingSoon name="Manage Listings" />,
});

const applicationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/applications",
  component: () => <Lazy component={ApplicationsPage} />,
});

const savedJobsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/saved-jobs",
  component: () => <Lazy component={SavedJobsPage} />,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => <Lazy component={SeekerProfilePage} />,
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => <Lazy component={AdminDashboard} />,
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/users",
  component: () => <Lazy component={AdminUsersPage} />,
});

const adminAnalyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/analytics",
  component: () => <Lazy component={AdminAnalyticsPage} />,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  registerRoute,
  dashboardRoute,
  employerDashboardRoute,
  postJobRoute2,
  myListingsRoute,
  applicantsRoute2,
  companyProfileRoute,
  jobsRoute,
  jobDetailRoute,
  jobPostRoute,
  jobManageRoute,
  applicationsRoute,
  savedJobsRoute,
  profileRoute,
  adminRoute,
  adminUsersRoute,
  adminAnalyticsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
