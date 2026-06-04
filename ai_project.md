# AI Research Grant Writing Assistant

> An intelligent multi-agent system that automates and streamlines the research grant writing process — from literature review to final compliant submission.

---

## Project Overview

The **AI Research Grant Writing Assistant** is a full-stack, AI-powered platform designed to help researchers, academics, and institutions write winning grant proposals. It uses a pipeline of specialized AI agents, each handling a distinct phase of the grant writing process — dramatically reducing the time, effort, and expertise required to produce high-quality, compliant submissions for NIH, NSF, and other funding bodies.

---

## The Problem It Solves

Writing a research grant is one of the most time-consuming tasks in academia:
- Researchers spend **200–500 hours** per grant application on average
- Success rates for NIH R01 grants hover around **20%**, often due to formatting or compliance errors
- Most researchers lack dedicated support staff for literature synthesis, budget planning, and regulatory compliance
- Keeping up with constantly changing NIH/NSF formatting rules is a full-time job in itself

This assistant solves all of these pain points in one unified platform.

---

## System Architecture

### Multi-Agent Pipeline

The system uses a **sequential agent pipeline**, where each agent specializes in one critical task and passes its output to the next:

```
[User Input: Research Topic / Idea]
        ↓
┌─────────────────────┐
│  1. Literature Agent │  → Surveys prior work via PubMed API
└─────────────────────┘
        ↓
┌─────────────────────┐
│  2. Budget Agent     │  → Estimates costs (personnel, equipment, indirect)
└─────────────────────┘
        ↓
┌─────────────────────┐
│  3. Narrative Agent  │  → Drafts Specific Aims, Background, Significance
└─────────────────────┘
        ↓
┌─────────────────────┐
│  4. Compliance Agent │  → Checks NIH/NSF rules, page limits, required sections
└─────────────────────┘
        ↓
┌─────────────────────┐
│  5. Editing Agent    │  → Polishes language, tone, clarity, grammar
└─────────────────────┘
        ↓
[Final Submission-Ready Grant Document]
```

---

## Agent Breakdown

### Agent 1 — Literature Agent
**Purpose:** Automatically survey the existing research landscape.

**What it does:**
- Queries PubMed API with research topic keywords
- Identifies top cited papers, recent publications, and knowledge gaps
- Summarizes prior work in a structured format
- Extracts key citations for the Background section

**Output:** Annotated literature summary with citations

---

### Agent 2 — Budget Agent
**Purpose:** Generate a realistic, justifiable project budget.

**What it does:**
- Estimates personnel costs (PI, Co-I, postdocs, grad students, technicians)
- Calculates equipment, supplies, and travel costs
- Applies institutional indirect cost (F&A) rates
- Formats budget in NIH/NSF-compliant structure (modular or detailed)

**Output:** Draft budget table + budget justification narrative

---

### Agent 3 — Narrative Agent
**Purpose:** Draft the core scientific content of the proposal.

**What it does:**
- Writes **Specific Aims** page (most critical 1-page summary)
- Drafts **Research Strategy** (Significance, Innovation, Approach)
- Incorporates literature from Agent 1 and budget context from Agent 2
- Tailors language to the target funding mechanism (R01, R21, SBIR, NSF CAREER, etc.)

**Output:** Full proposal draft in structured sections

---

### Agent 4 — Compliance Agent
**Purpose:** Ensure the proposal meets all submission requirements.

**What it does:**
- Checks NIH page limits per section (e.g., 12 pages for R01 Research Strategy)
- Verifies all required sections are present (Human Subjects, Data Management Plan, etc.)
- Validates formatting: font size, margins, line spacing
- Cross-checks against NSF requirements if applicable
- Flags missing required attachments

**Output:** Compliance checklist report with warnings and fixes

---

### Agent 5 — Editing Agent
**Purpose:** Polish the final document to submission quality.

