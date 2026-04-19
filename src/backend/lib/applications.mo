import Types "../types/applications";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public type Application = Types.Application;
  public type ApplicationPublic = Types.ApplicationPublic;
  public type SavedJob = Types.SavedJob;
  public type ApplyRequest = Types.ApplyRequest;
  public type UpdateApplicationRequest = Types.UpdateApplicationRequest;
  public type AdminStats = Types.AdminStats;

  public func toPublic(self : Application) : ApplicationPublic {
    {
      id = self.id;
      jobId = self.jobId;
      seekerId = self.seekerId;
      status = self.status;
      appliedAt = self.appliedAt;
      updatedAt = self.updatedAt;
      notes = self.notes;
    };
  };

  public func apply(
    applications : List.List<Application>,
    nextId : Nat,
    seekerId : Common.UserId,
    jobId : Common.JobId,
  ) : ApplicationPublic {
    let now = Time.now();
    let app : Application = {
      id = nextId;
      jobId;
      seekerId;
      var status = #Applied;
      appliedAt = now;
      var updatedAt = now;
      var notes = "";
    };
    applications.add(app);
    toPublic(app);
  };

  public func getBySeeker(
    applications : List.List<Application>,
    seekerId : Common.UserId,
  ) : [ApplicationPublic] {
    applications.filter(func(a : Application) : Bool { Principal.equal(a.seekerId, seekerId) })
      .map<Application, ApplicationPublic>(toPublic)
      .toArray();
  };

  public func getByJob(
    applications : List.List<Application>,
    jobId : Common.JobId,
  ) : [ApplicationPublic] {
    applications.filter(func(a : Application) : Bool { a.jobId == jobId })
      .map<Application, ApplicationPublic>(toPublic)
      .toArray();
  };

  public func updateStatus(
    applications : List.List<Application>,
    id : Common.ApplicationId,
    employerId : Common.UserId,
    req : UpdateApplicationRequest,
    jobEmployerMap : List.List<{ jobId : Common.JobId; employerId : Common.UserId }>,
  ) : ?ApplicationPublic {
    switch (applications.find(func(a : Application) : Bool { a.id == id })) {
      case (?app) {
        // Verify the employer owns the job this application is for
        let owns = switch (jobEmployerMap.find(func(j : { jobId : Common.JobId; employerId : Common.UserId }) : Bool {
          j.jobId == app.jobId and Principal.equal(j.employerId, employerId)
        })) {
          case (?_) true;
          case null false;
        };
        if (not owns) { return null };
        switch (req.status) { case (?s) { app.status := s }; case null {} };
        switch (req.notes) { case (?n) { app.notes := n }; case null {} };
        app.updatedAt := Time.now();
        ?toPublic(app);
      };
      case null null;
    };
  };

  public func saveJob(
    savedJobs : List.List<SavedJob>,
    seekerId : Common.UserId,
    jobId : Common.JobId,
  ) : Bool {
    // Idempotent: don't add duplicate
    let alreadySaved = switch (savedJobs.find(func(s : SavedJob) : Bool {
      Principal.equal(s.seekerId, seekerId) and s.jobId == jobId
    })) {
      case (?_) true;
      case null false;
    };
    if (alreadySaved) { return false };
    savedJobs.add({ seekerId; jobId; savedAt = Time.now() });
    true;
  };

  public func unsaveJob(
    savedJobs : List.List<SavedJob>,
    seekerId : Common.UserId,
    jobId : Common.JobId,
  ) : Bool {
    let idx = savedJobs.findIndex(func(s : SavedJob) : Bool {
      Principal.equal(s.seekerId, seekerId) and s.jobId == jobId
    });
    switch (idx) {
      case (?i) {
        // Remove by replacing with last element then truncating
        let size = savedJobs.size();
        if (size > 1) {
          let last = savedJobs.at(size - 1);
          savedJobs.put(i, last);
        };
        savedJobs.truncate(size - 1);
        true;
      };
      case null false;
    };
  };

  public func getSavedJobs(
    savedJobs : List.List<SavedJob>,
    seekerId : Common.UserId,
  ) : [SavedJob] {
    savedJobs.filter(func(s : SavedJob) : Bool { Principal.equal(s.seekerId, seekerId) })
      .toArray();
  };

  func statusToText(s : Common.ApplicationStatus) : Text {
    switch (s) {
      case (#Applied) "Applied";
      case (#Reviewed) "Reviewed";
      case (#Interviewed) "Interviewed";
      case (#Offered) "Offered";
      case (#Hired) "Hired";
      case (#Rejected) "Rejected";
    };
  };

  public func computeAdminStats(
    totalUsers : Nat,
    applications : List.List<Application>,
    jobs : List.List<{ id : Common.JobId }>,
  ) : AdminStats {
    let allStatuses : [Common.ApplicationStatus] = [#Applied, #Reviewed, #Interviewed, #Offered, #Hired, #Rejected];
    let byStatus : [(Text, Nat)] = allStatuses.map<Common.ApplicationStatus, (Text, Nat)>(func(s) {
      let count = applications.filter(func(a : Application) : Bool { a.status == s }).size();
      (statusToText(s), count);
    });
    {
      totalUsers;
      totalJobs = jobs.size();
      totalApplications = applications.size();
      applicationsByStatus = byStatus;
    };
  };
};
