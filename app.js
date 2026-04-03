const collegesData = globalThis.IMAT_COLLEGES || [];
const collegeSourceNote = globalThis.IMAT_COLLEGE_SOURCE_NOTE || "";

const STORAGE_KEY = "imat-study-hq-v1";
const REVISION_STEPS = [
  { label: "1 day", days: 1 },
  { label: "3 days", days: 3 },
  { label: "7 days", days: 7 },
  { label: "14 days", days: 14 },
  { label: "30 days", days: 30 },
];
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const SUBJECTS = [
  { id: "biology", label: "Biology", color: "#44a27a" },
  { id: "chemistry", label: "Chemistry", color: "#d68641" },
  { id: "physics", label: "Physics", color: "#5b7fd0" },
  { id: "math", label: "Math", color: "#8264c9" },
  { id: "logic", label: "Logical Reasoning", color: "#cc6d62" },
  { id: "general", label: "General Knowledge", color: "#b09a36" },
];
const DEFAULT_CHAPTERS = [
  ["biology", "Cell structure and membranes", 2, "Focus on transport, organelles, and membrane models."],
  ["biology", "Genetics and inheritance", 2, "Punnett logic, chromosomes, and molecular genetics."],
  ["biology", "Human physiology systems", 3, "Cardio, respiration, renal basics, and homeostasis."],
  ["biology", "Evolution and ecology", 2, "Selection, populations, food webs, and biodiversity."],
  ["biology", "Biotechnology and lab methods", 2, "PCR, cloning, and basic experimental design."],
  ["chemistry", "Atomic structure and periodicity", 2, "Orbitals, trends, and electron configuration."],
  ["chemistry", "Stoichiometry and gases", 2, "Moles, balancing, gas laws, and limiting reagents."],
  ["chemistry", "Bonding and intermolecular forces", 2, "Ionic, covalent, polarity, and geometry."],
  ["chemistry", "Acids, bases, and equilibrium", 3, "pH, buffers, Ka/Kb, and Le Chatelier."],
  ["chemistry", "Organic chemistry essentials", 3, "Functional groups, reactions, and biomolecule basics."],
  ["physics", "Kinematics and Newton's laws", 2, "Graphs, acceleration, forces, and friction."],
  ["physics", "Work, energy, and momentum", 2, "Energy conservation and collisions."],
  ["physics", "Electricity and circuits", 3, "Current, resistance, power, and simple circuits."],
  ["physics", "Waves, sound, and optics", 2, "Reflection, refraction, lenses, and wave behavior."],
  ["physics", "Thermodynamics and fluids", 2, "Pressure, heat, and gas relations."],
  ["math", "Algebra and equations", 2, "Quadratics, inequalities, and manipulation speed."],
  ["math", "Functions and graphs", 2, "Domains, transformations, and exponential/log basics."],
  ["math", "Geometry and trigonometry", 3, "Triangles, circles, areas, and core identities."],
  ["math", "Probability and statistics", 2, "Combinations, expected value, and descriptive stats."],
  ["math", "Rates and proportional reasoning", 2, "Ratios, percentages, and quick estimation."],
  ["logic", "Critical reasoning", 2, "Assumptions, weaken/strengthen, and inference."],
  ["logic", "Problem solving and sequencing", 2, "Patterns, arrangement logic, and elimination."],
  ["logic", "Data interpretation", 2, "Tables, charts, units, and fast comparisons."],
  ["logic", "Syllogisms and verbal logic", 2, "Validity, quantifiers, and short deductions."],
  ["general", "Italian and EU civic context", 2, "Constitutions, institutions, and public systems."],
  ["general", "World history and culture", 2, "Key events, movements, and landmark works."],
  ["general", "Scientific milestones", 2, "Foundational discoveries and famous experiments."],
  ["general", "Contemporary affairs review", 1, "Weekly recap habit for broad awareness."],
];

const dom = {
  todayLabel: document.getElementById("todayLabel"),
  sidebarSnapshot: document.getElementById("sidebarSnapshot"),
  navTabs: [...document.querySelectorAll(".nav-tab")],
  panels: [...document.querySelectorAll(".tab-panel")],
  dashboard: document.getElementById("dashboardPanel"),
  checklist: document.getElementById("checklistPanel"),
  calendar: document.getElementById("calendarPanel"),
  revision: document.getElementById("revisionPanel"),
  tests: document.getElementById("testsPanel"),
  colleges: document.getElementById("collegesPanel"),
  chapterDialog: document.getElementById("chapterDialog"),
  chapterForm: document.getElementById("chapterForm"),
  chapterDialogEyebrow: document.getElementById("chapterDialogEyebrow"),
  chapterDialogTitle: document.getElementById("chapterDialogTitle"),
  chapterSubmitButton: document.getElementById("chapterSubmitButton"),
  chapterId: document.getElementById("chapterId"),
  chapterSubject: document.getElementById("chapterSubject"),
  chapterTitle: document.getElementById("chapterTitle"),
  chapterHours: document.getElementById("chapterHours"),
  chapterNotes: document.getElementById("chapterNotes"),
};

const ui = {
  activeTab: readTabFromHash(),
  selectedDate: todayISO(),
  monthCursor: monthKeyFromDate(todayISO()),
  pendingPlanChapterId: "",
  editingChapterId: "",
  collegeSearch: "",
  collegeSort: "competition",
  compareIds: [],
};

let state = loadState();

bootstrap();

function bootstrap() {
  populateSubjectSelect();
  bindEvents();
  render();
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    return normalizeState(saved);
  } catch (error) {
    return normalizeState(null);
  }
}

