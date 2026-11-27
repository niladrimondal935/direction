// Direction App - Conversational Interactive Onboarding Wizard
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderOnboardingModal() {
  const lifeAreas = [
    "Education", "Career", "Fitness", "Finance",
    "Creativity", "Personal projects", "Skills", "Habits", "Other"
  ];

  return `
    <div id="onboardingModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 680px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div class="brand-icon">${Icons.compass("w-4 h-4")}</div>
            <h2 class="modal-title">Design Your Direction</h2>
          </div>
          <button id="btnCloseOnboarding" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <div id="onboardingStepIndicator" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;">
          <div class="step-dot active" data-step="1" style="flex: 1; height: 4px; background: var(--accent-cyan); border-radius: 2px;"></div>
          <div class="step-dot" data-step="2" style="flex: 1; height: 4px; background: rgba(255, 255, 255, 0.1); border-radius: 2px;"></div>
          <div class="step-dot" data-step="3" style="flex: 1; height: 4px; background: rgba(255, 255, 255, 0.1); border-radius: 2px;"></div>
          <div class="step-dot" data-step="4" style="flex: 1; height: 4px; background: rgba(255, 255, 255, 0.1); border-radius: 2px;"></div>
        </div>

        <form id="onboardingForm">
          <!-- Step 1: The Core Vision -->
          <div class="onboarding-step" data-step="1">
            <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem;">
              What are you trying to achieve?
            </h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.75rem;">
              Describe your major pursuit. Be as bold or focused as you wish.
            </p>

            <div class="form-group">
              <label class="form-label">Primary Goal or Milestone Target</label>
              <input type="text" id="obGoalTitle" class="form-input" placeholder="e.g., Master Full-Stack Web Development & Land Role" required value="Architect an Autonomous AI Agent Studio" />
            </div>

            <div class="form-group">
              <label class="form-label">How important is this pursuit to you? (1 to 10)</label>
              <div style="display: flex; align-items: center; gap: 1rem;">
                <input type="range" id="obImportance" min="1" max="10" value="9" style="flex: 1;" />
                <span id="obImportanceVal" style="font-weight: 800; font-size: 1.1rem; color: var(--accent-cyan); min-width: 30px;">9/10</span>
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; margin-top: 2rem;">
              <button type="button" class="btn btn-primary btnNextStep" data-next="2">
                <span>Continue</span> ${Icons.arrowRight("w-4 h-4")}
              </button>
            </div>
          </div>

          <!-- Step 2: Timeframe & Daily Commitment -->
          <div class="onboarding-step" data-step="2" style="display: none;">
            <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem;">
              When do you want to arrive?
            </h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.75rem;">
              A realistic deadline turns abstract hope into concrete trajectory.
            </p>

            <div class="form-group">
              <label class="form-label">Target Completion Date</label>
              <input type="date" id="obTargetDate" class="form-input" required />
            </div>

            <div class="form-group">
              <label class="form-label">How much time can you spend on it each day?</label>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 0.75rem; margin-top: 0.5rem;">
                <label class="time-radio-card" style="display: flex; flex-direction: column; align-items: center; padding: 0.85rem; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); cursor: pointer;">
                  <input type="radio" name="obDailyTime" value="30" />
                  <span style="font-weight: 700; margin-top: 0.35rem;">30 min</span>
                  <span style="font-size: 0.75rem; color: var(--text-dim);">Light</span>
                </label>
                <label class="time-radio-card" style="display: flex; flex-direction: column; align-items: center; padding: 0.85rem; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); cursor: pointer;">
                  <input type="radio" name="obDailyTime" value="45" />
                  <span style="font-weight: 700; margin-top: 0.35rem;">45 min</span>
                  <span style="font-size: 0.75rem; color: var(--text-dim);">Steady</span>
                </label>
                <label class="time-radio-card selected" style="display: flex; flex-direction: column; align-items: center; padding: 0.85rem; background: rgba(0, 242, 254, 0.12); border: 1px solid var(--accent-cyan); border-radius: var(--radius-md); cursor: pointer;">
                  <input type="radio" name="obDailyTime" value="60" checked />
                  <span style="font-weight: 700; margin-top: 0.35rem; color: var(--accent-cyan);">60 min</span>
                  <span style="font-size: 0.75rem; color: var(--accent-cyan);">Optimal</span>
                </label>
                <label class="time-radio-card" style="display: flex; flex-direction: column; align-items: center; padding: 0.85rem; background: rgba(255, 255, 255, 0.04); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); cursor: pointer;">
                  <input type="radio" name="obDailyTime" value="90" />
                  <span style="font-weight: 700; margin-top: 0.35rem;">90 min</span>
                  <span style="font-size: 0.75rem; color: var(--text-dim);">Accelerated</span>
                </label>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
              <button type="button" class="btn btn-secondary btnPrevStep" data-prev="1">
                ${Icons.arrowLeft("w-4 h-4")} Back
              </button>
              <button type="button" class="btn btn-primary btnNextStep" data-next="3">
                <span>Continue</span> ${Icons.arrowRight("w-4 h-4")}
              </button>
            </div>
          </div>

          <!-- Step 3: Current Level & Obstacles -->
          <div class="onboarding-step" data-step="3" style="display: none;">
            <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem;">
              Current Baseline & Anticipated Friction
            </h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.75rem;">
              Direction accounts for your actual starting point and common pitfalls.
            </p>

            <div class="form-group">
              <label class="form-label">What is your current level?</label>
              <input type="text" id="obCurrentLevel" class="form-input" placeholder="e.g., Proficient in fundamentals, but need end-to-end architecture experience" value="Intermediate builder with prototypes" />
            </div>

            <div class="form-group">
              <label class="form-label">What obstacles usually stop you?</label>
              <input type="text" id="obObstacles" class="form-input" placeholder="e.g., Getting stuck in tutorial loops, lack of daily structure" value="Distractions, context switching, and overcomplicating initial scope" />
            </div>

            <div class="form-group">
              <label class="form-label">What deeply motivates you?</label>
              <input type="text" id="obMotivation" class="form-input" placeholder="e.g., Financial freedom, building high leverage systems" value="Creative autonomy and shipping tools that empower people" />
            </div>

            <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
              <button type="button" class="btn btn-secondary btnPrevStep" data-prev="2">
                ${Icons.arrowLeft("w-4 h-4")} Back
              </button>
              <button type="button" class="btn btn-primary btnNextStep" data-next="4">
                <span>Continue</span> ${Icons.arrowRight("w-4 h-4")}
              </button>
            </div>
          </div>

          <!-- Step 4: Life Areas & Generate Direction -->
          <div class="onboarding-step" data-step="4" style="display: none;">
            <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.5rem;">
              Select Life Areas
            </h3>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.75rem;">
              Which domains does this goal impact? Select all that apply.
            </p>

            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 0.75rem; margin-bottom: 2rem;">
              ${lifeAreas.map((area, i) => `
                <label class="life-area-chip" style="display: flex; align-items: center; gap: 0.5rem; padding: 0.65rem 0.85rem; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); cursor: pointer;">
                  <input type="checkbox" name="obLifeArea" value="${area}" ${i < 3 ? "checked" : ""} />
                  <span style="font-size: 0.85rem; font-weight: 600;">${area}</span>
                </label>
              `).join("")}
            </div>

            <div style="display: flex; justify-content: space-between; margin-top: 2rem;">
              <button type="button" class="btn btn-secondary btnPrevStep" data-prev="3">
                ${Icons.arrowLeft("w-4 h-4")} Back
              </button>
              <button type="submit" class="btn btn-primary btn-lg" style="box-shadow: var(--glow-cyan);">
                ${Icons.sparkles("w-5 h-5")}
                <span>Generate My Direction</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function attachOnboardingEvents() {
  const modal = document.getElementById("onboardingModal");
  if (!modal) return;

  // Set default target date to +120 days
  const targetDateInput = document.getElementById("obTargetDate");
  if (targetDateInput && !targetDateInput.value) {
    const d = new Date();
    d.setDate(d.getDate() + 120);
    targetDateInput.value = d.toISOString().split("T")[0];
  }

  // Importance slider label
  const range = document.getElementById("obImportance");
  const rangeVal = document.getElementById("obImportanceVal");
  range?.addEventListener("input", () => {
    if (rangeVal) rangeVal.textContent = `${range.value}/10`;
  });

  // Step navigation
  modal.querySelectorAll(".btnNextStep").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-next");
      goToStep(next);
    });
  });

  modal.querySelectorAll(".btnPrevStep").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prev = btn.getAttribute("data-prev");
      goToStep(prev);
    });
  });

  function goToStep(stepNum) {
    modal.querySelectorAll(".onboarding-step").forEach((step) => {
      step.style.display = step.getAttribute("data-step") === String(stepNum) ? "block" : "none";
    });
    modal.querySelectorAll(".step-dot").forEach((dot) => {
      const s = parseInt(dot.getAttribute("data-step"), 10);
      dot.style.background = s <= parseInt(stepNum, 10) ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.1)";
    });
  }

  // Close modal
  document.getElementById("btnCloseOnboarding")?.addEventListener("click", () => {
    modal.classList.remove("open");
  });

  // Form submission
  document.getElementById("onboardingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("obGoalTitle").value || "New Custom Pursuit";
    const targetDate = document.getElementById("obTargetDate").value;
    const importance = parseInt(document.getElementById("obImportance").value, 10) || 9;
    const currentLevel = document.getElementById("obCurrentLevel").value;
    const obstacles = document.getElementById("obObstacles").value;
    const motivation = document.getElementById("obMotivation").value;

    const dailyTimeEl = document.querySelector('input[name="obDailyTime"]:checked');
    const dailyMinutes = dailyTimeEl ? parseInt(dailyTimeEl.value, 10) : 60;

    const selectedAreas = Array.from(document.querySelectorAll('input[name="obLifeArea"]:checked')).map(el => el.value);

    // Generate custom 5-node roadmap tailored to user input
    const goalId = "goal_" + Date.now().toString(36);
    const newGoal = {
      id: goalId,
      title,
      category: selectedAreas[0] || "Career",
      lifeAreas: selectedAreas,
      targetDate,
      startDate: new Date().toISOString().split("T")[0],
      dailyTimeMinutes: dailyMinutes,
      importance,
      currentLevel,
      obstacles,
      motivation,
      health: "healthy",
      healthScore: 92,
      healthReason: "Roadmap initialized with optimal pacing and achievable buffer windows.",
      momentum: 75,
      milestones: [
        {
          id: "m_c1",
          title: "Foundations & Baseline Setup",
          stage: "now",
          description: "Establish core workspace, tooling, environment, and master initial fundamentals.",
          x: 80,
          y: 180,
          deadline: new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
          status: "in_progress",
          progress: 30,
          estimatedHours: 20,
          completedHours: 6,
          tasks: [
            { id: "t_c101", title: "Audit baseline skills and setup dedicated daily workspace", completed: true, energy: "low", duration: 30 },
            { id: "t_c102", title: "Complete initial core architecture review drills", completed: false, energy: "high", duration: 60, isDailyAction: true, priorityReason: "Direct foundation prerequisite unlocking upcoming deliverables." },
            { id: "t_c103", title: "Summarize notes and compile initial resource vault", completed: false, energy: "medium", duration: 40, isDailyAction: true, priorityReason: "Reinforces retention during early momentum phase." }
          ],
          notes: "Focus on consistent daily 45m blocks.",
          resourcesCount: 2,
          obstacles: obstacles || "Initial ramp-up friction.",
          alternativePath: null
        },
        {
          id: "m_c2",
          title: "Build First Practical Prototype",
          stage: "next",
          description: "Translate fundamentals into a concrete working implementation.",
          x: 360,
          y: 180,
          deadline: new Date(Date.now() + 35 * 86400000).toISOString().split("T")[0],
          status: "pending",
          progress: 0,
          estimatedHours: 25,
          completedHours: 0,
          tasks: [
            { id: "t_c201", title: "Draft wireframe or project specification schema", completed: false, energy: "medium", duration: 45 },
            { id: "t_c202", title: "Implement working core engine and test suite", completed: false, energy: "high", duration: 90 }
          ],
          notes: "Keep MVP scope compact.",
          resourcesCount: 1,
          obstacles: "Over-engineering early features.",
          alternativePath: null
        },
        {
          id: "m_c3",
          title: "System Refinement & Polish",
          stage: "milestone",
          description: "Stress-test, refactor, and incorporate feedback from real tests.",
          x: 640,
          y: 180,
          deadline: new Date(Date.now() + 65 * 86400000).toISOString().split("T")[0],
          status: "pending",
          progress: 0,
          estimatedHours: 30,
          completedHours: 0,
          tasks: [
            { id: "t_c301", title: "Benchmark performance and remove bottlenecks", completed: false, energy: "high", duration: 60 }
          ],
          notes: "Measure latency and friction points.",
          resourcesCount: 1,
          obstacles: "Analysis paralysis.",
          alternativePath: {
            title: "Alternative Path: Rapid Public Beta Track",
            description: "Release minimal prototype to trusted peers early rather than waiting for full polish.",
            active: false,
            xOffset: 40,
            yOffset: 140
          }
        },
        {
          id: "m_c4",
          title: "Final Target Achievement",
          stage: "future",
          description: "Reach your defining goal milestone and celebrate completion.",
          x: 920,
          y: 180,
          deadline: targetDate,
          status: "pending",
          progress: 0,
          estimatedHours: 20,
          completedHours: 0,
          tasks: [
            { id: "t_c401", title: "Conduct final retrospective and document key learnings", completed: false, energy: "medium", duration: 45 }
          ],
          notes: "Review full journey from inception.",
          resourcesCount: 1,
          obstacles: "Late-stage fatigue.",
          alternativePath: null
        }
      ],
      connections: [
        { from: "m_c1", to: "m_c2" },
        { from: "m_c2", to: "m_c3" },
        { from: "m_c3", to: "m_c4" }
      ]
    };

    const state = store.getState();
    state.goals.unshift(newGoal);
    state.activeGoalId = goalId;
    store.save();

    modal.classList.remove("open");
    window.location.hash = "#canvas";
  });
}
