import Common "common";

module {
  public type JobId = Common.JobId;
  public type UserId = Common.UserId;
  public type CategoryId = Common.CategoryId;
  public type Timestamp = Common.Timestamp;
  public type JobType = Common.JobType;
  public type JobStatus = Common.JobStatus;

  public type Job = {
    id : JobId;
    employerId : UserId;
    var title : Text;
    var description : Text;
    var company : Text;
    var companyLogo : Text;
    var location : Text;
    var salaryMin : Nat;
    var salaryMax : Nat;
    var category : Text;
    var jobType : JobType;
    var status : JobStatus;
    postedAt : Timestamp;
  };

  public type JobPublic = {
    id : JobId;
    employerId : UserId;
    title : Text;
    description : Text;
    company : Text;
    companyLogo : Text;
    location : Text;
    salaryMin : Nat;
    salaryMax : Nat;
    category : Text;
    jobType : JobType;
    status : JobStatus;
    postedAt : Timestamp;
  };

  public type Category = {
    id : CategoryId;
    name : Text;
  };

  public type CreateJobRequest = {
    title : Text;
    description : Text;
    company : Text;
    companyLogo : Text;
    location : Text;
    salaryMin : Nat;
    salaryMax : Nat;
    category : Text;
    jobType : JobType;
  };

  public type UpdateJobRequest = {
    title : ?Text;
    description : ?Text;
    location : ?Text;
    salaryMin : ?Nat;
    salaryMax : ?Nat;
    category : ?Text;
    jobType : ?JobType;
    status : ?JobStatus;
  };

  public type JobFilter = {
    category : ?Text;
    jobType : ?JobType;
    location : ?Text;
    searchText : ?Text;
    status : ?JobStatus;
  };
};