function normalizeState(saved) {
  const chapters =
    Array.isArray(saved?.chapters) && saved.chapters.length
      ? saved.chapters
      : DEFAULT_CHAPTERS.map(([subject, title, hours, notes]) => createChapter(subject, title, hours, notes));

  const planner = {
    goals: saved?.planner?.goals && typeof saved.planner.goals === "object" ? saved.planner.goals : {},
    assignments: Array.isArray(saved?.planner?.assignments) ? saved.planner.assignments : [],
  };
  const mockTests = Array.isArray(saved?.mockTests) ? saved.mockTests : [];
  const revisions = Array.isArray(saved?.revisions) ? saved.revisions : [];

  const cleanChapterIds = new Set(chapters.map((chapter) => chapter.id));
  const cleanAssignments = planner.assignments.filter(
    (assignment) => cleanChapterIds.has(assignment.chapterId) && assignment.date
  );
  const cleanRevisions = revisions.filter((revision) => cleanChapterIds.has(revision.chapterId) && revision.dueDate);

  return {
    chapters: chapters.map((chapter) => ({
      id: chapter.id || uid("chapter"),
      subject: chapter.subject,
      title: chapter.title,
      hours: Number(chapter.hours) || 2,
      notes: chapter.notes || "",
      completed: Boolean(chapter.completed),
      completedAt: chapter.completed ? chapter.completedAt || todayISO() : null,
      createdAt: chapter.createdAt || todayISO(),
      updatedAt: chapter.updatedAt || todayISO(),
    })),
    planner: {
      goals: planner.goals,
      assignments: cleanAssignments.map((assignment) => ({
        id: assignment.id || uid("assignment"),
        chapterId: assignment.chapterId,
        date: assignment.date,
      })),
    },
    revisions: cleanRevisions.map((revision) => ({
      id: revision.id || uid("revision"),
      chapterId: revision.chapterId,
      dueDate: revision.dueDate,
      label: revision.label,
      reviewedAt: revision.reviewedAt || null,
    })),
    mockTests: mockTests.map((test) => ({
      id: test.id || uid("test"),
      date: test.date || todayISO(),
      label: test.label || "Mock test",
      score: Number(test.score) || 0,
      maxScore: Number(test.maxScore) || 90,
      notes: test.notes || "",
    })),
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindEvents() {
  dom.navTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      ui.activeTab = tab.dataset.tabTarget;
      syncHash();
      render();
    });
  });

  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("input", handleInput);
  window.addEventListener("resize", () => {
    if (ui.activeTab === "tests") {
      drawMockChart();
    }
  });
}

function handleClick(event) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) {
    return;
  }

  const { action } = actionTarget.dataset;

  if (action === "open-chapter-modal") {
    openChapterDialog();
    return;
  }

  if (action === "close-chapter-modal") {
    closeChapterDialog();
    return;
  }

  if (action === "toggle-chapter") {
    toggleChapter(actionTarget.dataset.id);
    return;
  }

  if (action === "edit-chapter") {
    openChapterDialog(actionTarget.dataset.id);
    return;
  }

  if (action === "delete-chapter") {
    deleteChapter(actionTarget.dataset.id);
    return;
  }

  if (action === "plan-chapter") {
    ui.activeTab = "calendar";
    ui.pendingPlanChapterId = actionTarget.dataset.id;
    render();
    return;
  }

  if (action === "change-month") {
    ui.monthCursor = shiftMonth(ui.monthCursor, Number(actionTarget.dataset.step));
    render();
    return;
  }

  if (action === "jump-today") {
    ui.selectedDate = todayISO();
    ui.monthCursor = monthKeyFromDate(ui.selectedDate);
    render();
    return;
  }

  if (action === "select-day") {
    ui.selectedDate = actionTarget.dataset.date;
    ui.pendingPlanChapterId = "";
    render();
    return;
  }

  if (action === "remove-assignment") {
    state.planner.assignments = state.planner.assignments.filter((assignment) => assignment.id !== actionTarget.dataset.id);
    saveState();
    render();
    return;
  }

  if (action === "mark-revised") {
    const revision = state.revisions.find((item) => item.id === actionTarget.dataset.id);
    if (revision) {
      revision.reviewedAt = todayISO();
      saveState();
      render();
    }
    return;
  }

  if (action === "delete-test") {
    state.mockTests = state.mockTests.filter((test) => test.id !== actionTarget.dataset.id);
    saveState();
    render();
    return;
  }

  if (action === "toggle-compare") {
    toggleCollegeCompare(actionTarget.dataset.id);
  }
}

function handleSubmit(event) {
  const form = event.target;

  if (form.id === "chapterForm") {
    event.preventDefault();
    saveChapterFromDialog();
    return;
  }

  if (form.dataset.form === "goal-form") {
    event.preventDefault();
    const goal = String(new FormData(form).get("goal") || "").trim();
    if (goal) {
      state.planner.goals[ui.selectedDate] = goal;
    } else {
      delete state.planner.goals[ui.selectedDate];
    }
    saveState();
    render();
    return;
  }

  if (form.dataset.form === "assignment-form") {
    event.preventDefault();
    const formData = new FormData(form);
    const chapterId = String(formData.get("chapterId") || "");
    if (!chapterId) {
      return;
    }

    const alreadyExists = state.planner.assignments.some(
      (assignment) => assignment.chapterId === chapterId && assignment.date === ui.selectedDate
    );
    if (!alreadyExists) {
      state.planner.assignments.push({ id: uid("assignment"), chapterId, date: ui.selectedDate });
      saveState();
      ui.pendingPlanChapterId = "";
      render();
    }
    return;
  }

  if (form.dataset.form === "mock-form") {
    event.preventDefault();
    const formData = new FormData(form);
    state.mockTests.unshift({
      id: uid("test"),
      date: String(formData.get("date") || todayISO()),
      label: String(formData.get("label") || "Mock test").trim() || "Mock test",
      score: Number(formData.get("score")) || 0,
      maxScore: Number(formData.get("maxScore")) || 90,
      notes: String(formData.get("notes") || "").trim(),
    });
    saveState();
    render();
    form.reset();
    const dateField = form.querySelector('input[name="date"]');
    const maxField = form.querySelector('input[name="maxScore"]');
    if (dateField) dateField.value = todayISO();
    if (maxField) maxField.value = "90";
  }
}

function handleInput(event) {
  if (event.target.matches("[data-college-search]")) {
    ui.collegeSearch = event.target.value.trim().toLowerCase();
    renderColleges();
    return;
  }

  if (event.target.matches("[data-college-sort]")) {
    ui.collegeSort = event.target.value;
    renderColleges();
  }
}

function render() {
  dom.todayLabel.textContent = readableLongDate(todayISO());
  setActivePanel();
  renderSidebar();
  renderDashboard();
  renderChecklist();
  renderCalendar();
  renderRevision();
  renderTests();
  renderColleges();
}

function setActivePanel() {
  dom.navTabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.tabTarget === ui.activeTab));
  dom.panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.panel === ui.activeTab));
  syncHash();

  const dueCount = getPendingRevisions().length;
  const plannedToday = getAssignmentsByDate(todayISO()).length;
  const testsCount = state.mockTests.length;
  const completedCount = state.chapters.filter((chapter) => chapter.completed).length;

  updateNavBadge("dashboard", `${percentage(getOverallProgress().percent)}%`);
  updateNavBadge("checklist", `${completedCount}/${state.chapters.length}`);
  updateNavBadge("calendar", plannedToday ? `${plannedToday} today` : "Plan day");
  updateNavBadge("revision", dueCount ? `${dueCount} due` : "Clear");
  updateNavBadge("tests", testsCount ? `${testsCount} logs` : "Start");
  updateNavBadge("colleges", `${ui.compareIds.length || 0} compare`);
}

