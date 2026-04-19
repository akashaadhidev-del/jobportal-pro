import Common "common";

module {
  public type ApplicationId = Common.ApplicationId;
  public type JobId = Common.JobId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type ApplicationStatus = Common.ApplicationStatus;

  public type Application = {
    id : ApplicationId;
    jobId : JobId;
    seekerId : UserId;
    var status : ApplicationStatus;
    appliedAt : Timestamp;
    var updatedAt : Timestamp;
    var notes : Text;
  };

  public type ApplicationPublic = {
    id : ApplicationId;
    jobId : JobId;
    seekerId : UserId;
    status : ApplicationStatus;
    appliedAt : Timestamp;
    updatedAt : Timestamp;
    notes : Text;
  };

  public type ApplyRequest = {
    jobId : JobId;
  };

  public type UpdateApplicationRequest = {
    status : ?ApplicationStatus;
    notes : ?Text;
  };

  public type SavedJob = {
    seekerId : UserId;
    jobId : JobId;
    savedAt : Timestamp;
  };

  public type AdminStats = {
    totalUsers : Nat;
    totalJobs : Nat;
    totalApplications : Nat;
    applicationsByStatus : [(Text, Nat)];
  };
};
