import Types "../types/users";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public type User = Types.User;
  public type UserPublic = Types.UserPublic;
  public type RegisterRequest = Types.RegisterRequest;
  public type UpdateUserRequest = Types.UpdateUserRequest;

  public func new(id : Types.UserId, req : RegisterRequest) : User {
    {
      id;
      var role = req.role;
      var name = req.name;
      var email = req.email;
      createdAt = Time.now();
      var isActive = true;
    };
  };

  public func toPublic(self : User) : UserPublic {
    {
      id = self.id;
      role = self.role;
      name = self.name;
      email = self.email;
      createdAt = self.createdAt;
      isActive = self.isActive;
    };
  };

  public func register(
    users : List.List<User>,
    id : Types.UserId,
    req : RegisterRequest,
  ) : UserPublic {
    // Upsert: update if exists, otherwise create
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?existing) {
        existing.name := req.name;
        existing.email := req.email;
        existing.role := req.role;
        toPublic(existing);
      };
      case null {
        let user = new(id, req);
        users.add(user);
        toPublic(user);
      };
    };
  };

  public func getById(
    users : List.List<User>,
    id : Types.UserId,
  ) : ?UserPublic {
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?u) ?toPublic(u);
      case null null;
    };
  };

  public func getAll(users : List.List<User>) : [UserPublic] {
    users.map<User, UserPublic>(toPublic).toArray();
  };

  public func update(
    users : List.List<User>,
    id : Types.UserId,
    req : UpdateUserRequest,
  ) : ?UserPublic {
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?u) {
        switch (req.name) { case (?n) { u.name := n }; case null {} };
        switch (req.email) { case (?e) { u.email := e }; case null {} };
        switch (req.isActive) { case (?a) { u.isActive := a }; case null {} };
        ?toPublic(u);
      };
      case null null;
    };
  };

  public func deactivate(
    users : List.List<User>,
    id : Types.UserId,
  ) : Bool {
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?u) { u.isActive := false; true };
      case null false;
    };
  };

  public func exists(
    users : List.List<User>,
    id : Types.UserId,
  ) : Bool {
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?_) true;
      case null false;
    };
  };

  public func getRole(
    users : List.List<User>,
    id : Types.UserId,
  ) : ?Types.Role {
    switch (users.find(func(u : User) : Bool { Principal.equal(u.id, id) })) {
      case (?u) ?u.role;
      case null null;
    };
  };
};