function renderSidebar() {
  const overall = getOverallProgress();
  const dueNow = getPendingRevisions().filter((revision) => revision.dueDate <= todayISO()).length;
  const nextAssignment = getUpcomingAssignments(3);
  dom.sidebarSnapshot.innerHTML = `
    <p class="eyebrow">Quick pulse</p>
    <div class="stack">
      <div>
        <div class="meta-row">
          <span class="strong">Overall completion</span>
          <span>${percentage(overall.percent)}%</span>
        </div>
        <div class="progress-bar"><span style="width:${overall.percent}%"></span></div>
      </div>
      <div class="meta-row">
        <span>${dueNow} revision${dueNow === 1 ? "" : "s"} due</span>
        <span>${state.mockTests.length} mock log${state.mockTests.length === 1 ? "" : "s"}</span>
      </div>
      <div class="stack">
        <span class="strong">Next up</span>
        ${
          nextAssignment.length
            ? nextAssignment
                .map(
                  (item) =>
                    `<div class="chip"><span>${readableShortDate(item.date)}</span><span>${escapeHtml(item.chapter.title)}</span></div>`
                )
                .join("")
            : `<div class="empty-state">Schedule a few chapters to make the week easier to trust.</div>`
        }
      </div>
    </div>
  `;
}

function renderDashboard() {
  const overall = getOverallProgress();
  const dueToday = getPendingRevisions().filter((revision) => revision.dueDate <= todayISO());
  const plannedToday = getAssignmentsByDate(todayISO());
  const testStats = getMockStats();
  const subjectCards = SUBJECTS.map((subject) => {
    const progress = getSubjectProgress(subject.id);
    return `
      <article class="subject-card" style="--subject-color:${subject.color}">
        <header>
          <span class="subject-pill"><span class="dot"></span>${subject.label}</span>
          <span>${progress.completed}/${progress.total}</span>
        </header>
        <div class="progress-wrap">
          <div class="progress-bar"><span style="width:${progress.percent}%"></span></div>
        </div>
        <div class="meta-row">
          <span>${percentage(progress.percent)}% complete</span>
          <span>${progress.remaining} left</span>
        </div>
      </article>
    `;
  }).join("");

  dom.dashboard.innerHTML = `
    <div class="hero-grid">
      <section class="hero-card">
        <p class="eyebrow">Your prep cockpit</p>
        <h3>Keep the syllabus visible, then let the days stay simple.</h3>
        <p>
          This dashboard is built around a steady IMAT workflow: close chapters, plan specific days, revisit them on time,
          and keep your school research close to your study decisions.
        </p>
        <div class="hero-metrics">
          <div class="metric">
            <span class="label">Overall completion</span>
            <span class="value">${percentage(overall.percent)}%</span>
          </div>
          <div class="metric">
            <span class="label">Planned this month</span>
            <span class="value">${getAssignmentsInMonth(ui.monthCursor)}</span>
          </div>
          <div class="metric">
            <span class="label">Revision due now</span>
            <span class="value">${dueToday.length}</span>
          </div>
          <div class="metric">
            <span class="label">Average mock</span>
            <span class="value">${testStats.averagePercent ? `${testStats.averagePercent}%` : "--"}</span>
          </div>
        </div>
      </section>

      <div class="hero-rail">
        <section class="hero-rail-card">
          <p class="eyebrow">Today</p>
          <h3 class="card-title">${plannedToday.length ? `${plannedToday.length} planned block${plannedToday.length === 1 ? "" : "s"}` : "Fresh slate"}</h3>
          <p class="muted">
            ${plannedToday.length ? "You already gave today a shape." : "Add one specific chapter and the day gets much easier to trust."}
          </p>
        </section>
        <section class="hero-rail-card">
          <p class="eyebrow">Revision rhythm</p>
          <h3 class="card-title">${dueToday.length} due</h3>
          <p class="muted">Spaced checks are created automatically whenever you complete a chapter.</p>
        </section>
      </div>
    </div>

    <section class="section-shell card">
      <div class="section-head">
        <div>
          <h3>Subject progress</h3>
          <p>Progress bars stay tied to chapters, so every completed block updates the dashboard instantly.</p>
        </div>
      </div>
      <div class="subject-grid">${subjectCards}</div>
    </section>

    <div class="dashboard-row">
      <section class="list-card card">
        <div class="section-head">
          <div>
            <h3>Today's plan</h3>
            <p>${state.planner.goals[todayISO()] ? escapeHtml(state.planner.goals[todayISO()]) : "No written goal yet."}</p>
          </div>
        </div>
        <div class="stack">${renderAssignmentStack(plannedToday)}</div>
      </section>

      <section class="list-card card">
        <div class="section-head">
          <div>
            <h3>Revision queue</h3>
            <p>Overdue items float to the top so you can catch them before they drift.</p>
          </div>
        </div>
        <div class="stack">${renderRevisionStack(dueToday.slice(0, 6))}</div>
      </section>

      <section class="list-card card">
        <div class="section-head">
          <div>
            <h3>Mock pulse</h3>
            <p>Track your recent trend, not just a single score.</p>
          </div>
        </div>
        <div class="stack">
          <div class="chip"><span>Best score</span><span>${testStats.bestScore || "--"}</span></div>
          <div class="chip"><span>Latest score</span><span>${testStats.latestScore || "--"}</span></div>
          <div class="chip"><span>Total logs</span><span>${state.mockTests.length}</span></div>
          <div class="empty-state">
            ${state.mockTests.length ? "Use the Mock Tests tab to keep adding full mocks and subject checks." : "Your first logged mock will unlock a score trend chart."}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderChecklist() {
  const subjectBoards = SUBJECTS.map((subject) => {
    const chapters = getChaptersForSubject(subject.id);
    const progress = getSubjectProgress(subject.id);

    return `
      <section class="subject-board" style="--subject-color:${subject.color}">
        <div class="section-head">
          <div>
            <span class="subject-pill"><span class="dot"></span>${subject.label}</span>
            <p>${progress.remaining} chapter${progress.remaining === 1 ? "" : "s"} left</p>
          </div>
          <span class="count-tag">${percentage(progress.percent)}%</span>
        </div>
        <div class="progress-wrap">
          <div class="progress-bar"><span style="width:${progress.percent}%"></span></div>
        </div>
        <div class="chapter-list">
          ${
            chapters.length
              ? chapters.map((chapter) => renderChapterCard(chapter)).join("")
              : `<div class="empty-state">No chapters here yet. Add one and this board will start tracking it.</div>`
          }
        </div>
      </section>
    `;
  }).join("");

  dom.checklist.innerHTML = `
    <section class="section-shell card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Chapter checklist</p>
          <h3>Break the syllabus into pieces you can actually finish.</h3>
          <p>Add, edit, remove, complete, and send chapters to the calendar when they deserve a real date.</p>
        </div>
        <button class="button button-primary" data-action="open-chapter-modal">Add chapter</button>
      </div>
      <div class="chapter-columns">${subjectBoards}</div>
    </section>
  `;
}

function renderChapterCard(chapter) {
  const subject = getSubject(chapter.subject);
  const assignments = state.planner.assignments.filter((assignment) => assignment.chapterId === chapter.id);
  const nextAssignment = assignments.sort((a, b) => a.date.localeCompare(b.date))[0];
  const revisionCount = state.revisions.filter((revision) => revision.chapterId === chapter.id && !revision.reviewedAt).length;

  return `
    <article class="chapter-item ${chapter.completed ? "is-complete" : ""}">
      <div class="chapter-check">
        <input
          id="toggle-${chapter.id}"
          type="checkbox"
          ${chapter.completed ? "checked" : ""}
          data-action="toggle-chapter"
          data-id="${chapter.id}"
        />
        <div class="chapter-body">
          <label for="toggle-${chapter.id}"><h4>${escapeHtml(chapter.title)}</h4></label>
          <p>${escapeHtml(chapter.notes || "No notes yet.")}</p>
          <div class="meta-row">
            <span>${subject.label}</span>
            <span>${chapter.hours}h block</span>
            ${nextAssignment ? `<span>Planned ${readableShortDate(nextAssignment.date)}</span>` : "<span>Not scheduled</span>"}
            ${chapter.completedAt ? `<span>Done ${readableShortDate(chapter.completedAt)}</span>` : ""}
            ${revisionCount ? `<span>${revisionCount} revision step${revisionCount === 1 ? "" : "s"} open</span>` : ""}
          </div>
        </div>
      </div>
      <div class="chapter-actions">
        <button class="tiny-button" data-action="plan-chapter" data-id="${chapter.id}">Plan</button>
        <button class="tiny-button" data-action="edit-chapter" data-id="${chapter.id}">Edit</button>
        <button class="tiny-button" data-action="delete-chapter" data-id="${chapter.id}">Delete</button>
      </div>
    </article>
  `;
}

function renderCalendar() {
  const monthInfo = getMonthData(ui.monthCursor);
  const selectedAssignments = getAssignmentsByDate(ui.selectedDate);
  const selectedGoal = state.planner.goals[ui.selectedDate] || "";
  const chapterOptions = state.chapters
    .slice()
    .sort((left, right) => Number(left.completed) - Number(right.completed) || left.title.localeCompare(right.title))
    .map(
      (chapter) =>
        `<option value="${chapter.id}" ${ui.pendingPlanChapterId === chapter.id ? "selected" : ""}>${escapeHtml(
          getSubject(chapter.subject).label
        )} | ${escapeHtml(chapter.title)}${chapter.completed ? " (done)" : ""}</option>`
    )
    .join("");

  dom.calendar.innerHTML = `
    <div class="calendar-layout">
      <section class="calendar-board">
        <div class="calendar-toolbar">
          <div>
            <p class="eyebrow">Notion-style monthly view</p>
            <h3>${monthInfo.label}</h3>
          </div>
          <div class="calendar-controls">
            <button class="button button-ghost" data-action="change-month" data-step="-1">Previous</button>
            <button class="button button-ghost" data-action="jump-today">Today</button>
            <button class="button button-ghost" data-action="change-month" data-step="1">Next</button>
          </div>
        </div>

        <div class="weekday-row">
          ${WEEKDAYS.map((weekday) => `<div class="weekday">${weekday}</div>`).join("")}
        </div>

        <div class="calendar-grid">
          ${monthInfo.days.map((day) => renderCalendarCell(day)).join("")}
        </div>
      </section>

      <aside class="calendar-side">
        <div class="section-head">
          <div>
            <p class="eyebrow">Selected day</p>
            <h3>${readableLongDate(ui.selectedDate)}</h3>
            <p>${selectedAssignments.length} planned chapter${selectedAssignments.length === 1 ? "" : "s"}.</p>
          </div>
        </div>

        <div class="stack">
          <form class="field" data-form="goal-form">
            <span>Daily goal</span>
            <textarea name="goal" rows="3" placeholder="Example: Finish stoichiometry and one logical reasoning block.">${escapeHtml(
              selectedGoal
            )}</textarea>
            <button class="button button-soft" type="submit">Save goal</button>
          </form>

          <form class="field" data-form="assignment-form">
            <span>Add a chapter to this day</span>
            <div class="split-form">
              <select name="chapterId">${chapterOptions}</select>
              <button class="button button-primary" type="submit">Plan chapter</button>
            </div>
          </form>

          <div class="stack">
            <span class="strong">Planned blocks</span>
            ${
              selectedAssignments.length
                ? selectedAssignments
                    .map((assignment) => renderCalendarAssignment(assignment))
                    .join("")
                : `<div class="empty-state">Nothing planned yet. Choose a chapter and anchor the day.</div>`
            }
          </div>
        </div>
      </aside>
    </div>
  `;
}

function renderCalendarCell(day) {
  const assignments = getAssignmentsByDate(day.iso);
  const goal = state.planner.goals[day.iso];
  const completedCount = assignments.filter((assignment) => assignment.chapter.completed).length;
  const dueCount = getPendingRevisions().filter((revision) => revision.dueDate === day.iso).length;

  return `
    <button
      class="calendar-cell ${day.inMonth ? "" : "is-outside"} ${day.iso === ui.selectedDate ? "is-selected" : ""} ${
        day.iso === todayISO() ? "is-today" : ""
      }"
      data-action="select-day"
      data-date="${day.iso}"
    >
      <div class="calendar-date-row">
        <span class="calendar-date-number">${day.date.getDate()}</span>
        ${assignments.length ? `<span class="count-tag">${completedCount}/${assignments.length}</span>` : ""}
      </div>
      ${goal ? `<div class="goal-tag">${escapeHtml(goal.slice(0, 30))}</div>` : ""}
      <div class="calendar-items">
        ${assignments
          .slice(0, 3)
          .map(
            (assignment) =>
              `<div class="calendar-chip">${assignment.chapter.completed ? "Done: " : ""}${escapeHtml(assignment.chapter.title)}</div>`
          )
          .join("")}
        ${assignments.length > 3 ? `<div class="calendar-chip">+${assignments.length - 3} more</div>` : ""}
        ${dueCount ? `<div class="calendar-chip">Revision due: ${dueCount}</div>` : ""}
      </div>
    </button>
  `;
}

function renderCalendarAssignment(assignment) {
  return `
    <article class="calendar-assignment">
      <div>
        <strong>${escapeHtml(assignment.chapter.title)}</strong>
        <p>${getSubject(assignment.chapter.subject).label} | ${assignment.chapter.hours}h | ${
          assignment.chapter.completed ? "Completed" : "Open"
        }</p>
      </div>
      <button class="tiny-button" data-action="remove-assignment" data-id="${assignment.id}">Remove</button>
    </article>
  `;
}

function renderRevision() {
  const pending = getPendingRevisions();
  const dueNow = pending.filter((revision) => revision.dueDate <= todayISO());
  const upcoming = pending.filter((revision) => revision.dueDate > todayISO()).slice(0, 8);
  const completed = state.revisions
    .filter((revision) => revision.reviewedAt)
    .sort((left, right) => right.reviewedAt.localeCompare(left.reviewedAt))
    .slice(0, 8);

  dom.revision.innerHTML = `
    <section class="section-shell card">
      <div class="section-head">
        <div>
          <p class="eyebrow">Spaced revision</p>
          <h3>Review the chapter after you finish it, not when you randomly remember it.</h3>
          <p>Each completed chapter creates reminders at 1, 3, 7, 14, and 30 days.</p>
        </div>
      </div>

      <div class="revision-layout">
        <section class="revision-card card">
          <div class="section-head">
            <div>
              <h3>Due now</h3>
              <p>Catch these first.</p>
            </div>
            <span class="status-tag is-overdue">${dueNow.length}</span>
          </div>
          <div class="stack">${renderRevisionStack(dueNow)}</div>
        </section>

        <section class="revision-card card">
          <div class="section-head">
            <div>
              <h3>Upcoming</h3>
              <p>Next scheduled checks.</p>
            </div>
            <span class="count-tag">${upcoming.length}</span>
          </div>
          <div class="stack">${renderRevisionStack(upcoming, false)}</div>
        </section>

        <section class="revision-card card">
          <div class="section-head">
            <div>
              <h3>Recently done</h3>
              <p>Completed revision clicks.</p>
            </div>
            <span class="status-tag is-done">${completed.length}</span>
          </div>
          <div class="stack">${renderCompletedRevisionStack(completed)}</div>
        </section>
      </div>
    </section>
  `;
}

function renderRevisionStack(items, actionable = true) {
  if (!items.length) {
    return `<div class="empty-state">${actionable ? "You're clear here. Finish more chapters to generate the next revision wave." : "Nothing upcoming yet."}</div>`;
  }

  return items
    .map((revision) => {
      const chapter = getChapter(revision.chapterId);
      const subject = getSubject(chapter.subject);
      return `
        <article class="revision-item">
          <div>
            <div class="meta-row">
              <span class="subject-tag">${subject.label}</span>
              <span class="status-tag ${revision.dueDate <= todayISO() ? "is-overdue" : ""}">${revision.label}</span>
            </div>
            <h4>${escapeHtml(chapter.title)}</h4>
            <p>Due ${readableLongDate(revision.dueDate)}</p>
          </div>
          ${
            actionable
              ? `<button class="button button-soft" data-action="mark-revised" data-id="${revision.id}">Mark revised</button>`
              : ""
          }
        </article>
      `;
    })
    .join("");
}

function renderCompletedRevisionStack(items) {
  if (!items.length) {
    return `<div class="empty-state">Mark revisions as done and your completed history will appear here.</div>`;
  }

  return items
    .map((revision) => {
      const chapter = getChapter(revision.chapterId);
      return `
        <article class="revision-item">
          <div>
            <div class="meta-row">
              <span class="subject-tag">${getSubject(chapter.subject).label}</span>
              <span class="status-tag is-done">${revision.label}</span>
            </div>
            <h4>${escapeHtml(chapter.title)}</h4>
            <p>Reviewed ${readableLongDate(revision.reviewedAt)}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTests() {
  const stats = getMockStats();
  const tests = state.mockTests.slice().sort((left, right) => right.date.localeCompare(left.date));

  dom.tests.innerHTML = `
    <div class="mock-layout">
      <section class="form-card card">
        <div class="section-head">
          <div>
            <p class="eyebrow">Score log</p>
            <h3>Record a mock in under a minute.</h3>
            <p>Log full IMAT mocks, section tests, or timed drills.</p>
          </div>
        </div>
        <form class="stack" data-form="mock-form">
          <label class="field">
            <span>Date</span>
            <input name="date" type="date" value="${todayISO()}" required />
          </label>
          <label class="field">
            <span>Label</span>
            <input name="label" type="text" maxlength="80" placeholder="Example: Full mock #4" required />
          </label>
          <div class="split-form">
            <label class="field">
              <span>Score</span>
              <input name="score" type="number" min="0" step="0.1" required />
            </label>
            <label class="field">
              <span>Out of</span>
              <input name="maxScore" type="number" min="1" step="0.1" value="90" required />
            </label>
          </div>
          <label class="field">
            <span>Notes</span>
            <textarea name="notes" rows="3" maxlength="180" placeholder="What went well? What slipped?"></textarea>
          </label>
          <button class="button button-primary" type="submit">Save score</button>
        </form>
      </section>

      <section class="chart-card card">
        <div class="section-head">
          <div>
            <p class="eyebrow">Performance trend</p>
            <h3>${stats.averagePercent ? `${stats.averagePercent}% average` : "No trend yet"}</h3>
            <p>${stats.bestScore ? `Best raw score: ${stats.bestScore}` : "Log a few scores to spot whether your trend is actually improving."}</p>
          </div>
        </div>
        <div class="subject-grid">
          <div class="quick-metric"><span>Best</span><strong>${stats.bestScore || "--"}</strong></div>
          <div class="quick-metric"><span>Latest</span><strong>${stats.latestScore || "--"}</strong></div>
          <div class="quick-metric"><span>Total logs</span><strong>${state.mockTests.length}</strong></div>
          <div class="quick-metric"><span>Avg percent</span><strong>${stats.averagePercent ? `${stats.averagePercent}%` : "--"}</strong></div>
        </div>
        <div class="chart-shell">
          <canvas id="mockChart" width="920" height="260"></canvas>
        </div>
      </section>
    </div>

    <section class="card">
      <div class="section-head">
        <div>
          <h3>Score history</h3>
          <p>Use notes to remember why a score moved, not just whether it moved.</p>
        </div>
      </div>
      <div class="test-table">
        ${
          tests.length
            ? tests
                .map(
                  (test) => `
                  <article class="test-row">
                    <div>
                      <strong>${escapeHtml(test.label)}</strong>
                      <p>${readableLongDate(test.date)}</p>
                    </div>
                    <div>
                      <strong>${test.score}/${test.maxScore}</strong>
                      <p>${toPercent(test.score, test.maxScore)}%</p>
                    </div>
                    <div><p>${escapeHtml(test.notes || "No notes saved.")}</p></div>
                    <button class="tiny-button" data-action="delete-test" data-id="${test.id}">Delete</button>
                  </article>
                `
                )
                .join("")
            : `<div class="empty-state">No mock scores yet. Add your first result and the chart will start building.</div>`
        }
      </div>
    </section>
  `;

  drawMockChart();
}

