import Types "../types/users";
import UserLib "../lib/users";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (users : List.List<UserLib.User>) {

  // Register or update the calling principal's profile
  public shared ({ caller }) func registerUser(req : Types.RegisterRequest) : async Types.UserPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot register");
    };
    UserLib.register(users, caller, req);
  };

  // Get the calling user's profile
  public shared query ({ caller }) func getMyProfile() : async ?Types.UserPublic {
    UserLib.getById(users, caller);
  };

  // Get any user by ID (admin or self)
  public shared query ({ caller }) func getUserById(id : Types.UserId) : async ?Types.UserPublic {
    let callerRole = UserLib.getRole(users, caller);
    let isAdmin = switch (callerRole) { case (? #Admin) true; case _ false };
    let isSelf = Principal.equal(caller, id);
    if (not isAdmin and not isSelf) {
      Runtime.trap("Unauthorized: only admins or the user themselves can view this profile");
    };
    UserLib.getById(users, id);
  };

  // List all users (admin only)
  public shared query ({ caller }) func listUsers() : async [Types.UserPublic] {
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Admin) {};
      case _ { Runtime.trap("Unauthorized: admin only") };
    };
    UserLib.getAll(users);
  };

  // Update user details
  public shared ({ caller }) func updateUser(req : Types.UpdateUserRequest) : async ?Types.UserPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers cannot update");
    };
    UserLib.update(users, caller, req);
  };

  // Deactivate a user (admin only)
  public shared ({ caller }) func deactivateUser(id : Types.UserId) : async Bool {
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Admin) {};
      case _ { Runtime.trap("Unauthorized: admin only") };
    };
    UserLib.deactivate(users, id);
  };
};
