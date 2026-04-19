import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQueryClient } from "@tanstack/react-query";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useCallback } from "react";
import type { Role } from "../backend";
import type { RegisterRequest, UserPublic } from "../types";
import { useBackend } from "./useBackend";

export function useAuth() {
  const {
    identity,
    login,
    clear,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
  } = useInternetIdentity();
  const { actor } = useBackend();
  const queryClient = useQueryClient();

  const profileQuery = useQuery<UserPublic | null>({
    queryKey: ["myProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMyProfile();
    },
    enabled: !!actor && isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });

  const registerMutation = useMutation({
    mutationFn: async (req: RegisterRequest) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerUser(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myProfile"] });
    },
  });

  const logout = useCallback(() => {
    clear();
    queryClient.clear();
  }, [clear, queryClient]);

  const user = profileQuery.data ?? null;
  const role: Role | null = user?.role ?? null;

  return {
    identity,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    logout,
    user,
    role,
    isLoadingProfile: profileQuery.isLoading,
    registerUser: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
  };
}