function drawMockChart() {
  const canvas = document.getElementById("mockChart");
  if (!canvas) {
    return;
  }

  const context = canvas.getContext("2d");
  const items = state.mockTests
    .slice()
    .sort((left, right) => left.date.localeCompare(right.date))
    .map((test) => ({ ...test, percent: (test.score / test.maxScore) * 100 }));

  const width = canvas.width;
  const height = canvas.height;
  const pad = { top: 24, right: 24, bottom: 36, left: 44 };
  context.clearRect(0, 0, width, height);

  context.fillStyle = "#fffdf9";
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(31, 36, 48, 0.12)";
  context.lineWidth = 1;
  for (let step = 0; step <= 4; step += 1) {
    const y = pad.top + ((height - pad.top - pad.bottom) / 4) * step;
    context.beginPath();
    context.moveTo(pad.left, y);
    context.lineTo(width - pad.right, y);
    context.stroke();
  }

  context.fillStyle = "#667085";
  context.font = '12px "Space Grotesk"';
  ["100", "75", "50", "25", "0"].forEach((label, index) => {
    const y = pad.top + ((height - pad.top - pad.bottom) / 4) * index + 4;
    context.fillText(label, 10, y);
  });

  if (!items.length) {
    context.fillStyle = "#667085";
    context.font = '16px "Space Grotesk"';
    context.fillText("Add mock scores to draw your trend.", pad.left, height / 2);
    return;
  }

  const xStep = items.length === 1 ? 0 : (width - pad.left - pad.right) / (items.length - 1);
  const points = items.map((item, index) => ({
    x: pad.left + index * xStep,
    y: pad.top + (1 - item.percent / 100) * (height - pad.top - pad.bottom),
  }));

  context.strokeStyle = "#1f7a6c";
  context.lineWidth = 3;
  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) {
      context.moveTo(point.x, point.y);
    } else {
      context.lineTo(point.x, point.y);
    }
  });
  context.stroke();

  points.forEach((point, index) => {
    context.fillStyle = "#f8fbfa";
    context.strokeStyle = "#1f7a6c";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(point.x, point.y, 5, 0, Math.PI * 2);
    context.fill();
    context.stroke();

    context.fillStyle = "#667085";
    context.font = '12px "Space Grotesk"';
    context.fillText(shortDateForChart(items[index].date), point.x - 14, height - 12);
  });
}

