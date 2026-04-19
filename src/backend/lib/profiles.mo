import Types "../types/profiles";
import Map "mo:core/Map";
import Principal "mo:core/Principal";

module {
  public type SeekerProfile = Types.SeekerProfile;
  public type SeekerProfilePublic = Types.SeekerProfilePublic;
  public type EmployerProfile = Types.EmployerProfile;
  public type EmployerProfilePublic = Types.EmployerProfilePublic;
  public type UpdateSeekerRequest = Types.UpdateSeekerProfileRequest;
  public type UpdateEmployerRequest = Types.UpdateEmployerProfileRequest;

  public func seekerToPublic(self : SeekerProfile) : SeekerProfilePublic {
    {
      userId = self.userId;
      skills = self.skills;
      bio = self.bio;
      resumeUrl = self.resumeUrl;
      location = self.location;
    };
  };

  public func employerToPublic(self : EmployerProfile) : EmployerProfilePublic {
    {
      userId = self.userId;
      companyName = self.companyName;
      companyLogo = self.companyLogo;
      companyDescription = self.companyDescription;
      website = self.website;
      location = self.location;
    };
  };

  public func upsertSeekerProfile(
    profiles : Map.Map<Types.UserId, SeekerProfile>,
    userId : Types.UserId,
    req : UpdateSeekerRequest,
  ) : SeekerProfilePublic {
    switch (profiles.get(userId)) {
      case (?existing) {
        switch (req.skills) { case (?s) { existing.skills := s }; case null {} };
        switch (req.bio) { case (?b) { existing.bio := b }; case null {} };
        switch (req.resumeUrl) { case (?r) { existing.resumeUrl := r }; case null {} };
        switch (req.location) { case (?l) { existing.location := l }; case null {} };
        seekerToPublic(existing);
      };
      case null {
        let profile : SeekerProfile = {
          userId;
          var skills = switch (req.skills) { case (?s) s; case null [] };
          var bio = switch (req.bio) { case (?b) b; case null "" };
          var resumeUrl = switch (req.resumeUrl) { case (?r) r; case null "" };
          var location = switch (req.location) { case (?l) l; case null "" };
        };
        profiles.add(userId, profile);
        seekerToPublic(profile);
      };
    };
  };

  public func upsertEmployerProfile(
    profiles : Map.Map<Types.UserId, EmployerProfile>,
    userId : Types.UserId,
    req : UpdateEmployerRequest,
  ) : EmployerProfilePublic {
    switch (profiles.get(userId)) {
      case (?existing) {
        switch (req.companyName) { case (?n) { existing.companyName := n }; case null {} };
        switch (req.companyLogo) { case (?l) { existing.companyLogo := l }; case null {} };
        switch (req.companyDescription) { case (?d) { existing.companyDescription := d }; case null {} };
        switch (req.website) { case (?w) { existing.website := w }; case null {} };
        switch (req.location) { case (?l) { existing.location := l }; case null {} };
        employerToPublic(existing);
      };
      case null {
        let profile : EmployerProfile = {
          userId;
          var companyName = switch (req.companyName) { case (?n) n; case null "" };
          var companyLogo = switch (req.companyLogo) { case (?l) l; case null "" };
          var companyDescription = switch (req.companyDescription) { case (?d) d; case null "" };
          var website = switch (req.website) { case (?w) w; case null "" };
          var location = switch (req.location) { case (?l) l; case null "" };
        };
        profiles.add(userId, profile);
        employerToPublic(profile);
      };
    };
  };

  public func getSeekerProfile(
    profiles : Map.Map<Types.UserId, SeekerProfile>,
    userId : Types.UserId,
  ) : ?SeekerProfilePublic {
    switch (profiles.get(userId)) {
      case (?p) ?seekerToPublic(p);
      case null null;
    };
  };

  public func getEmployerProfile(
    profiles : Map.Map<Types.UserId, EmployerProfile>,
    userId : Types.UserId,
  ) : ?EmployerProfilePublic {
    switch (profiles.get(userId)) {
      case (?p) ?employerToPublic(p);
      case null null;
    };
  };
};
