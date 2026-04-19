import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  ApplicationId,
  CreateJobRequest,
  JobFilter,
  JobId,
  UpdateApplicationRequest,
  UpdateEmployerProfileRequest,
  UpdateJobRequest,
  UpdateSeekerProfileRequest,
  UserId,
} from "../types";
import { useAuth } from "./useAuth";
import { useBackend } from "./useBackend";

export function useActiveJobs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["activeJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveJobs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchJobs(filter: JobFilter) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["searchJobs", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchJobs(filter);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useJob(id: JobId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["job", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getJob(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCategories() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCategories();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyJobs() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyJobs();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useMyApplications() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyApplications();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useMySavedJobs() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["mySavedJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySavedJobs();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useJobApplications(jobId: JobId | null) {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["jobApplications", jobId?.toString()],
    queryFn: async () => {
      if (!actor || jobId === null) return [];
      return actor.getJobApplications(jobId);
    },
    enabled: !!actor && !isFetching && isAuthenticated && jobId !== null,
  });
}

export function useSeekerProfile(userId: UserId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["seekerProfile", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getSeekerProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useEmployerProfile(userId: UserId | null) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["employerProfile", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getEmployerProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useAdminStats() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdminStats();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useListUsers() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["listUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
  });
}

export function useCreateJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateJobRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createJob(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}

export function useUpdateJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, req }: { id: JobId; req: UpdateJobRequest }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateJob(id, req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}

export function useCloseJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: JobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.closeJob(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    },
  });
}

export function useApplyForJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: JobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.applyForJob({ jobId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
    },
  });
}

export function useUpdateApplication() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req,
    }: {
      id: ApplicationId;
      req: UpdateApplicationRequest;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateApplication(id, req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
      queryClient.invalidateQueries({ queryKey: ["jobApplications"] });
    },
  });
}

export function useSaveJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: JobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySavedJobs"] });
    },
  });
}

export function useUnsaveJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId: JobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.unsaveJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySavedJobs"] });
    },
  });
}

export function useUpsertSeekerProfile() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateSeekerProfileRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.upsertSeekerProfile(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seekerProfile"] });
    },
  });
}

export function useUpsertEmployerProfile() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: UpdateEmployerProfileRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.upsertEmployerProfile(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerProfile"] });
    },
  });
}

export function useDeactivateUser() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: UserId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deactivateUser(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
      queryClient.invalidateQueries({ queryKey: ["adminStats"] });
    },
  });
}