function renderColleges() {
  const colleges = getFilteredColleges();
  const compareColleges = collegesData.filter((college) => ui.compareIds.includes(college.id));

  dom.colleges.innerHTML = `
    <section class="section-shell card">
      <div class="section-head">
        <div>
          <p class="eyebrow">IMAT colleges tab</p>
          <h3>Research public English-taught IMAT schools without leaving your planner.</h3>
          <p>Use compare mode when two or three choices feel close enough that you need the tradeoffs side by side.</p>
        </div>
      </div>

      <div class="card source-note">
        <strong>Latest-data note:</strong> ${collegeSourceNote}
      </div>

      <div class="college-toolbar">
        <div class="college-toolbar-controls">
          <input data-college-search type="search" placeholder="Search by school, city, or region" value="${escapeHtml(
            ui.collegeSearch
          )}" />
          <select data-college-sort>
            <option value="competition" ${ui.collegeSort === "competition" ? "selected" : ""}>Sort by 2025 competition</option>
            <option value="budget" ${ui.collegeSort === "budget" ? "selected" : ""}>Sort by lower budget</option>
            <option value="alphabetical" ${ui.collegeSort === "alphabetical" ? "selected" : ""}>Sort A-Z</option>
          </select>
        </div>
        <div class="chip">Compare up to 3 schools</div>
      </div>

      ${
        compareColleges.length
          ? `
          <section class="compare-panel card">
            <div class="compare-bar">
              <div>
                <h3>Comparison tray</h3>
                <p class="muted">Selected: ${compareColleges.map((college) => escapeHtml(college.name)).join(" | ")}</p>
              </div>
              <div class="compare-chip-wrap">
                ${compareColleges
                  .map((college) => `<span class="compare-chip">${escapeHtml(college.name)}</span>`)
                  .join("")}
              </div>
            </div>
            ${compareColleges.length > 1 ? renderCompareTable(compareColleges) : `<div class="empty-state">Pick one or two more schools to unlock the side-by-side compare table.</div>`}
          </section>
        `
          : ""
      }

      <div class="college-grid">
        ${
          colleges.length
            ? colleges.map((college) => renderCollegeCard(college)).join("")
            : `<div class="empty-state">Nothing matched that search. Try a city like Rome, Milan, or Messina.</div>`
        }
      </div>
    </section>
  `;

  hydrateCollegeImages();
}

