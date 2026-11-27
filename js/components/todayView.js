// Direction App - Daily Decision Engine View & Energy-Based Task Selection
import { Icons } from "../icons.js";
import { store } from "../state.js";
import { getDailyThreeActions } from "../decisionEngine.js";

export function renderTodayView() {
  const goal = store.getActiveGoal();
  const state = store.getState();
  const user = state.user;
  const currentEnergy = user.energy || "high";

  const energyOptions = [
    { key: "very_low", label: "Very Low", icon: Icons.batteryLow("w-4 h-4") },
    { key: "low", label: "Low", icon: Icons.batteryLow("w-4 h-4") },
    { key: "medium", label: "Medium", icon: Icons.batteryMed("w-4 h-4") },
    { key: "high", label: "High", icon: Icons.batteryHigh("w-4 h-4") },
    { key: "very_high", label: "Very High", icon: Icons.zap("w-4 h-4") }
  ];

  const actions = getDailyThreeActions(goal, currentEnergy);

  return `
    <div class="today-container">
      <div class="today-header">
        <div class="today-top-row">
          <div>
            <div class="badge badge-stage-now" style="margin-bottom: 0.5rem;">Daily Decision Engine</div>
            <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 850; letter-spacing: -0.03em;">
              What should I do today?
            </h1>
            <p class="today-subtext">
              Direction selects the <strong style="color: var(--accent-cyan);">3 most valuable actions</strong> tailored to your energy level.
            </p>
          </div>

          <!-- Energy Selector (Requirement 8) -->
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem;">
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">
              Current Energy Level
            </span>
            <div class="energy-group">
              ${energyOptions.map((opt) => `
                <button class="energy-chip ${currentEnergy === opt.key ? "active" : ""}" data-energy="${opt.key}" onclick="window.selectEnergy('${opt.key}')">
                  ${opt.icon}
                  <span>${opt.label}</span>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- 3 High Leverage Action Cards -->
      <div class="actions-list" id="todayActionsList">
        ${actions.length === 0 ? `
          <div class="glass-card" style="text-align: center; padding: 3rem 1.5rem;">
            <div style="color: var(--accent-emerald); margin-bottom: 1rem;">${Icons.checkCircle("w-10 h-10")}</div>
            <h3>All daily actions completed!</h3>
            <p style="color: var(--text-muted); margin-top: 0.5rem;">Take a well-deserved rest or reflect on today's progress.</p>
          </div>
        ` : actions.map((act) => renderActionCard(act)).join("")}
      </div>

      <!-- End of Day Reflection Banner (Requirement 12) -->
      <div class="glass-card" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: gap; gap: 1.5rem; background: linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(13, 18, 29, 0.7) 100%); border-color: rgba(139, 92, 246, 0.3);">
        <div>
          <span class="badge" style="background: rgba(139, 92, 246, 0.2); color: var(--accent-violet); margin-bottom: 0.5rem;">
            Daily Reflection
          </span>
          <h3 style="font-size: 1.2rem; font-weight: 750;">Wrap up with the 3-question daily debrief</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-top: 0.25rem;">
            Record what you accomplished, what blocked you, and what should adjust tomorrow.
          </p>
        </div>
        <button id="btnOpenReflection" class="btn btn-quantum">
          ${Icons.sparkles("w-4 h-4")}
          <span>Complete Reflection</span>
        </button>
      </div>
    </div>
  `;
}

function renderActionCard(act) {
  return `
    <div class="action-card ${act.completed ? "completed" : ""}" id="actionCard_${act.id}">
      <div class="action-card-header">
        <div>
          <div class="action-rank">Action 0${act.rank} • Priority Focus</div>
          <h3 class="action-title">${act.title}</h3>
        </div>
        <span class="badge badge-stage-now">${act.duration} mins</span>
      </div>

      <div class="action-meta">
        <span class="meta-pill">
          ${Icons.target("w-3.5 h-3.5 text-cyan")}
          <span>${act.milestoneTitle}</span>
        </span>
        <span class="meta-pill">
          ${Icons.calendar("w-3.5 h-3.5")}
          <span>Target: ${act.milestoneDeadline}</span>
        </span>
        <span class="meta-pill">
          ${Icons.zap("w-3.5 h-3.5 text-amber")}
          <span style="text-transform: capitalize;">${act.energy} Energy</span>
        </span>
      </div>

      <!-- Contextual Explanation (Requirement 5) -->
      <div class="action-explanation">
        <strong>Why this matters today:</strong> ${act.explanation}
      </div>

      <!-- Action Buttons -->
      <div class="action-buttons">
        <button class="btn btn-primary btn-sm" onclick="window.enterFocusMode('${act.id}', '${encodeURIComponent(act.title)}', '${encodeURIComponent(act.milestoneTitle)}', ${act.duration})">
          ${Icons.play("w-4 h-4")}
          <span>Start Focus Mode</span>
        </button>

        <button class="btn btn-secondary btn-sm" onclick="window.completeAction('${act.id}')">
          ${Icons.check("w-4 h-4 text-emerald")}
          <span>Complete</span>
        </button>

        <button class="btn btn-ghost btn-sm" onclick="window.skipAction('${act.id}')" title="Skip task and view Time Ripple">
          ${Icons.ripple("w-4 h-4 text-rose")}
          <span>Skip</span>
        </button>

        <button class="btn btn-ghost btn-sm" onclick="window.rescheduleAction('${act.id}')" title="Reschedule for 2 days">
          ${Icons.clock("w-4 h-4")}
          <span>Reschedule</span>
        </button>

        <button class="btn btn-ghost btn-sm" onclick="window.replaceAction('${act.id}')" title="Replace with another task">
          ${Icons.refresh("w-4 h-4")}
          <span>Replace</span>
        </button>

        <button class="btn btn-ghost btn-sm" onclick="window.partialAction('${act.id}')" title="Mark 50% partial progress">
          ${Icons.checkCircle("w-4 h-4 text-cyan")}
          <span>50% Done</span>
        </button>
      </div>
    </div>
  `;
}

export function attachTodayEvents() {
  window.selectEnergy = (energyKey) => {
    store.setUserEnergy(energyKey);
    window.refreshCurrentView?.();
  };

  window.completeAction = (taskId) => {
    store.completeTask(taskId);
    window.showToast?.("Action completed! Momentum increased.");
    window.refreshCurrentView?.();
  };

  window.skipAction = (taskId) => {
    if (confirm("Skipping this task may cause downstream ripple delays. Proceed?")) {
      store.skipTask(taskId);
      window.showToast?.("Task skipped. Time Ripple calculated.");
      window.location.hash = "#simulation";
    }
  };

  window.rescheduleAction = (taskId) => {
    store.rescheduleTask(taskId, 2);
    window.showToast?.("Task postponed by 2 days.");
    window.refreshCurrentView?.();
  };

  window.replaceAction = (taskId) => {
    const newTitle = prompt("Enter replacement task:");
    if (newTitle && newTitle.trim()) {
      store.replaceTask(taskId, newTitle.trim());
      window.showToast?.("Task replaced.");
      window.refreshCurrentView?.();
    }
  };

  window.partialAction = (taskId) => {
    store.setTaskPartial(taskId, 50);
    window.showToast?.("Marked as 50% completed.");
    window.refreshCurrentView?.();
  };

  document.getElementById("btnOpenReflection")?.addEventListener("click", () => {
    document.getElementById("reflectionModal")?.classList.add("open");
  });
}
