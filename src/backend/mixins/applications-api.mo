import UserTypes "../types/users";
import AppTypes "../types/applications";
import JobTypes "../types/jobs";
import AppLib "../lib/applications";
import UserLib "../lib/users";
import Common "../types/common";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (
  users : List.List<UserTypes.User>,
  jobs : List.List<JobTypes.Job>,
  applications : List.List<AppLib.Application>,
  savedJobs : List.List<AppLib.SavedJob>,
  nextAppId : Nat,
) {
  var _nextAppId = nextAppId;

  // Apply for a job (seeker only)
  public shared ({ caller }) func applyForJob(req : AppTypes.ApplyRequest) : async AppTypes.ApplicationPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #JobSeeker) {};
      case _ { Runtime.trap("Unauthorized: only job seekers can apply") };
    };
    // Check job exists and is active
    let jobExists = switch (jobs.find(func(j : JobTypes.Job) : Bool { j.id == req.jobId and j.status == #Active })) {
      case (?_) true;
      case null false;
    };
    if (not jobExists) {
      Runtime.trap("Job not found or not active");
    };
    // Check not already applied
    let alreadyApplied = switch (applications.find(func(a : AppLib.Application) : Bool {
      a.jobId == req.jobId and Principal.equal(a.seekerId, caller)
    })) {
      case (?_) true;
      case null false;
    };
    if (alreadyApplied) {
      Runtime.trap("Already applied for this job");
    };
    let app = AppLib.apply(applications, _nextAppId, caller, req.jobId);
    _nextAppId += 1;
    app;
  };

  // Get caller's applications (seeker)
  public shared query ({ caller }) func getMyApplications() : async [AppTypes.ApplicationPublic] {
    AppLib.getBySeeker(applications, caller);
  };

  // Get all applications for a job (employer, owner)
  public shared query ({ caller }) func getJobApplications(jobId : Common.JobId) : async [AppTypes.ApplicationPublic] {
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case (? #Admin) {};
      case _ { Runtime.trap("Unauthorized: only employers or admins can view job applications") };
    };
    // Employers can only view their own jobs' applications
    let isOwner = switch (callerRole) {
      case (? #Admin) true;
      case _ {
        switch (jobs.find(func(j : JobTypes.Job) : Bool { j.id == jobId and Principal.equal(j.employerId, caller) })) {
          case (?_) true;
          case null false;
        };
      };
    };
    if (not isOwner) {
      Runtime.trap("Unauthorized: you do not own this job");
    };
    AppLib.getByJob(applications, jobId);
  };

  // Update application status (employer only)
  public shared ({ caller }) func updateApplication(
    id : Common.ApplicationId,
    req : AppTypes.UpdateApplicationRequest,
  ) : async ?AppTypes.ApplicationPublic {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Employer) {};
      case _ { Runtime.trap("Unauthorized: only employers can update application status") };
    };
    // Build job-employer mapping from jobs list
    let jobEmployerMap = jobs.map<JobTypes.Job, { jobId : Common.JobId; employerId : Common.UserId }>(
      func(j) { { jobId = j.id; employerId = j.employerId } }
    );
    AppLib.updateStatus(applications, id, caller, req, jobEmployerMap);
  };

  // Save a job (seeker only)
  public shared ({ caller }) func saveJob(jobId : Common.JobId) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #JobSeeker) {};
      case _ { Runtime.trap("Unauthorized: only job seekers can save jobs") };
    };
    AppLib.saveJob(savedJobs, caller, jobId);
  };

  // Unsave a job (seeker only)
  public shared ({ caller }) func unsaveJob(jobId : Common.JobId) : async Bool {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous callers not allowed");
    };
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #JobSeeker) {};
      case _ { Runtime.trap("Unauthorized: only job seekers can unsave jobs") };
    };
    AppLib.unsaveJob(savedJobs, caller, jobId);
  };

  // Get saved jobs for caller (seeker)
  public shared query ({ caller }) func getMySavedJobs() : async [AppTypes.SavedJob] {
    AppLib.getSavedJobs(savedJobs, caller);
  };

  // Get admin dashboard stats (admin only)
  public shared query ({ caller }) func getAdminStats() : async AppTypes.AdminStats {
    let callerRole = UserLib.getRole(users, caller);
    switch (callerRole) {
      case (? #Admin) {};
      case _ { Runtime.trap("Unauthorized: admin only") };
    };
    let jobsAsIds = jobs.map<JobTypes.Job, { id : Common.JobId }>(func(j) { { id = j.id } });
    AppLib.computeAdminStats(users.size(), applications, jobsAsIds);
  };
};
