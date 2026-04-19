import UserTypes "../types/users";
import JobTypes "../types/jobs";
import JobLib "../lib/jobs";
import UserLib "../lib/users";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserTypes.User>,
  jobs : List.List<JobLib.Job>,
  nextJobId : Nat,
  categories : List.List<JobTypes.Category>,
) {
  var _nextJobId = nextJobId;

  // Post a new job (employer only)
  public shared ({ caller }) func createJob(req : JobTypes.CreateJobRequest) : async JobTypes.JobPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case _ { Runtime.trap("Unauthorized: only employers can create jobs") };
    };
    let job = JobLib.create(jobs, _nextJobId, caller, req);
    _nextJobId += 1;
    job;
  };

  // Get a job by ID
  public shared query ({ caller }) func getJob(id : Common.JobId) : async ?JobTypes.JobPublic {
    JobLib.getById(jobs, id);
  };

  // Get all active jobs (public)
  public shared query ({ caller }) func listActiveJobs() : async [JobTypes.JobPublic] {
    JobLib.getActiveJobs(jobs);
  };

  // Search/filter jobs
  public shared query ({ caller }) func searchJobs(filter : JobTypes.JobFilter) : async [JobTypes.JobPublic] {
    JobLib.search(jobs, filter);
  };

  // Get jobs posted by caller (employer)
  public shared query ({ caller }) func getMyJobs() : async [JobTypes.JobPublic] {
    JobLib.getByEmployer(jobs, caller);
  };

  // Update a job (employer, owner only)
  public shared ({ caller }) func updateJob(id : Common.JobId, req : JobTypes.UpdateJobRequest) : async ?JobTypes.JobPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case _ { Runtime.trap("Unauthorized: only employers can update jobs") };
    };
    JobLib.update(jobs, id, caller, req);
  };

  // Close a job (employer, owner only)
  public shared ({ caller }) func closeJob(id : Common.JobId) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case _ { Runtime.trap("Unauthorized: only employers can close jobs") };
    };
    JobLib.close(jobs, id, caller);
  };

  // List all job categories
  public shared query ({ caller }) func listCategories() : async [JobTypes.Category] {
    categories.toArray();
  };
};
