import Common "common";

module {
  public type UserId = Common.UserId;
  public type Role = Common.Role;
  public type Timestamp = Common.Timestamp;

  public type User = {
    id : UserId;
    var role : Role;
    var name : Text;
    var email : Text;
    createdAt : Timestamp;
    var isActive : Bool;
  };

  // Shared (immutable) version for API boundary
  public type UserPublic = {
    id : UserId;
    role : Role;
    name : Text;
    email : Text;
    createdAt : Timestamp;
    isActive : Bool;
  };

  public type RegisterRequest = {
    role : Role;
    name : Text;
    email : Text;
  };

  public type UpdateUserRequest = {
    name : ?Text;
    email : ?Text;
    isActive : ?Bool;
  };
};
