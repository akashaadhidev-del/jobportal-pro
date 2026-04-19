module {
  public type UserId = Principal;
  public type JobId = Nat;
  public type ApplicationId = Nat;
  public type CategoryId = Nat;
  public type Timestamp = Int;

  public type Role = {
    #JobSeeker;
    #Employer;
    #Admin;
  };

  public type ApplicationStatus = {
    #Applied;
    #Reviewed;
    #Interviewed;
    #Offered;
    #Hired;
    #Rejected;
  };

  public type JobType = {
    #FullTime;
    #PartTime;
    #Remote;
  };

  public type JobStatus = {
    #Active;
    #Closed;
  };
};
