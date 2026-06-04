const agents = [
  { id: "literature", name: "Literature Agent", idle: "Ready to summarize prior work and knowledge gaps." },
  { id: "budget", name: "Budget Agent", idle: "Ready to estimate personnel, equipment, travel, and F&A." },
  { id: "narrative", name: "Narrative Agent", idle: "Ready to draft aims, significance, innovation, and approach." },
  { id: "compliance", name: "Compliance Agent", idle: "Ready to check section requirements and submission risks." },
  { id: "editing", name: "Editing Agent", idle: "Ready to polish tone, consistency, and clarity." }
];

const defaultProject = {
  id: crypto.randomUUID(),
  title: "Neural Plasticity in Post-Stroke Recovery",
  topic: "A translational study of neuromodulation, motor learning, and functional recovery after ischemic stroke.",
  agency: "NIH",
  mechanism: "R01",
  progress: 64,
  status: "On Track",
  document: "",
  budget: [
    { category: "Personnel", item: "PI effort and project manager", amount: 145000, justification: "Leadership, coordination, and sponsor reporting." },
    { category: "Equipment", item: "Neuroimaging analysis workstation", amount: 28000, justification: "High-throughput analysis of imaging and behavioral datasets." },
    { category: "Supplies", item: "Participant materials and lab supplies", amount: 18500, justification: "Study visits, consent materials, and intervention supplies." },
    { category: "Indirect", item: "Institutional F&A", amount: 97000, justification: "Calculated from direct costs using institutional policy." }
  ],
  compliance: [],
  logs: []
};

const state = {
  projects: [],
  selectedId: null,
  agentStatus: Object.fromEntries(agents.map((agent) => [agent.id, "idle"]))
};

const els = {
  navItems: document.querySelectorAll(".nav-item"),
  views: document.querySelectorAll(".view"),
  projectList: document.getElementById("projectList"),
  logFeed: document.getElementById("logFeed"),
  selectedProjectLabel: document.getElementById("selectedProjectLabel"),
  statActive: document.getElementById("statActive"),
  statCompliance: document.getElementById("statCompliance"),
  statBudget: document.getElementById("statBudget"),
  statProgress: document.getElementById("statProgress"),
  agentGrid: document.getElementById("agentGrid"),
  documentEditor: document.getElementById("documentEditor"),
  budgetBody: document.getElementById("budgetBody"),
  complianceList: document.getElementById("complianceList"),
  activeAgentName: document.getElementById("activeAgentName"),
  activeAgentText: document.getElementById("activeAgentText"),
  overallMeter: document.getElementById("overallMeter"),
  projectDialog: document.getElementById("projectDialog"),
  projectForm: document.getElementById("projectForm")
};

function selectedProject() {
  return state.projects.find((project) => project.id === state.selectedId) || null;
}

function loadState() {
  const saved = localStorage.getItem("researchGrantAiState");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed.projects) && typeof parsed.selectedId === "string") {
        state.projects = parsed.projects;
        state.selectedId = parsed.selectedId;
        return;
      }
    } catch {
      localStorage.removeItem("researchGrantAiState");
    }
  }
  defaultProject.document = generateDocument(defaultProject);
  defaultProject.compliance = checkCompliance(defaultProject);
  defaultProject.logs = ["Workspace initialized with secure local-only demo data."];
  state.projects = [defaultProject];
  state.selectedId = defaultProject.id;
}

function saveState() {
  localStorage.setItem(
    "researchGrantAiState",
    JSON.stringify({ projects: state.projects, selectedId: state.selectedId })
  );
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    Number(value) || 0
  );
}

function nowStamp() {
  return new Date().toLocaleTimeString("en-GB", { hour12: false });
}

function addLog(message) {
  const project = selectedProject();
  if (!project) return;
  project.logs.unshift(`[${nowStamp()}] ${message}`);
  project.logs = project.logs.slice(0, 80);
  saveState();
  renderLogs();
}

function completion(project) {
  const sectionScore = ["Specific Aims", "Significance", "Innovation", "Approach"].filter((section) =>
    project.document.includes(section)
  ).length;
  const complianceScore = project.compliance.length
    ? project.compliance.filter((item) => item.status === "pass").length / project.compliance.length
    : 0;
  const budgetScore = project.budget.length >= 3 ? 1 : 0.5;
  return Math.round(((sectionScore / 4) * 0.45 + complianceScore * 0.35 + budgetScore * 0.2) * 100);
}