function renderCollegeCard(college) {
  const isSelected = ui.compareIds.includes(college.id);
  return `
    <article class="college-card">
      <div class="college-visual" data-fallback="${escapeHtml(`${college.city} skyline`)}">
        <img src="${college.image}" alt="${escapeHtml(`${college.city} skyline`)}" loading="lazy" referrerpolicy="no-referrer" />
        <div class="college-hero-copy">
          <p>${escapeHtml(college.city)} | ${escapeHtml(college.region)}</p>
          <h4>${escapeHtml(college.campus)}</h4>
        </div>
      </div>

      <div class="college-body">
        <div class="college-head">
          <div>
            <h4>${escapeHtml(college.name)}</h4>
            <p class="muted">${escapeHtml(college.bestFor)}</p>
          </div>
          <span class="rank-pill">${escapeHtml(college.ranking)}</span>
        </div>

        <p class="college-copy">${escapeHtml(college.overview)}</p>

        <div class="college-quick-grid">
          <div class="quick-metric"><span>Tuition</span><strong>${escapeHtml(college.tuition)}</strong></div>
          <div class="quick-metric"><span>Student budget</span><strong>${escapeHtml(college.budget)}</strong></div>
          <div class="quick-metric"><span>Room cost</span><strong>${escapeHtml(college.rent)}</strong></div>
          <div class="quick-metric"><span>2025 cutoffs</span><strong>EU ${formatCutoff(
            college.cutoffs[2025].eu
          )} | Non-EU ${formatCutoff(college.cutoffs[2025].nonEu)}</strong></div>
        </div>

        <div class="pros-cons">
          <div class="mini-card">
            <h5>Pros</h5>
            <ul>${college.pros.slice(0, 2).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
          <div class="mini-card">
            <h5>Cons</h5>
            <ul>${college.cons.slice(0, 2).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
          </div>
        </div>

        <details>
          <summary>Open cutoff history, housing notes, and links</summary>
          <p class="source-note"><strong>Accommodation:</strong> ${escapeHtml(college.accommodation)}</p>
          <table class="cutoff-table">
            <thead>
              <tr>
                <th>Year</th>
                <th>EU</th>
                <th>Non-EU</th>
              </tr>
            </thead>
            <tbody>
              ${[2025, 2024, 2023]
                .map(
                  (year) => `
                  <tr>
                    <td>${year}</td>
                    <td>${formatCutoff(college.cutoffs[year].eu)}</td>
                    <td>${formatCutoff(college.cutoffs[year].nonEu)}</td>
                  </tr>
                `
                )
                .join("")}
            </tbody>
          </table>
          <div class="pros-cons">
            <div class="mini-card">
              <h5>Full pros</h5>
              <ul>${college.pros.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </div>
            <div class="mini-card">
              <h5>Watch-outs</h5>
              <ul>${college.cons.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </div>
          </div>
          <div class="college-actions">
            <button
              class="button button-soft ${isSelected ? "is-selected" : ""}"
              data-action="toggle-compare"
              data-id="${college.id}"
            >
              ${isSelected ? "Remove from compare" : "Add to compare"}
            </button>
            <a class="button" href="${college.officialUrl}" target="_blank" rel="noreferrer">Official site</a>
            <a class="button" href="${college.tourUrl}" target="_blank" rel="noreferrer">Video tour search</a>
            <a class="button" href="${college.guideUrl}" target="_blank" rel="noreferrer">Guide page</a>
          </div>
          <ul class="source-list">
            ${college.sources.map((source) => `<li><a href="${source.url}" target="_blank" rel="noreferrer">${escapeHtml(source.label)}</a></li>`).join("")}
          </ul>
        </details>
      </div>
    </article>
  `;
}

