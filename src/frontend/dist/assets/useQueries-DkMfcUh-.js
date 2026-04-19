import { o as useBackend, p as useQuery, u as useAuth, q as useMutation } from "./AppLayout-BcyRbxfL.js";
import { h as useQueryClient } from "./index-9_dld51r.js";
function useActiveJobs() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["activeJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listActiveJobs();
    },
    enabled: !!actor && !isFetching
  });
}
function useSearchJobs(filter) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["searchJobs", filter],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchJobs(filter);
    },
    enabled: !!actor && !isFetching
  });
}
function useJob(id) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["job", id == null ? void 0 : id.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getJob(id);
    },
    enabled: !!actor && !isFetching && id !== null
  });
}
function useCategories() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCategories();
    },
    enabled: !!actor && !isFetching
  });
}
function useMyJobs() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyJobs();
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
function useMyApplications() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["myApplications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyApplications();
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
function useMySavedJobs() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["mySavedJobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMySavedJobs();
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
function useJobApplications(jobId) {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["jobApplications", jobId == null ? void 0 : jobId.toString()],
    queryFn: async () => {
      if (!actor || jobId === null) return [];
      return actor.getJobApplications(jobId);
    },
    enabled: !!actor && !isFetching && isAuthenticated && jobId !== null
  });
}
function useSeekerProfile(userId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["seekerProfile", userId == null ? void 0 : userId.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getSeekerProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId
  });
}
function useEmployerProfile(userId) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["employerProfile", userId == null ? void 0 : userId.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getEmployerProfile(userId);
    },
    enabled: !!actor && !isFetching && !!userId
  });
}
function useAdminStats() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdminStats();
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
function useListUsers() {
  const { actor, isFetching } = useBackend();
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ["listUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listUsers();
    },
    enabled: !!actor && !isFetching && isAuthenticated
  });
}
function useCreateJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createJob(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    }
  });
}
function useCloseJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.closeJob(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myJobs"] });
      queryClient.invalidateQueries({ queryKey: ["activeJobs"] });
    }
  });
}
function useApplyForJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.applyForJob({ jobId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
    }
  });
}
function useUpdateApplication() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      req
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateApplication(id, req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myApplications"] });
      queryClient.invalidateQueries({ queryKey: ["jobApplications"] });
    }
  });
}
function useSaveJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.saveJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySavedJobs"] });
    }
  });
}
function useUnsaveJob() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (jobId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.unsaveJob(jobId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySavedJobs"] });
    }
  });
}
function useUpsertSeekerProfile() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not available");
      return actor.upsertSeekerProfile(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seekerProfile"] });
    }
  });
}
function useUpsertEmployerProfile() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Actor not available");
      return actor.upsertEmployerProfile(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerProfile"] });
    }
  });
}
function useDeactivateUser() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deactivateUser(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["listUsers"] });
      queryClient.invalidateQueries({ queryKey: ["adminStats"] });
    }
  });
}
export {
  useMyApplications as a,
  useMySavedJobs as b,
  useSeekerProfile as c,
  useApplyForJob as d,
  useSaveJob as e,
  useUpdateApplication as f,
  useUnsaveJob as g,
  useAdminStats as h,
  useListUsers as i,
  useCategories as j,
  useDeactivateUser as k,
  useSearchJobs as l,
  useJob as m,
  useUpsertSeekerProfile as n,
  useMyJobs as o,
  useJobApplications as p,
  useCreateJob as q,
  useCloseJob as r,
  useEmployerProfile as s,
  useUpsertEmployerProfile as t,
  useActiveJobs as u
};