function compliancePercent(project) {
  if (!project.compliance.length) return 0;
  return Math.round((project.compliance.filter((item) => item.status === "pass").length / project.compliance.length) * 100);
}

function totalBudget(project) {
  return project.budget.reduce((sum, item) => sum + (Number(item.amount) || 0), 0);
}

function switchView(viewId) {
  els.views.forEach((view) => view.classList.toggle("active", view.id === viewId));
  els.navItems.forEach((item) => item.classList.toggle("active", item.dataset.view === viewId));
}

function renderAll() {
  renderProjects();
  renderStats();
  renderAgents();
  renderDocument();
  renderBudget();
  renderCompliance();
  renderLogs();
  renderActiveAgent();
}

function renderProjects() {
  const project = selectedProject();
  els.selectedProjectLabel.textContent = project ? project.title : "No project selected";
  els.projectList.innerHTML = "";
  state.projects.forEach((item) => {
    const card = document.createElement("article");
    card.className = `project-card${item.id === state.selectedId ? " active" : ""}`;
    const percent = completion(item);
    card.innerHTML = `
      <div class="ring"><span>${percent}%</span></div>
      <div>
        <div class="tag-row">
          <span class="tag"></span>
          <span class="tag ${compliancePercent(item) >= 80 ? "good" : "warn"}"></span>
        </div>
        <h3></h3>
        <p></p>
      </div>
      <button class="secondary-btn" type="button">Open</button>
    `;
    card.querySelectorAll(".tag")[0].textContent = `${item.agency} ${item.mechanism}`;
    card.querySelectorAll(".tag")[1].textContent = item.status;
    card.querySelector("h3").textContent = item.title;
    card.querySelector("p").textContent = item.topic;
    card.querySelector("button").addEventListener("click", () => {
      state.selectedId = item.id;
      saveState();
      renderAll();
      switchView("pipeline");
    });
    els.projectList.appendChild(card);
  });
}

function renderStats() {
  const project = selectedProject();
  els.statActive.textContent = String(state.projects.length);
  els.statCompliance.textContent = project ? `${compliancePercent(project)}%` : "0%";
  els.statBudget.textContent = project ? money(totalBudget(project)) : "$0";
  els.statProgress.textContent = project ? `${completion(project)}%` : "0%";
  els.overallMeter.value = project ? completion(project) : 0;
}

function renderAgents() {
  const project = selectedProject();
  els.agentGrid.innerHTML = "";
  agents.forEach((agent) => {
    const status = state.agentStatus[agent.id];
    const card = document.createElement("article");
    card.className = `agent-card ${status}`;
    const summary = project?.agentOutputs?.[agent.id] || agent.idle;
    card.innerHTML = `<strong></strong><p></p>`;
    card.querySelector("strong").textContent = `${agent.name} · ${status.toUpperCase()}`;
    card.querySelector("p").textContent = summary;
    els.agentGrid.appendChild(card);
  });
}

function renderDocument() {
  const project = selectedProject();
  els.documentEditor.value = project ? project.document : "";
}