function renderCompareTable(colleges) {
  const rows = [
    ["Campus city", (college) => college.campus],
    ["Ranking", (college) => college.ranking],
    ["Tuition", (college) => college.tuition],
    ["Student budget", (college) => college.budget],
    ["Room cost", (college) => college.rent],
    ["2025 EU cutoff", (college) => formatCutoff(college.cutoffs[2025].eu)],
    ["2025 Non-EU cutoff", (college) => formatCutoff(college.cutoffs[2025].nonEu)],
    ["2024 EU cutoff", (college) => formatCutoff(college.cutoffs[2024].eu)],
    ["2024 Non-EU cutoff", (college) => formatCutoff(college.cutoffs[2024].nonEu)],
    ["2023 EU cutoff", (college) => formatCutoff(college.cutoffs[2023].eu)],
    ["2023 Non-EU cutoff", (college) => formatCutoff(college.cutoffs[2023].nonEu)],
    ["Best for", (college) => college.bestFor],
    ["Accommodation note", (college) => college.accommodation],
    ["Pros", (college) => college.pros.join(" / ")],
    ["Cons", (college) => college.cons.join(" / ")],
  ];

  return `
    <table class="compare-table">
      <thead>
        <tr>
          <th></th>
          ${colleges.map((college) => `<th><strong>${escapeHtml(college.name)}</strong></th>`).join("")}
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            ([label, getter]) => `
            <tr>
              <th>${label}</th>
              ${colleges.map((college) => `<td>${escapeHtml(String(getter(college)))}</td>`).join("")}
            </tr>
          `
          )
          .join("")}
      </tbody>
    </table>
  `;
}

function hydrateCollegeImages() {
  document.querySelectorAll(".college-visual img").forEach((image) => {
    image.onerror = () => {
      const wrapper = image.closest(".college-visual");
      if (wrapper) {
        wrapper.classList.add("is-fallback");
      }
      image.remove();
    };
  });
}

function toggleCollegeCompare(id) {
  if (ui.compareIds.includes(id)) {
    ui.compareIds = ui.compareIds.filter((value) => value !== id);
  } else if (ui.compareIds.length < 3) {
    ui.compareIds = [...ui.compareIds, id];
  }
  renderColleges();
  setActivePanel();
}

function openChapterDialog(chapterId = "") {
  ui.editingChapterId = chapterId;
  const chapter = chapterId ? getChapter(chapterId) : null;

  dom.chapterDialogEyebrow.textContent = chapter ? "Edit chapter" : "New chapter";
  dom.chapterDialogTitle.textContent = chapter ? "Update chapter details" : "Add a chapter";
  dom.chapterSubmitButton.textContent = chapter ? "Save changes" : "Save chapter";
  dom.chapterId.value = chapter?.id || "";
  dom.chapterSubject.value = chapter?.subject || SUBJECTS[0].id;
  dom.chapterTitle.value = chapter?.title || "";
  dom.chapterHours.value = chapter?.hours || 2;
  dom.chapterNotes.value = chapter?.notes || "";
  dom.chapterDialog.showModal();
}

function closeChapterDialog() {
  ui.editingChapterId = "";
  dom.chapterDialog.close();
  dom.chapterForm.reset();
  dom.chapterHours.value = "2";
  dom.chapterSubject.value = SUBJECTS[0].id;
}

function saveChapterFromDialog() {
  const chapterId = dom.chapterId.value;
  const subject = dom.chapterSubject.value;
  const title = dom.chapterTitle.value.trim();
  const hours = Number(dom.chapterHours.value) || 2;
  const notes = dom.chapterNotes.value.trim();

  if (!title) {
    return;
  }

  if (chapterId) {
    const chapter = getChapter(chapterId);
    chapter.subject = subject;
    chapter.title = title;
    chapter.hours = hours;
    chapter.notes = notes;
    chapter.updatedAt = todayISO();
  } else {
    state.chapters.unshift(createChapter(subject, title, hours, notes));
  }

  saveState();
  closeChapterDialog();
  render();
}

function toggleChapter(chapterId) {
  const chapter = getChapter(chapterId);
  chapter.completed = !chapter.completed;
  chapter.updatedAt = todayISO();

  if (chapter.completed) {
    chapter.completedAt = todayISO();
    state.revisions = state.revisions.filter((revision) => revision.chapterId !== chapter.id);
    REVISION_STEPS.forEach((step) => {
      state.revisions.push({
        id: uid("revision"),
        chapterId: chapter.id,
        dueDate: addDays(chapter.completedAt, step.days),
        label: step.label,
        reviewedAt: null,
      });
    });
  } else {
    chapter.completedAt = null;
    state.revisions = state.revisions.filter((revision) => revision.chapterId !== chapter.id);
  }

  saveState();
  render();
}

function deleteChapter(chapterId) {
  state.chapters = state.chapters.filter((chapter) => chapter.id !== chapterId);
  state.planner.assignments = state.planner.assignments.filter((assignment) => assignment.chapterId !== chapterId);
  state.revisions = state.revisions.filter((revision) => revision.chapterId !== chapterId);
  saveState();
  render();
}

function populateSubjectSelect() {
  dom.chapterSubject.innerHTML = SUBJECTS.map(
    (subject) => `<option value="${subject.id}">${subject.label}</option>`
  ).join("");
}

