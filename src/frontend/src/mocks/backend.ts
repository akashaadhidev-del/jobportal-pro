import type { backendInterface } from "../backend";
import {
  ApplicationStatus,
  JobStatus,
  JobType,
  Role,
} from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const samplePrincipal = Principal.fromText("2vxsx-fae");

const sampleJob1 = {
  id: BigInt(1),
  status: JobStatus.Active,
  title: "Senior Frontend Engineer",
  postedAt: BigInt(Date.now()) * BigInt(1000000),
  jobType: JobType.Remote,
  description: "Build world-class web applications with React and TypeScript.",
  company: "Google",
  employerId: samplePrincipal,
  companyLogo: "https://logo.clearbit.com/google.com",
  category: "Engineering",
  salaryMax: BigInt(200000),
  salaryMin: BigInt(150000),
  location: "Mountain View, CA",
};

const sampleJob2 = {
  id: BigInt(2),
  status: JobStatus.Active,
  title: "Product Manager",
  postedAt: BigInt(Date.now()) * BigInt(1000000),
  jobType: JobType.FullTime,
  description: "Lead product strategy and roadmap for our core platform.",
  company: "Meta",
  employerId: samplePrincipal,
  companyLogo: "https://logo.clearbit.com/meta.com",
  category: "Product",
  salaryMax: BigInt(180000),
  salaryMin: BigInt(140000),
  location: "Menlo Park, CA",
};

const sampleJob3 = {
  id: BigInt(3),
  status: JobStatus.Active,
  title: "Machine Learning Engineer",
  postedAt: BigInt(Date.now()) * BigInt(1000000),
  jobType: JobType.FullTime,
  description: "Work on cutting-edge ML models and infrastructure.",
  company: "Apple",
  employerId: samplePrincipal,
  companyLogo: "https://logo.clearbit.com/apple.com",
  category: "Data Science",
  salaryMax: BigInt(220000),
  salaryMin: BigInt(170000),
  location: "Cupertino, CA",
};

const sampleJob4 = {
  id: BigInt(4),
  status: JobStatus.Active,
  title: "Software Development Engineer",
  postedAt: BigInt(Date.now()) * BigInt(1000000),
  jobType: JobType.FullTime,
  description: "Design and build scalable cloud infrastructure.",
  company: "Amazon",
  employerId: samplePrincipal,
  companyLogo: "https://logo.clearbit.com/amazon.com",
  category: "Engineering",
  salaryMax: BigInt(190000),
  salaryMin: BigInt(145000),
  location: "Seattle, WA",
};

const sampleJob5 = {
  id: BigInt(5),
  status: JobStatus.Active,
  title: "UX Designer",
  postedAt: BigInt(Date.now()) * BigInt(1000000),
  jobType: JobType.Remote,
  description: "Design beautiful and intuitive user experiences.",
  company: "Netflix",
  employerId: samplePrincipal,
  companyLogo: "https://logo.clearbit.com/netflix.com",
  category: "Design",
  salaryMax: BigInt(160000),
  salaryMin: BigInt(120000),
  location: "Los Gatos, CA",
};

const sampleApplication = {
  id: BigInt(1),
  status: ApplicationStatus.Applied,
  appliedAt: BigInt(Date.now()) * BigInt(1000000),
  jobId: BigInt(1),
  seekerId: samplePrincipal,
  updatedAt: BigInt(Date.now()) * BigInt(1000000),
  notes: "",
};

export const mockBackend: backendInterface = {
  listActiveJobs: async () => [sampleJob1, sampleJob2, sampleJob3, sampleJob4, sampleJob5],
  searchJobs: async () => [sampleJob1, sampleJob2, sampleJob3, sampleJob4, sampleJob5],
  getJob: async (id) => sampleJob1,
  getMyJobs: async () => [sampleJob1, sampleJob2],
  createJob: async (req) => sampleJob1,
  updateJob: async () => sampleJob1,
  closeJob: async () => true,

  applyForJob: async () => sampleApplication,
  getMyApplications: async () => [sampleApplication],
  getJobApplications: async () => [sampleApplication],
  updateApplication: async () => sampleApplication,

  getMySavedJobs: async () => [],
  saveJob: async () => true,
  unsaveJob: async () => true,

  listCategories: async () => [
    { id: BigInt(0), name: "Engineering" },
    { id: BigInt(1), name: "Data Science" },
    { id: BigInt(2), name: "Product" },
    { id: BigInt(3), name: "Design" },
    { id: BigInt(4), name: "Management" },
    { id: BigInt(5), name: "Research" },
    { id: BigInt(6), name: "Marketing" },
    { id: BigInt(7), name: "Sales" },
  ],

  getMyProfile: async () => ({
    id: samplePrincipal,
    name: "Alex Johnson",
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    role: Role.JobSeeker,
    isActive: true,
    email: "alex.johnson@example.com",
  }),

  getUserById: async () => ({
    id: samplePrincipal,
    name: "Alex Johnson",
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    role: Role.JobSeeker,
    isActive: true,
    email: "alex.johnson@example.com",
  }),

  listUsers: async () => [
    {
      id: samplePrincipal,
      name: "Alex Johnson",
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      role: Role.JobSeeker,
      isActive: true,
      email: "alex.johnson@example.com",
    },
    {
      id: samplePrincipal,
      name: "Sarah Chen",
      createdAt: BigInt(Date.now()) * BigInt(1000000),
      role: Role.Employer,
      isActive: true,
      email: "sarah.chen@google.com",
    },
  ],

  registerUser: async (req) => ({
    id: samplePrincipal,
    name: req.name,
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    role: req.role,
    isActive: true,
    email: req.email,
  }),

  updateUser: async (req) => ({
    id: samplePrincipal,
    name: req.name ?? "Alex Johnson",
    createdAt: BigInt(Date.now()) * BigInt(1000000),
    role: Role.JobSeeker,
    isActive: req.isActive ?? true,
    email: req.email ?? "alex.johnson@example.com",
  }),

  deactivateUser: async () => true,

  getSeekerProfile: async () => ({
    bio: "Passionate software engineer with 5 years of experience building scalable web applications.",
    userId: samplePrincipal,
    skills: ["React", "TypeScript", "Node.js", "GraphQL", "AWS"],
    location: "San Francisco, CA",
    resumeUrl: "",
  }),

  upsertSeekerProfile: async (req) => ({
    bio: req.bio ?? "Software engineer",
    userId: samplePrincipal,
    skills: req.skills ?? [],
    location: req.location ?? "San Francisco, CA",
    resumeUrl: req.resumeUrl ?? "",
  }),

  getEmployerProfile: async () => ({
    userId: samplePrincipal,
    website: "https://google.com",
    companyLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    location: "Mountain View, CA",
    companyDescription: "Google LLC is an American multinational technology company.",
  }),

  upsertEmployerProfile: async (req) => ({
    userId: samplePrincipal,
    website: req.website ?? "",
    companyLogo: req.companyLogo ?? "",
    companyName: req.companyName ?? "Google",
    location: req.location ?? "",
    companyDescription: req.companyDescription ?? "",
  }),

  getAdminStats: async () => ({
    totalJobs: BigInt(150),
    totalUsers: BigInt(1240),
    applicationsByStatus: [
      ["Applied", BigInt(320)],
      ["Reviewed", BigInt(180)],
      ["Interviewed", BigInt(95)],
      ["Offered", BigInt(45)],
      ["Hired", BigInt(38)],
      ["Rejected", BigInt(122)],
    ],
    totalApplications: BigInt(800),
  }),
};
