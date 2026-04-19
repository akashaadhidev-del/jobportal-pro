export type {
  UserPublic,
  JobPublic,
  ApplicationPublic,
  SeekerProfilePublic,
  EmployerProfilePublic,
  Category,
  SavedJob,
  AdminStats,
  JobFilter,
  CreateJobRequest,
  UpdateJobRequest,
  UpdateSeekerProfileRequest,
  UpdateEmployerProfileRequest,
  UpdateApplicationRequest,
  UpdateUserRequest,
  RegisterRequest,
  UserId,
  JobId,
  ApplicationId,
  CategoryId,
  Timestamp,
} from "../backend";

export { ApplicationStatus, JobStatus, JobType, Role } from "../backend";

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

export type UserRole = "JobSeeker" | "Employer" | "Admin" | "Guest";
