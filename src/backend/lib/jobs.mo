import Types "../types/jobs";
import Common "../types/common";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Principal "mo:core/Principal";

module {
  public type Job = Types.Job;
  public type JobPublic = Types.JobPublic;
  public type Category = Types.Category;
  public type CreateJobRequest = Types.CreateJobRequest;
  public type UpdateJobRequest = Types.UpdateJobRequest;
  public type JobFilter = Types.JobFilter;

  public func toPublic(self : Job) : JobPublic {
    {
      id = self.id;
      employerId = self.employerId;
      title = self.title;
      description = self.description;
      company = self.company;
      companyLogo = self.companyLogo;
      location = self.location;
      salaryMin = self.salaryMin;
      salaryMax = self.salaryMax;
      category = self.category;
      jobType = self.jobType;
      status = self.status;
      postedAt = self.postedAt;
    };
  };

  public func create(
    jobs : List.List<Job>,
    nextId : Nat,
    employerId : Common.UserId,
    req : CreateJobRequest,
  ) : JobPublic {
    let job : Job = {
      id = nextId;
      employerId;
      var title = req.title;
      var description = req.description;
      var company = req.company;
      var companyLogo = req.companyLogo;
      var location = req.location;
      var salaryMin = req.salaryMin;
      var salaryMax = req.salaryMax;
      var category = req.category;
      var jobType = req.jobType;
      var status = #Active;
      postedAt = Time.now();
    };
    jobs.add(job);
    toPublic(job);
  };

  public func getById(
    jobs : List.List<Job>,
    id : Common.JobId,
  ) : ?JobPublic {
    switch (jobs.find(func(j : Job) : Bool { j.id == id })) {
      case (?j) ?toPublic(j);
      case null null;
    };
  };

  public func getByEmployer(
    jobs : List.List<Job>,
    employerId : Common.UserId,
  ) : [JobPublic] {
    jobs.filter(func(j : Job) : Bool { Principal.equal(j.employerId, employerId) })
      .map<Job, JobPublic>(toPublic)
      .toArray();
  };

  func matchesFilter(j : Job, filter : JobFilter) : Bool {
    let categoryMatch = switch (filter.category) {
      case (?cat) { j.category == cat };
      case null true;
    };
    let typeMatch = switch (filter.jobType) {
      case (?jt) { j.jobType == jt };
      case null true;
    };
    let locationMatch = switch (filter.location) {
      case (?loc) {
        let jLocLower = j.location.toLower();
        let locLower = loc.toLower();
        jLocLower.contains(#text locLower);
      };
      case null true;
    };
    let textMatch = switch (filter.searchText) {
      case (?q) {
        let qLower = q.toLower();
        let titleMatch = j.title.toLower().contains(#text qLower);
        let descMatch = j.description.toLower().contains(#text qLower);
        let compMatch = j.company.toLower().contains(#text qLower);
        titleMatch or descMatch or compMatch;
      };
      case null true;
    };
    let statusMatch = switch (filter.status) {
      case (?s) { j.status == s };
      case null true;
    };
    categoryMatch and typeMatch and locationMatch and textMatch and statusMatch;
  };

  public func search(
    jobs : List.List<Job>,
    filter : JobFilter,
  ) : [JobPublic] {
    jobs.filter(func(j : Job) : Bool { matchesFilter(j, filter) })
      .map<Job, JobPublic>(toPublic)
      .toArray();
  };

  public func update(
    jobs : List.List<Job>,
    id : Common.JobId,
    employerId : Common.UserId,
    req : UpdateJobRequest,
  ) : ?JobPublic {
    switch (jobs.find(func(j : Job) : Bool { j.id == id and Principal.equal(j.employerId, employerId) })) {
      case (?j) {
        switch (req.title) { case (?t) { j.title := t }; case null {} };
        switch (req.description) { case (?d) { j.description := d }; case null {} };
        switch (req.location) { case (?l) { j.location := l }; case null {} };
        switch (req.salaryMin) { case (?s) { j.salaryMin := s }; case null {} };
        switch (req.salaryMax) { case (?s) { j.salaryMax := s }; case null {} };
        switch (req.category) { case (?c) { j.category := c }; case null {} };
        switch (req.jobType) { case (?t) { j.jobType := t }; case null {} };
        switch (req.status) { case (?s) { j.status := s }; case null {} };
        ?toPublic(j);
      };
      case null null;
    };
  };

  public func close(
    jobs : List.List<Job>,
    id : Common.JobId,
    employerId : Common.UserId,
  ) : Bool {
    switch (jobs.find(func(j : Job) : Bool { j.id == id and Principal.equal(j.employerId, employerId) })) {
      case (?j) { j.status := #Closed; true };
      case null false;
    };
  };

  public func getActiveJobs(jobs : List.List<Job>) : [JobPublic] {
    jobs.filter(func(j : Job) : Bool { j.status == #Active })
      .map<Job, JobPublic>(toPublic)
      .toArray();
  };

  public func seedJobs(
    jobs : List.List<Job>,
    startId : Nat,
  ) : Nat {
    let now = Time.now();
    let seedData : [(Text, Text, Text, Text, Text, Nat, Nat, Text, Common.JobType)] = [
      // (title, description, company, logo, location, salaryMin, salaryMax, category, jobType)
      ("Senior Software Engineer", "Join Google's core infrastructure team to build systems that power billions of users. You'll work on large-scale distributed systems, improve reliability, and mentor junior engineers.", "Google", "https://logo.clearbit.com/google.com", "Mountain View, CA", 180000, 250000, "Engineering", #FullTime),
      ("Staff Machine Learning Engineer", "Lead ML initiatives for Google Search and Google Assistant. Design and implement state-of-the-art ML models for natural language understanding.", "Google", "https://logo.clearbit.com/google.com", "Remote", 200000, 280000, "Data Science", #Remote),
      ("Product Manager, Ads Platform", "Define product strategy for Meta's advertising platform serving millions of businesses worldwide. Drive growth through data-informed decisions.", "Meta", "https://logo.clearbit.com/meta.com", "Menlo Park, CA", 170000, 230000, "Product", #FullTime),
      ("Full Stack Engineer, Instagram", "Build and scale features for Instagram's 2 billion monthly active users. Work across the stack with React, GraphQL, and Python/Django.", "Meta", "https://logo.clearbit.com/meta.com", "Remote", 160000, 220000, "Engineering", #Remote),
      ("Principal Software Engineer, Azure", "Architect cloud-native solutions on Microsoft Azure. Lead technical design for enterprise customers and drive platform evolution.", "Microsoft", "https://logo.clearbit.com/microsoft.com", "Redmond, WA", 190000, 270000, "Engineering", #FullTime),
      ("Senior Data Scientist, Bing", "Apply advanced analytics and machine learning to improve search relevance for hundreds of millions of users. Work with petabyte-scale datasets.", "Microsoft", "https://logo.clearbit.com/microsoft.com", "Remote", 160000, 220000, "Data Science", #Remote),
      ("Software Development Engineer, AWS", "Build and maintain critical AWS infrastructure services. Design for massive scale, high availability, and security.", "Amazon", "https://logo.clearbit.com/amazon.com", "Seattle, WA", 170000, 240000, "Engineering", #FullTime),
      ("Technical Program Manager, Alexa", "Drive cross-functional programs for Amazon's voice AI platform. Coordinate engineering, product, and science teams to deliver customer features.", "Amazon", "https://logo.clearbit.com/amazon.com", "Seattle, WA", 150000, 210000, "Management", #FullTime),
      ("iOS Engineer, Core Experience", "Build next-generation iOS features used by hundreds of millions of iPhone users. Collaborate with world-class designers on delightful user experiences.", "Apple", "https://logo.clearbit.com/apple.com", "Cupertino, CA", 175000, 250000, "Engineering", #FullTime),
      ("Machine Learning Researcher, Siri", "Research and develop cutting-edge ML models for natural language understanding in Apple's intelligent assistant.", "Apple", "https://logo.clearbit.com/apple.com", "Cupertino, CA", 185000, 260000, "Research", #FullTime),
      ("Senior Backend Engineer, Streaming", "Scale Netflix's streaming infrastructure to deliver flawless video to 260 million subscribers worldwide. Work on distributed systems and real-time processing.", "Netflix", "https://logo.clearbit.com/netflix.com", "Los Gatos, CA", 180000, 260000, "Engineering", #FullTime),
      ("Data Engineer, Analytics Platform", "Build the data pipelines that power Netflix's content recommendations and business intelligence. Work with Spark, Flink, and AWS.", "Netflix", "https://logo.clearbit.com/netflix.com", "Remote", 155000, 215000, "Data Science", #Remote),
      ("Backend Engineer, Personalization", "Build Spotify's recommendation engine that serves personalized music to 600 million users. Work with real-time ML serving and large-scale data.", "Spotify", "https://logo.clearbit.com/spotify.com", "New York, NY", 160000, 220000, "Engineering", #FullTime),
      ("Android Engineer, Podcast Platform", "Develop Spotify's Android app features for podcast discovery and playback. Ship code to hundreds of millions of active users.", "Spotify", "https://logo.clearbit.com/spotify.com", "Remote", 145000, 205000, "Engineering", #Remote),
      ("Software Engineer, Trust & Safety", "Protect Airbnb's community of 150 million users by building fraud detection, identity verification, and policy enforcement systems.", "Airbnb", "https://logo.clearbit.com/airbnb.com", "San Francisco, CA", 165000, 225000, "Engineering", #FullTime),
      ("Senior Product Designer, Host Experience", "Design intuitive experiences for Airbnb hosts managing their listings. Conduct user research and create high-fidelity prototypes.", "Airbnb", "https://logo.clearbit.com/airbnb.com", "Remote", 140000, 200000, "Design", #Remote),
      ("Senior Software Engineer, Maps", "Build real-time mapping and navigation features for Uber's driver and rider apps. Work with geospatial data at global scale.", "Uber", "https://logo.clearbit.com/uber.com", "San Francisco, CA", 170000, 235000, "Engineering", #FullTime),
      ("Data Scientist, Pricing", "Develop dynamic pricing models for Uber's marketplace that balance supply and demand across thousands of cities.", "Uber", "https://logo.clearbit.com/uber.com", "Remote", 150000, 210000, "Data Science", #Remote),
      ("Software Engineer, Payment Infrastructure", "Build the payment systems that process billions of dollars in transactions for millions of Stripe users worldwide.", "Stripe", "https://logo.clearbit.com/stripe.com", "San Francisco, CA", 175000, 245000, "Engineering", #FullTime),
      ("Developer Relations Engineer", "Help developers succeed with Stripe's APIs by creating tutorials, sample code, and technical content. Engage with the global developer community.", "Stripe", "https://logo.clearbit.com/stripe.com", "Remote", 145000, 200000, "Engineering", #Remote),
    ];

    var id = startId;
    for ((title, description, company, logo, location, salMin, salMax, category, jobType) in seedData.vals()) {
      let job : Job = {
        id;
        employerId = Principal.fromText("aaaaa-aa");
        var title;
        var description;
        var company;
        var companyLogo = logo;
        var location;
        var salaryMin = salMin;
        var salaryMax = salMax;
        var category;
        var jobType;
        var status = #Active;
        postedAt = now;
      };
      jobs.add(job);
      id += 1;
    };
    id;
  };
};