function renderBudget() {
  const project = selectedProject();
  els.budgetBody.innerHTML = "";
  if (!project) return;
  project.budget.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><input aria-label="Budget category"></td>
      <td><input aria-label="Budget item"></td>
      <td><input class="amount" aria-label="Budget amount" inputmode="decimal"></td>
      <td><input aria-label="Budget justification"></td>
      <td><button class="icon-button" type="button" aria-label="Remove budget line">×</button></td>
    `;
    const inputs = row.querySelectorAll("input");
    inputs[0].value = item.category;
    inputs[1].value = item.item;
    inputs[2].value = String(item.amount);
    inputs[3].value = item.justification;
    inputs.forEach((input, inputIndex) => {
      input.addEventListener("change", () => {
        const keys = ["category", "item", "amount", "justification"];
        project.budget[index][keys[inputIndex]] = inputIndex === 2 ? Number(input.value.replace(/[^0-9.]/g, "")) : input.value.slice(0, 240);
        project.compliance = checkCompliance(project);
        saveState();
        renderStats();
        renderCompliance();
      });
    });
    row.querySelector("button").addEventListener("click", () => {
      project.budget.splice(index, 1);
      project.compliance = checkCompliance(project);
      saveState();
      renderAll();
    });
    els.budgetBody.appendChild(row);
  });
}

function renderCompliance() {
  const project = selectedProject();
  els.complianceList.innerHTML = "";
  if (!project) return;
  project.compliance.forEach((item) => {
    const node = document.createElement("article");
    node.className = "compliance-item";
    node.innerHTML = `
      <button type="button">
        <span class="compliance-title">
          <span></span>
          <span></span>
        </span>
        <p></p>
      </button>
      <p class="fix"></p>
    `;
    const statusClass = item.status === "pass" ? "status-pass" : item.status === "warn" ? "status-warn" : "status-fail";
    node.querySelector(".compliance-title span:first-child").textContent = item.rule;
    node.querySelector(".compliance-title span:last-child").className = statusClass;
    node.querySelector(".compliance-title span:last-child").textContent =
      item.status === "pass" ? "PASS" : item.status === "warn" ? "REVIEW" : "FIX";
    node.querySelector("button p").textContent = item.message;
    node.querySelector(".fix").textContent = item.fix;
    node.querySelector("button").addEventListener("click", () => node.classList.toggle("open"));
    els.complianceList.appendChild(node);
  });
}

function renderLogs() {
  const project = selectedProject();
  els.logFeed.innerHTML = "";
  const logs = project?.logs?.length ? project.logs : ["No logs yet. Run the pipeline to generate agent activity."];
  logs.forEach((line) => {
    const node = document.createElement("div");
    node.textContent = line;
    els.logFeed.appendChild(node);
  });
}

function renderActiveAgent() {
  const running = agents.find((agent) => state.agentStatus[agent.id] === "running");
  const doneCount = Object.values(state.agentStatus).filter((status) => status === "done").length;
  els.activeAgentName.textContent = running ? running.name : doneCount ? "Pipeline Complete" : "Idle";
  els.activeAgentText.textContent = running ? "Processing the selected grant project." : "Local workspace ready.";
}

function generateDocument(project) {
  return [
    `${project.title}`,
    "",
    `Funding Mechanism: ${project.agency} ${project.mechanism}`,
    "",
    "Specific Aims",
    `This proposal will investigate ${project.topic} The central hypothesis is that a targeted, measurable intervention can improve outcomes while producing reusable scientific evidence for future studies.`,
    "",
    "Significance",
    "The project addresses a high-impact gap in the current research landscape. It connects mechanistic insight with practical implementation and defines outcomes that are meaningful to investigators, participants, and funding reviewers.",
    "",
    "Innovation",
    "The work combines literature-grounded rationale, structured budget planning, and compliance-aware grant development in a way that reduces preventable administrative risk.",
    "",
    "Approach",
    "Aim 1 will characterize the baseline problem and identify measurable endpoints. Aim 2 will test the proposed intervention or framework. Aim 3 will validate reproducibility, dissemination, and data management plans.",
    "",
    "Expected Outcomes",
    "The final deliverables will include peer-reviewed findings, a reusable dataset where appropriate, and a sponsor-compliant reporting package."
  ].join("\n");
}

function generateAgentOutputs(project) {
  return {
    literature: `Identified core themes for "${project.topic}": prior work, unresolved gaps, and likely citation clusters.`,
    budget: `Estimated ${money(totalBudget(project))} across ${project.budget.length} budget categories with justification text.`,
    narrative: "Drafted Specific Aims, Significance, Innovation, Approach, and Expected Outcomes sections.",
    compliance: `Checked ${project.agency} ${project.mechanism} readiness, required sections, budget completeness, and formatting risks.`,
    editing: "Improved document structure, tightened reviewer-facing language, and normalized section headings."
  };
}

function checkCompliance(project) {
  const doc = project.document || "";
  const budgetTotal = totalBudget(project);
  return [
    {
      rule: "Required narrative sections",
      status: ["Specific Aims", "Significance", "Innovation", "Approach"].every((section) => doc.includes(section)) ? "pass" : "fail",
      message: "Specific Aims, Significance, Innovation, and Approach should all be present.",
      fix: "Run the Narrative Agent or add the missing headings in the document editor."
    },
    {
      rule: "Budget justification",
      status: project.budget.every((item) => item.justification && item.justification.length >= 12) ? "pass" : "warn",
      message: "Every budget line should include a reviewer-readable justification.",
      fix: "Open Budget Builder and add concise justifications for every line item."
    },
    {
      rule: "Reasonable project budget",
      status: budgetTotal > 0 && budgetTotal < 2000000 ? "pass" : "warn",
      message: `Current total budget is ${money(budgetTotal)}.`,
      fix: "Review direct costs, indirect costs, and sponsor limits before submission."
    },
    {
      rule: "Human subjects placeholder",
      status: /human subjects|not human subjects|participants/i.test(doc) ? "pass" : "warn",
      message: "Human subjects language should be explicit when participants or samples are involved.",
      fix: "Add a Human Subjects section or state why the project is not human subjects research."
    },
    {
      rule: "Data management plan",
      status: /data management|dataset|sharing/i.test(doc) ? "pass" : "warn",
      message: "Sponsors commonly require data management or sharing language.",
      fix: "Add data management, access, privacy, and sharing commitments."
    }
  ];
}

async function runPipeline() {
  const project = selectedProject();
  if (!project) return;
  project.agentOutputs = project.agentOutputs || {};
  for (const agent of agents) {
    state.agentStatus[agent.id] = "running";
    renderAgents();
    renderActiveAgent();
    addLog(`${agent.name}: started.`);
    await new Promise((resolve) => setTimeout(resolve, 650));
    if (agent.id === "narrative" && project.document.trim().length < 200) {
      project.document = generateDocument(project);
    }
    if (agent.id === "budget" && project.budget.length === 0) {
      project.budget.push({ category: "Personnel", item: "Project staffing", amount: 125000, justification: "Core labor needed to complete the scope of work." });
    }
    project.agentOutputs = generateAgentOutputs(project);
    if (agent.id === "compliance") {
      project.compliance = checkCompliance(project);
    }
    state.agentStatus[agent.id] = "done";
    addLog(`${agent.name}: completed.`);
  }
  project.progress = completion(project);
  project.status = compliancePercent(project) >= 80 ? "On Track" : "Review Required";
  project.compliance = checkCompliance(project);
  saveState();
  renderAll();
}

function createProject(event) {
  event.preventDefault();
  const title = document.getElementById("titleInput").value.trim().slice(0, 120);
  const topic = document.getElementById("topicInput").value.trim().slice(0, 1200);
  if (!title || !topic) return;
  const project = {
    id: crypto.randomUUID(),
    title,
    topic,
    agency: document.getElementById("agencyInput").value,
    mechanism: document.getElementById("mechanismInput").value,
    progress: 0,
    status: "Draft",
    document: "",
    budget: [],
    compliance: [],
    logs: [`[${nowStamp()}] Project created.`],
    agentOutputs: {}
  };
  project.document = generateDocument(project);
  project.compliance = checkCompliance(project);
  state.projects.unshift(project);
  state.selectedId = project.id;
  saveState();
  els.projectForm.reset();
  els.projectDialog.close();
  renderAll();
  switchView("pipeline");
}

function exportDocument() {
  const project = selectedProject();
  if (!project) return;
  const blob = new Blob([project.document], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${project.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}-grant-draft.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
  addLog("Document exported as a local text file.");
}

function wireEvents() {
  els.navItems.forEach((item) => item.addEventListener("click", () => switchView(item.dataset.view)));
  document.getElementById("newProjectBtn").addEventListener("click", () => els.projectDialog.showModal());
  document.getElementById("closeDialogBtn").addEventListener("click", () => els.projectDialog.close());
  document.getElementById("cancelDialogBtn").addEventListener("click", () => els.projectDialog.close());
  document.getElementById("runPipelineBtn").addEventListener("click", runPipeline);
  document.getElementById("runComplianceBtn").addEventListener("click", () => {
    const project = selectedProject();
    if (!project) return;
    project.compliance = checkCompliance(project);
    project.status = compliancePercent(project) >= 80 ? "On Track" : "Review Required";
    addLog("Compliance Agent: manual recheck completed.");
    saveState();
    renderAll();
  });
  document.getElementById("saveDocumentBtn").addEventListener("click", () => {
    const project = selectedProject();
    if (!project) return;
    project.document = els.documentEditor.value.slice(0, 50000);
    project.compliance = checkCompliance(project);
    addLog("Document draft saved locally.");
    saveState();
    renderAll();
  });
  document.getElementById("addBudgetBtn").addEventListener("click", () => {
    const project = selectedProject();
    if (!project) return;
    project.budget.push({ category: "Personnel", item: "New line item", amount: 0, justification: "Add justification." });
    project.compliance = checkCompliance(project);
    saveState();
    renderAll();
  });
  document.getElementById("exportBtn").addEventListener("click", exportDocument);
  document.getElementById("resetBtn").addEventListener("click", () => {
    localStorage.removeItem("researchGrantAiState");
    window.location.reload();
  });
  els.projectForm.addEventListener("submit", createProject);
}

loadState();
wireEvents();
renderAll();