**What it does:**
- Improves sentence clarity and scientific tone
- Removes jargon where appropriate, adds persuasive framing
- Ensures consistent terminology throughout
- Strengthens the Specific Aims narrative for impact
- Final grammar and style check

**Output:** Final polished, submission-ready grant document

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React | User interface for input, progress tracking, document preview |
| **Backend API** | FastAPI (Python) | REST API layer connecting frontend to agents |
| **Agent Orchestration** | LangChain | Multi-agent pipeline management and chaining |
| **Language Models** | GPT-4o + Claude 3.5 | Narrative writing, compliance checking, editing |
| **Database** | PostgreSQL | Store user projects, drafts, agent outputs, revision history |
| **Literature Search** | PubMed API | Fetch and filter research papers |
| **Grant Discovery** | Grants.gov API | Find open funding opportunities |
| **NSF Data** | NSF API | Access NSF program requirements and award data |

### Why Two AI Models?
- **GPT-4o** is used for creative narrative generation (Narrative Agent, Editing Agent) — strong at persuasive long-form writing
- **Claude 3.5** is used for compliance checking and structured analysis (Compliance Agent, Budget Agent) — strong at rule-following and structured reasoning

---

## Key Features

### For Researchers
- **One-click literature review** — input a topic, get a formatted literature summary in minutes
- **Automatic budget builder** — answer a few questions, get a NIH-compliant budget
- **AI-drafted Specific Aims** — the hardest page to write, auto-generated as a strong first draft
- **Compliance dashboard** — real-time checklist showing what's missing or non-compliant
- **Version history** — track all edits and agent outputs across revisions

### For Institutions / Grant Offices
- **Multi-user collaboration** — PIs and grant writers work in the same document
- **Template library** — pre-built templates for R01, R21, R34, NSF CAREER, SBIR/STTR
- **Submission tracking** — monitor proposal status from draft to submission
- **Analytics dashboard** — track success rates, common compliance issues, time saved

---

## Database Schema (PostgreSQL)

```sql
-- Core tables
users            (id, name, email, institution, role)
projects         (id, user_id, title, funding_agency, mechanism, status, created_at)
agent_outputs    (id, project_id, agent_name, output_text, version, created_at)
documents        (id, project_id, section_name, content, is_final, updated_at)
compliance_logs  (id, project_id, rule_name, status, message, checked_at)
budgets          (id, project_id, category, item_name, amount, justification)
citations        (id, project_id, pubmed_id, title, authors, year, abstract)
```

---

## API Endpoints (FastAPI)

```
POST   /api/projects/create           → Start new grant project
POST   /api/agents/literature/run     → Trigger Literature Agent
POST   /api/agents/budget/run         → Trigger Budget Agent
POST   /api/agents/narrative/run      → Trigger Narrative Agent
POST   /api/agents/compliance/run     → Trigger Compliance Agent
POST   /api/agents/editing/run        → Trigger Editing Agent
GET    /api/projects/{id}/status      → Get pipeline status
GET    /api/projects/{id}/document    → Download final document
PUT    /api/documents/{id}/edit       → Manual user edits
GET    /api/compliance/{project_id}   → Get compliance report
```

---

## LangChain Agent Orchestration

```python
from langchain.agents import AgentExecutor
from langchain.tools import Tool
from langchain_openai import ChatOpenAI
from langchain_anthropic import ChatAnthropic

# Sequential pipeline
pipeline = [
    LiteratureAgent(llm=ChatOpenAI(model="gpt-4o"), tools=[pubmed_tool]),
    BudgetAgent(llm=ChatAnthropic(model="claude-3-5-sonnet"), tools=[budget_calculator]),
    NarrativeAgent(llm=ChatOpenAI(model="gpt-4o"), tools=[template_tool]),
    ComplianceAgent(llm=ChatAnthropic(model="claude-3-5-sonnet"), tools=[nih_rules_tool]),
    EditingAgent(llm=ChatOpenAI(model="gpt-4o"), tools=[grammar_tool]),
]

def run_pipeline(research_idea: str, funding_agency: str):
    context = {"idea": research_idea, "agency": funding_agency}
    for agent in pipeline:
        context = agent.run(context)
    return context["final_document"]
```

