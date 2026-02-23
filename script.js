// ===============================
//  Job Array (8 Total Jobs)
// ===============================
const jobs = [
  {
    id: 1,
    companyName: "Mobile First Corp",
    position: "React Native Developer",
    location: "Remote",
    type: "Full-time",
    salary: "$130,000 - $175,000",
    description: "Build cross-platform mobile applications used by millions worldwide.",
    status: "All"
  },
  {
    id: 2,
    companyName: "WebFlow Agency",
    position: "Web Designer & Developer",
    location: "Los Angeles, CA",
    type: "Part-time",
    salary: "$80,000 - $120,000",
    description: "Design and develop high-quality websites for modern businesses.",
    status: "All"
  },
  {
    id: 3,
    companyName: "TechNova Ltd",
    position: "Frontend Developer",
    location: "New York, NY",
    type: "Full-time",
    salary: "$100,000 - $140,000",
    description: "Develop responsive UI using modern JavaScript frameworks.",
    status: "All"
  },
  {
    id: 4,
    companyName: "CloudNet Solutions",
    position: "Backend Engineer",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$110,000 - $150,000",
    description: "Build scalable server-side applications and APIs.",
    status: "All"
  },
  {
    id: 5,
    companyName: "DataBridge Inc",
    position: "Data Analyst",
    location: "Chicago, IL",
    type: "Contract",
    salary: "$70,000 - $95,000",
    description: "Analyze and interpret complex datasets for business insights.",
    status: "All"
  },
  {
    id: 6,
    companyName: "CyberCore",
    position: "Cybersecurity Specialist",
    location: "Remote",
    type: "Full-time",
    salary: "$120,000 - $160,000",
    description: "Protect systems and networks from digital threats.",
    status: "All"
  },
  {
    id: 7,
    companyName: "AppWorks Studio",
    position: "UI/UX Designer",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$90,000 - $115,000",
    description: "Design intuitive and engaging digital experiences.",
    status: "All"
  },
  {
    id: 8,
    companyName: "NextGen Systems",
    position: "Full Stack Developer",
    location: "Boston, MA",
    type: "Full-time",
    salary: "$115,000 - $150,000",
    description: "Work across frontend and backend technologies.",
    status: "All"
  }
];

// ===============================
//  DOM Elements
// ===============================
const jobContainer = document.getElementById("jobContainer");
const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");
const jobCount = document.getElementById("jobCount");

const allTab = document.getElementById("allTab");
const interviewTab = document.getElementById("interviewTab");
const rejectedTab = document.getElementById("rejectedTab");

let currentTab = "All";

// ===============================
//  Render Jobs
// ===============================
function renderJobs(filter = "All") {

  jobContainer.innerHTML = "";

  const filteredJobs = filter === "All"
    ? jobs
    : jobs.filter(job => job.status === filter);

  

  if (filteredJobs.length === 0) {
  jobContainer.innerHTML = `
    <div class="col-span-full bg-base-100 rounded-2xl shadow p-10 text-center">

      <img src="./B13-A4-PH-Job-Tracker/jobs.png" 
           alt="No Jobs"
           class="mx-auto w-20 opacity-60 mb-4" />

      <h3 class="text-xl font-semibold">
        No jobs available
      </h3>

      <p class="text-sm opacity-70 mt-2">
        Check back soon for new job opportunities
      </p>

    </div>
  `;
  updateDashboard();
  return;
}

  filteredJobs.forEach(job => {
    const card = createCard(job);
    jobContainer.appendChild(card);
  });

  updateDashboard();
}

// ===============================
//  Create Card (UPDATED)
// ===============================
function createCard(job) {

  const div = document.createElement("div");
  div.className = "bg-base-100 p-6 rounded-2xl shadow-md";

  // ✅ Status Badge
  let statusBadge = "";
  if (job.status === "Interview") {
    statusBadge = `<span class="badge badge-success mt-2">INTERVIEW</span>`;
  } else if (job.status === "Rejected") {
    statusBadge = `<span class="badge badge-error mt-2">REJECTED</span>`;
  }

  div.innerHTML = `
    <div class="flex justify-between items-start">
      <div>
        <h3 class="text-xl font-bold">${job.companyName}</h3>
        <p class="opacity-70">${job.position}</p>
        <p class="text-sm mt-2">${job.location} • ${job.type}</p>
        <p class="text-sm font-semibold mt-1">${job.salary}</p>

        ${statusBadge}

        <p class="text-sm mt-3 opacity-80">${job.description}</p>
      </div>

      <button onclick="deleteJob(${job.id})" class="text-error">
        <i class="fas fa-trash"></i>
      </button>
    </div>

    <div class="flex gap-3 mt-4">
      <button onclick="updateStatus(${job.id}, 'Interview')" 
        class="btn btn-sm btn-success">
        Interview
      </button>

      <button onclick="updateStatus(${job.id}, 'Rejected')" 
        class="btn btn-sm btn-error">
        Rejected
      </button>
    </div>
  `;

  return div;
}

// ===============================
//  Update Status
// ===============================
function updateStatus(id, newStatus) {

  const job = jobs.find(job => job.id === id);
  if (!job) return;

  job.status = job.status === newStatus ? "All" : newStatus;

  renderJobs(currentTab);
}

// ===============================
//  Delete Job
// ===============================
function deleteJob(id) {

  const index = jobs.findIndex(job => job.id === id);

  if (index !== -1) {
    jobs.splice(index, 1);
  }

  renderJobs(currentTab);
}

// ===============================
//  Update Dashboard
// ===============================
function updateDashboard() {

  totalCount.innerText = jobs.length;

  const interviewJobs = jobs.filter(job => job.status === "Interview");
  const rejectedJobs = jobs.filter(job => job.status === "Rejected");

  interviewCount.innerText = interviewJobs.length;
  rejectedCount.innerText = rejectedJobs.length;

  if (currentTab === "All") {
    jobCount.innerText = `${jobs.length} jobs`;
  } else if (currentTab === "Interview") {
    jobCount.innerText = `${interviewJobs.length} jobs`;
  } else {
    jobCount.innerText = `${rejectedJobs.length} jobs`;
  }
}

// ===============================
//  Tab System
// ===============================
allTab.addEventListener("click", () => {
  currentTab = "All";
  setActiveTab(allTab);
  renderJobs("All");
});

interviewTab.addEventListener("click", () => {
  currentTab = "Interview";
  setActiveTab(interviewTab);
  renderJobs("Interview");
});

rejectedTab.addEventListener("click", () => {
  currentTab = "Rejected";
  setActiveTab(rejectedTab);
  renderJobs("Rejected");
});

function setActiveTab(activeButton) {

  [allTab, interviewTab, rejectedTab].forEach(tab => {
    tab.classList.remove("btn-primary");
    tab.classList.add("btn-outline");
  });

  activeButton.classList.remove("btn-outline");
  activeButton.classList.add("btn-primary");
}

// ===============================
//  Initialize
// ===============================
renderJobs();