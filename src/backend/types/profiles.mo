import Common "common";

module {
  public type UserId = Common.UserId;

  public type SeekerProfile = {
    userId : UserId;
    var skills : [Text];
    var bio : Text;
    var resumeUrl : Text;
    var location : Text;
  };

  public type SeekerProfilePublic = {
    userId : UserId;
    skills : [Text];
    bio : Text;
    resumeUrl : Text;
    location : Text;
  };

  public type EmployerProfile = {
    userId : UserId;
    var companyName : Text;
    var companyLogo : Text;
    var companyDescription : Text;
    var website : Text;
    var location : Text;
  };

  public type EmployerProfilePublic = {
    userId : UserId;
    companyName : Text;
    companyLogo : Text;
    companyDescription : Text;
    website : Text;
    location : Text;
  };

  public type UpdateSeekerProfileRequest = {
    skills : ?[Text];
    bio : ?Text;
    resumeUrl : ?Text;
    location : ?Text;
  };

  public type UpdateEmployerProfileRequest = {
    companyName : ?Text;
    companyLogo : ?Text;
    companyDescription : ?Text;
    website : ?Text;
    location : ?Text;
  };
};
