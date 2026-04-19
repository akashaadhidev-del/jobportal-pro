import UserTypes "../types/users";
import ProfileTypes "../types/profiles";
import ProfileLib "../lib/profiles";
import UserLib "../lib/users";
import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserTypes.User>,
  seekerProfiles : Map.Map<ProfileTypes.UserId, ProfileLib.SeekerProfile>,
  employerProfiles : Map.Map<ProfileTypes.UserId, ProfileLib.EmployerProfile>,
) {

  // Upsert job seeker profile for caller
  public shared ({ caller }) func upsertSeekerProfile(
    req : ProfileTypes.UpdateSeekerProfileRequest
  ) : async ProfileTypes.SeekerProfilePublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #JobSeeker) {};
      case _ { Runtime.trap("Unauthorized: only job seekers can update seeker profile") };
    };
    ProfileLib.upsertSeekerProfile(seekerProfiles, caller, req);
  };

  // Upsert employer profile for caller
  public shared ({ caller }) func upsertEmployerProfile(
    req : ProfileTypes.UpdateEmployerProfileRequest
  ) : async ProfileTypes.EmployerProfilePublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case _ { Runtime.trap("Unauthorized: only employers can update employer profile") };
    };
    ProfileLib.upsertEmployerProfile(employerProfiles, caller, req);
  };

  // Get seeker profile by userId
  public shared query ({ caller }) func getSeekerProfile(userId : ProfileTypes.UserId) : async ?ProfileTypes.SeekerProfilePublic {
    ProfileLib.getSeekerProfile(seekerProfiles, userId);
  };

  // Get employer profile by userId
  public shared query ({ caller }) func getEmployerProfile(userId : ProfileTypes.UserId) : async ?ProfileTypes.EmployerProfilePublic {
    ProfileLib.getEmployerProfile(employerProfiles, userId);
  };
};
