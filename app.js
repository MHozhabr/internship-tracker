// Internship Tracker
// Simple vanilla JavaScript app. Data is saved in localStorage.
// The starting list below is demo data with made up companies.

const STORAGE_KEY = "internship-tracker-demo-v1";

const demoData = [
  {
    id: 1,
    company: "Example Oy",
    role: "Supply Chain Trainee",
    location: "Helsinki",
    deadline: "2027-02-14",
    applied: "2026-12-10",
    status: "Applied",
    salary: "2400 EUR / month",
    notes: "Demo entry. Sent CV and cover letter."
  },
  {
    id: 2,
    company: "Sample Logistics Ab",
    role: "Data Analyst Intern",
    location: "Espoo",
    deadline: "2027-02-07",
    applied: "",
    status: "To prepare",
    salary: "",
    notes: "Demo entry. Tailor CV for Excel and Power BI."
  },
  {
    id: 3,
    company: "Demo Retail Group",
    role: "Procurement Trainee",
    location: "Vantaa",
    deadline: "2027-01-31",
    applied: "2026-12-05",
    status: "Interview",
    salary: "2300 EUR / month",
    notes: "Demo entry. Prepare examples from coursework."
  },
  {
    id: 4,
    company: "Test Manufacturing Oy",
    role: "Operations Intern",
    location: "Helsinki",
    deadline: "2026-12-20",
    applied: "2026-11-28",
    status: "Rejected",
    salary: "",
    notes: "Demo entry. Ask for feedback and move on."
  }
];

let applications = load();

const listEl = document.getElementById("list");
const emptyEl = document.getElementById("empty");
const statsEl = document.getElementById("stats");
const searchEl = document.getElementById("search");
const filterEl = document.getElementById("filter");
const formEl = document.getElementById("form");

function load() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn("Could not read saved data, using demo data.", error);
  }
  return [...demoData];
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text || "";
  return div.innerHTML;
}

function renderStats() {
  const count = (status) => applications.filter((a) => a.status === status).length;
  const stats = [
    ["Total", applications.length],
    ["To prepare", count("To prepare")],
    ["Applied", count("Applied")],
    ["Interviews", count("Interview")],
    ["Offers", count("Offer")]
  ];
  statsEl.innerHTML = stats
    .map(([label, value]) => `<div class="stat"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
}

function visibleApplications() {
  const query = searchEl.value.trim().toLowerCase();
  const status = filterEl.value;
  return applications.filter((a) => {
    const matchesSearch =
      !query ||
      a.company.toLowerCase().includes(query) ||
      a.role.toLowerCase().includes(query);
    const matchesStatus = status === "all" || a.status === status;
    return matchesSearch && matchesStatus;
  });
}

function render() {
  renderStats();
  const items = visibleApplications();
  emptyEl.hidden = items.length > 0;

  listEl.innerHTML = items
    .map((a) => `
      <article class="card">
        <h3>${escapeHtml(a.company)} <span class="badge">${escapeHtml(a.status)}</span></h3>
        <p class="role">${escapeHtml(a.role)}</p>
        ${a.location ? `<p>Location: ${escapeHtml(a.location)}</p>` : ""}
        ${a.deadline ? `<p>Deadline: ${escapeHtml(a.deadline)}</p>` : ""}
        ${a.applied ? `<p>Applied: ${escapeHtml(a.applied)}</p>` : ""}
        ${a.salary ? `<p>Salary: ${escapeHtml(a.salary)}</p>` : ""}
        ${a.notes ? `<p>${escapeHtml(a.notes)}</p>` : ""}
        <div class="cardButtons">
          <button type="button" class="secondary" data-edit="${a.id}">Edit</button>
          <button type="button" class="danger" data-delete="${a.id}">Delete</button>
        </div>
      </article>`)
    .join("");
}

function readForm() {
  return {
    company: document.getElementById("company").value.trim(),
    role: document.getElementById("role").value.trim(),
    location: document.getElementById("location").value.trim(),
    deadline: document.getElementById("deadline").value,
    applied: document.getElementById("applied").value,
    status: document.getElementById("status").value,
    salary: document.getElementById("salary").value.trim(),
    notes: document.getElementById("notes").value.trim()
  };
}

function fillForm(a) {
  document.getElementById("editId").value = a.id;
  document.getElementById("company").value = a.company;
  document.getElementById("role").value = a.role;
  document.getElementById("location").value = a.location;
  document.getElementById("deadline").value = a.deadline;
  document.getElementById("applied").value = a.applied;
  document.getElementById("status").value = a.status;
  document.getElementById("salary").value = a.salary;
  document.getElementById("notes").value = a.notes;
  document.getElementById("formTitle").textContent = "Edit application";
  document.getElementById("saveBtn").textContent = "Save changes";
  document.getElementById("cancelBtn").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  formEl.reset();
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent = "Add application";
  document.getElementById("saveBtn").textContent = "Add";
  document.getElementById("cancelBtn").hidden = true;
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = readForm();
  const editId = document.getElementById("editId").value;

  if (editId) {
    applications = applications.map((a) =>
      a.id === Number(editId) ? { ...a, ...data } : a
    );
  } else {
    applications.unshift({ id: Date.now(), ...data });
  }

  save();
  resetForm();
  render();
});

listEl.addEventListener("click", (event) => {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const found = applications.find((a) => a.id === Number(editId));
    if (found) fillForm(found);
  }

  if (deleteId) {
    const found = applications.find((a) => a.id === Number(deleteId));
    if (found && confirm(`Delete ${found.company} - ${found.role}?`)) {
      applications = applications.filter((a) => a.id !== Number(deleteId));
      save();
      render();
    }
  }
});

document.getElementById("cancelBtn").addEventListener("click", resetForm);
searchEl.addEventListener("input", render);
filterEl.addEventListener("change", render);

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset back to the demo data?")) {
    applications = [...demoData];
    save();
    resetForm();
    render();
  }
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const header = ["Company", "Role", "Location", "Deadline", "Applied", "Status", "Salary", "Notes"];
  const rows = applications.map((a) =>
    [a.company, a.role, a.location, a.deadline, a.applied, a.status, a.salary, a.notes]
      .map((value) => `"${String(value || "").replaceAll('"', '""')}"`)
      .join(",")
  );
  const csv = [header.join(","), ...rows].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "internship-tracker.csv";
  link.click();
  URL.revokeObjectURL(url);
});

render();
