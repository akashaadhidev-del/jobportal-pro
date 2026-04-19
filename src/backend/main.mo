import ProfileTypes "types/profiles";
import JobTypes "types/jobs";
import UserLib "lib/users";
import JobLib "lib/jobs";
import AppLib "lib/applications";
import ProfileLib "lib/profiles";
import UsersMixin "mixins/users-api";
import ProfilesMixin "mixins/profiles-api";
import JobsMixin "mixins/jobs-api";
import AppsMixin "mixins/applications-api";
import List "mo:core/List";
import Map "mo:core/Map";

actor {
  // --- Stable state ---
  let users = List.empty<UserLib.User>();
  let seekerProfiles = Map.empty<ProfileTypes.UserId, ProfileLib.SeekerProfile>();
  let employerProfiles = Map.empty<ProfileTypes.UserId, ProfileLib.EmployerProfile>();
  let jobs = List.empty<JobLib.Job>();
  let applications = List.empty<AppLib.Application>();
  let savedJobs = List.empty<AppLib.SavedJob>();
  let categories = List.empty<JobTypes.Category>();

  // Seed job data on first load — returns next available job id (startId + 20)
  let seedEndId = JobLib.seedJobs(jobs, 1);

  // Seed categories
  do {
    let cats = ["Engineering", "Data Science", "Product", "Design", "Management", "Research", "Marketing", "Sales"];
    var i = 0;
    for (name in cats.vals()) {
      categories.add({ id = i; name });
      i += 1;
    };
  };

  // --- Mixin composition ---
  // nextJobId starts after the 20 seeded jobs so new employer jobs get unique IDs
  include UsersMixin(users);
  include ProfilesMixin(users, seekerProfiles, employerProfiles);
  include JobsMixin(users, jobs, seedEndId, categories);
  include AppsMixin(users, jobs, applications, savedJobs, 1);
};