---

## React Frontend Structure

```
src/
├── pages/
│   ├── Dashboard.jsx          → Project list and overview
│   ├── NewProject.jsx         → Research idea input form
│   ├── PipelineView.jsx       → Visual agent pipeline progress
│   ├── DocumentEditor.jsx     → Rich text editor for grant sections
│   └── ComplianceReport.jsx   → Checklist and warnings
├── components/
│   ├── AgentCard.jsx          → Individual agent status display
│   ├── BudgetTable.jsx        → Interactive budget builder
│   ├── CitationList.jsx       → Literature citations panel
│   └── ProgressTracker.jsx    → Real-time pipeline progress bar
└── services/
    ├── api.js                 → FastAPI client functions
    └── websocket.js           → Real-time agent status updates
```

---

## Project Roadmap

### Phase 1 — MVP (Months 1–3)
- [ ] Set up FastAPI backend with PostgreSQL
- [ ] Implement Literature Agent with PubMed API
- [ ] Implement Narrative Agent (Specific Aims page only)
- [ ] Basic React UI with project creation and document view
- [ ] Basic compliance check for NIH R01

### Phase 2 — Core Features (Months 4–6)
- [ ] Full 5-agent pipeline operational
- [ ] Budget Agent with NIH modular and detailed budget formats
- [ ] Compliance Agent covering all major NIH mechanisms
- [ ] NSF grant support (CAREER, standard grants)
- [ ] Grants.gov API integration for opportunity discovery

### Phase 3 — Advanced Features (Months 7–9)
- [ ] Multi-user collaboration with real-time editing
- [ ] Submission history and revision tracking
- [ ] Institutional admin dashboard
- [ ] AI-powered success probability scoring
- [ ] Integration with reference managers (Zotero, Mendeley)

### Phase 4 — Scale & Monetize (Months 10–12)
- [ ] SaaS subscription model (Individual / Lab / Institution)
- [ ] White-label version for universities and research hospitals
- [ ] Advanced analytics on funding trends
- [ ] Mobile app for monitoring submissions

---

## Competitive Advantage

| Feature | This Tool | Existing Tools (Pivot, SciSpace) |
|---------|-----------|----------------------------------|
| Multi-agent pipeline | ✅ Full pipeline | ❌ Single-purpose tools |
| NIH compliance checking | ✅ Automated | ❌ Manual |
| Budget generation | ✅ AI-assisted | ❌ Not available |
| PubMed integration | ✅ Real-time | ⚠️ Limited |
| Grants.gov integration | ✅ Yes | ❌ No |
| Claude + GPT-4o dual LLM | ✅ Best of both | ❌ Single model |

---

## Revenue Model

| Tier | Price | Target User | Features |
|------|-------|-------------|----------|
| **Starter** | $49/month | Individual researchers | 3 projects/month, all agents |
| **Lab** | $199/month | Research labs (up to 10 users) | Unlimited projects, collaboration |
| **Institution** | Custom | Universities, hospitals | White-label, SSO, analytics, API access |
| **Grant Offices** | $999/month | Sponsored programs offices | Multi-PI, compliance audit logs |

---

## Summary

The **AI Research Grant Writing Assistant** is a powerful, practical, and commercially viable SaaS product that addresses a real and painful problem in academia. By combining:

- **LangChain** for intelligent agent orchestration
- **GPT-4o + Claude 3.5** for best-in-class writing and compliance
- **PubMed + NSF + Grants.gov APIs** for real-world data
- **FastAPI + PostgreSQL + React** for a scalable, modern architecture

...this platform can realistically save researchers **hundreds of hours per grant**, improve submission quality, and significantly increase funding success rates. The market is large (500,000+ active NIH/NSF applicants in the US alone), the problem is well-defined, and the technology stack is proven.

---

*Document generated for project planning and development reference.*
