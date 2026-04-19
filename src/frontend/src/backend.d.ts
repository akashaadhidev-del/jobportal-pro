import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface UserPublic {
    id: UserId;
    name: string;
    createdAt: Timestamp;
    role: Role;
    isActive: boolean;
    email: string;
}
export interface JobFilter {
    status?: JobStatus;
    jobType?: JobType;
    searchText?: string;
    category?: string;
    location?: string;
}
export interface EmployerProfilePublic {
    userId: UserId;
    website: string;
    companyLogo: string;
    companyName: string;
    location: string;
    companyDescription: string;
}
export interface CreateJobRequest {
    title: string;
    jobType: JobType;
    description: string;
    company: string;
    companyLogo: string;
    category: string;
    salaryMax: bigint;
    salaryMin: bigint;
    location: string;
}
export type JobId = bigint;
export interface UpdateSeekerProfileRequest {
    bio?: string;
    skills?: Array<string>;
    location?: string;
    resumeUrl?: string;
}
export interface ApplyRequest {
    jobId: JobId;
}
export interface UpdateEmployerProfileRequest {
    website?: string;
    companyLogo?: string;
    companyName?: string;
    location?: string;
    companyDescription?: string;
}
export interface UpdateApplicationRequest {
    status?: ApplicationStatus;
    notes?: string;
}
export interface SeekerProfilePublic {
    bio: string;
    userId: UserId;
    skills: Array<string>;
    location: string;
    resumeUrl: string;
}
export type UserId = Principal;
export interface SavedJob {
    jobId: JobId;
    seekerId: UserId;
    savedAt: Timestamp;
}
export interface UpdateJobRequest {
    status?: JobStatus;
    title?: string;
    jobType?: JobType;
    description?: string;
    category?: string;
    salaryMax?: bigint;
    salaryMin?: bigint;
    location?: string;
}
export interface AdminStats {
    totalJobs: bigint;
    totalUsers: bigint;
    applicationsByStatus: Array<[string, bigint]>;
    totalApplications: bigint;
}
export interface RegisterRequest {
    name: string;
    role: Role;
    email: string;
}
export interface JobPublic {
    id: JobId;
    status: JobStatus;
    title: string;
    postedAt: Timestamp;
    jobType: JobType;
    description: string;
    company: string;
    employerId: UserId;
    companyLogo: string;
    category: string;
    salaryMax: bigint;
    salaryMin: bigint;
    location: string;
}
export interface UpdateUserRequest {
    name?: string;
    isActive?: boolean;
    email?: string;
}
export type CategoryId = bigint;
export interface ApplicationPublic {
    id: ApplicationId;
    status: ApplicationStatus;
    appliedAt: Timestamp;
    jobId: JobId;
    seekerId: UserId;
    updatedAt: Timestamp;
    notes: string;
}
export type ApplicationId = bigint;
export interface Category {
    id: CategoryId;
    name: string;
}
export enum ApplicationStatus {
    Applied = "Applied",
    Rejected = "Rejected",
    Offered = "Offered",
    Reviewed = "Reviewed",
    Hired = "Hired",
    Interviewed = "Interviewed"
}
export enum JobStatus {
    Closed = "Closed",
    Active = "Active"
}
export enum JobType {
    PartTime = "PartTime",
    Remote = "Remote",
    FullTime = "FullTime"
}
export enum Role {
    JobSeeker = "JobSeeker",
    Employer = "Employer",
    Admin = "Admin"
}
export interface backendInterface {
    applyForJob(req: ApplyRequest): Promise<ApplicationPublic>;
    closeJob(id: JobId): Promise<boolean>;
    createJob(req: CreateJobRequest): Promise<JobPublic>;
    deactivateUser(id: UserId): Promise<boolean>;
    getAdminStats(): Promise<AdminStats>;
    getEmployerProfile(userId: UserId): Promise<EmployerProfilePublic | null>;
    getJob(id: JobId): Promise<JobPublic | null>;
    getJobApplications(jobId: JobId): Promise<Array<ApplicationPublic>>;
    getMyApplications(): Promise<Array<ApplicationPublic>>;
    getMyJobs(): Promise<Array<JobPublic>>;
    getMyProfile(): Promise<UserPublic | null>;
    getMySavedJobs(): Promise<Array<SavedJob>>;
    getSeekerProfile(userId: UserId): Promise<SeekerProfilePublic | null>;
    getUserById(id: UserId): Promise<UserPublic | null>;
    listActiveJobs(): Promise<Array<JobPublic>>;
    listCategories(): Promise<Array<Category>>;
    listUsers(): Promise<Array<UserPublic>>;
    registerUser(req: RegisterRequest): Promise<UserPublic>;
    saveJob(jobId: JobId): Promise<boolean>;
    searchJobs(filter: JobFilter): Promise<Array<JobPublic>>;
    unsaveJob(jobId: JobId): Promise<boolean>;
    updateApplication(id: ApplicationId, req: UpdateApplicationRequest): Promise<ApplicationPublic | null>;
    updateJob(id: JobId, req: UpdateJobRequest): Promise<JobPublic | null>;
    updateUser(req: UpdateUserRequest): Promise<UserPublic | null>;
    upsertEmployerProfile(req: UpdateEmployerProfileRequest): Promise<EmployerProfilePublic>;
    upsertSeekerProfile(req: UpdateSeekerProfileRequest): Promise<SeekerProfilePublic>;
}