function createChapter(subject, title, hours, notes) {
  return {
    id: uid("chapter"),
    subject,
    title,
    hours,
    notes,
    completed: false,
    completedAt: null,
    createdAt: todayISO(),
    updatedAt: todayISO(),
  };
}

function getOverallProgress() {
  const total = state.chapters.length;
  const completed = state.chapters.filter((chapter) => chapter.completed).length;
  return { total, completed, percent: total ? (completed / total) * 100 : 0 };
}

function getSubjectProgress(subjectId) {
  const chapters = state.chapters.filter((chapter) => chapter.subject === subjectId);
  const total = chapters.length;
  const completed = chapters.filter((chapter) => chapter.completed).length;
  return {
    total,
    completed,
    remaining: Math.max(total - completed, 0),
    percent: total ? (completed / total) * 100 : 0,
  };
}

function getChaptersForSubject(subjectId) {
  return state.chapters
    .filter((chapter) => chapter.subject === subjectId)
    .slice()
    .sort((left, right) => Number(left.completed) - Number(right.completed) || left.title.localeCompare(right.title));
}

function getAssignmentsByDate(date) {
  return state.planner.assignments
    .filter((assignment) => assignment.date === date)
    .map((assignment) => ({ ...assignment, chapter: getChapter(assignment.chapterId) }))
    .filter((assignment) => assignment.chapter)
    .sort((left, right) => Number(left.chapter.completed) - Number(right.chapter.completed));
}

function getAssignmentsInMonth(monthKey) {
  return state.planner.assignments.filter((assignment) => monthKeyFromDate(assignment.date) === monthKey).length;
}

function getPendingRevisions() {
  return state.revisions
    .filter((revision) => !revision.reviewedAt)
    .slice()
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate));
}

function getUpcomingAssignments(limit = 5) {
  return state.planner.assignments
    .filter((assignment) => assignment.date >= todayISO())
    .map((assignment) => ({ ...assignment, chapter: getChapter(assignment.chapterId) }))
    .filter((assignment) => assignment.chapter)
    .sort((left, right) => left.date.localeCompare(right.date))
    .slice(0, limit);
}

function getMockStats() {
  if (!state.mockTests.length) {
    return { averagePercent: 0, bestScore: "", latestScore: "" };
  }
  const ordered = state.mockTests.slice().sort((left, right) => left.date.localeCompare(right.date));
  const percents = ordered.map((test) => (test.score / test.maxScore) * 100);
  const average = percents.reduce((sum, value) => sum + value, 0) / percents.length;
  const best = state.mockTests.reduce((current, test) => ((test.score / test.maxScore) > (current.score / current.maxScore) ? test : current));
  const latest = ordered[ordered.length - 1];
  return {
    averagePercent: Math.round(average),
    bestScore: `${best.score}/${best.maxScore}`,
    latestScore: `${latest.score}/${latest.maxScore}`,
  };
}

function getFilteredColleges() {
  const filtered = collegesData.filter((college) => {
    const haystack = `${college.name} ${college.city} ${college.region} ${college.campus}`.toLowerCase();
    return haystack.includes(ui.collegeSearch);
  });

  return filtered.sort((left, right) => {
    if (ui.collegeSort === "alphabetical") {
      return left.name.localeCompare(right.name);
    }
    if (ui.collegeSort === "budget") {
      return parseBudgetStart(left.budget) - parseBudgetStart(right.budget);
    }
    return parseCutoff(right.cutoffs[2025].eu) - parseCutoff(left.cutoffs[2025].eu);
  });
}

function getMonthData(monthKey) {
  const [year, month] = monthKey.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const days = [];

  for (let index = startOffset; index > 0; index -= 1) {
    const date = new Date(year, month - 1, 1 - index);
    days.push({ date, iso: dateToISO(date), inMonth: false });
  }

  for (let day = 1; day <= lastDay.getDate(); day += 1) {
    const date = new Date(year, month - 1, day);
    days.push({ date, iso: dateToISO(date), inMonth: true });
  }

  while (days.length % 7 !== 0) {
    const overflowIndex = days.length - (startOffset + lastDay.getDate()) + 1;
    const date = new Date(year, month - 1, lastDay.getDate() + overflowIndex);
    days.push({ date, iso: dateToISO(date), inMonth: false });
  }

  return {
    label: firstDay.toLocaleDateString(undefined, { month: "long", year: "numeric" }),
    days,
  };
}

function renderAssignmentStack(assignments) {
  if (!assignments.length) {
    return `<div class="empty-state">Nothing is locked in for today yet. Move one chapter from the checklist into the calendar.</div>`;
  }

  return assignments
    .map(
      (assignment) => `
      <article class="calendar-assignment">
        <div>
          <strong>${escapeHtml(assignment.chapter.title)}</strong>
          <p>${getSubject(assignment.chapter.subject).label} | ${assignment.chapter.hours}h</p>
        </div>
      </article>
    `
    )
    .join("");
}

function shortDateForChart(dateString) {
  const date = new Date(`${dateString}T00:00:00`);
  return `${date.getMonth() + 1}/${date.getDate()}`;
}

function formatCutoff(value) {
  return value || value === 0 ? Number(value).toFixed(1).replace(".0", "") : "N/A";
}

function readableShortDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
}

function readableLongDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function percentage(value) {
  return Math.round(value);
}

function toPercent(score, maxScore) {
  return Math.round((score / maxScore) * 100);
}

function updateNavBadge(key, text) {
  const badge = document.querySelector(`[data-nav-badge="${key}"]`);
  if (badge) {
    badge.textContent = text;
  }
}

function getSubject(subjectId) {
  return SUBJECTS.find((subject) => subject.id === subjectId);
}

function getChapter(chapterId) {
  return state.chapters.find((chapter) => chapter.id === chapterId);
}

function parseBudgetStart(budget) {
  return Number(String(budget).match(/\d[\d,]*/)?.[0].replace(/,/g, "")) || 0;
}

function parseCutoff(value) {
  return Number(value) || 0;
}

function uid(prefix) {
  if (globalThis.crypto?.randomUUID) {
    return `${prefix}-${globalThis.crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function todayISO() {
  return dateToISO(new Date());
}

function dateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function monthKeyFromDate(dateString) {
  return String(dateString).slice(0, 7);
}

function shiftMonth(monthKey, step) {
  const [year, month] = monthKey.split("-").map(Number);
  const date = new Date(year, month - 1 + step, 1);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return dateToISO(date);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function readTabFromHash() {
  const hash = String(globalThis.location?.hash || "").replace("#", "");
  const validTabs = new Set(["dashboard", "checklist", "calendar", "revision", "tests", "colleges"]);
  return validTabs.has(hash) ? hash : "dashboard";
}

function syncHash() {
  if (globalThis.location && globalThis.location.hash !== `#${ui.activeTab}`) {
    globalThis.history.replaceState(null, "", `#${ui.activeTab}`);
  }
}
