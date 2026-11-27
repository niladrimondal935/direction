// Direction App - Future Simulation, Time Ripple & "What If?" Mode View
import { Icons } from "../icons.js";
import { store } from "../state.js";
import { calculateScenarios, calculateTimeRipple, evaluateWhatIfScenario } from "../simulationEngine.js";

let simulatedSkipDays = 3;

export function renderSimulationView() {
  const goal = store.getActiveGoal();
  if (!goal) return `<div>No active goal</div>`;

  const scenarios = calculateScenarios(goal, goal.dailyTimeMinutes || 60);
  const rippleNodes = calculateTimeRipple(goal.milestones, simulatedSkipDays);
  const activeScenario = store.getState().simulationSettings?.activeScenario;

  return `
    <div class="simulation-container">
      <div style="margin-bottom: 2rem;">
        <div class="badge badge-stage-next" style="margin-bottom: 0.5rem;">Signature Predictive Architecture</div>
        <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 850; letter-spacing: -0.03em;">
          Future Simulation & Time Ripple
        </h1>
        <p style="color: var(--text-muted); font-size: 1.05rem; max-width: 720px; margin-top: 0.5rem;">
          Visualize how variations in consistency ripple through your roadmap. Explore planning trajectories and test hypothetical decisions.
        </p>
      </div>

      <!-- Planning Scenarios Disclaimer (Requirement 4) -->
      <div class="sim-disclaimer">
        ${Icons.help("w-5 h-5")}
        <div>
          <strong>Planning Scenarios Notice:</strong> These trajectories are calculated models derived from your entered workload (~${scenarios?.remainingHours || 80}h remaining), stated deadlines, and habit velocity. They are structured planning scenarios designed to inform today's decisions, not deterministic predictions.
        </div>
      </div>

      <!-- Active What-If Banner if active -->
      ${activeScenario ? `
        <div class="glass-card" style="margin-bottom: 2rem; border-color: var(--accent-purple); background: rgba(139, 92, 246, 0.12); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <div style="font-size: 0.8rem; font-weight: 800; color: var(--accent-purple); text-transform: uppercase;">
              Active “What If?” Scenario
            </div>
            <div style="font-size: 1.15rem; font-weight: 750;">${activeScenario.title}</div>
            <div style="font-size: 0.85rem; color: var(--text-muted);">${activeScenario.verdict}</div>
          </div>
          <div style="display: flex; gap: 0.65rem;">
            <button id="btnApplyScenarioPermanently" class="btn btn-primary btn-sm">
              ${Icons.check("w-4 h-4")} Apply Permanently
            </button>
            <button id="btnDiscardActiveScenario" class="btn btn-secondary btn-sm">
              ${Icons.x("w-4 h-4")} Discard Scenario
            </button>
          </div>
        </div>
      ` : ""}

      <!-- 3 Planning Scenarios (Requirement 4) -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <h2 style="font-size: 1.4rem; font-weight: 800;">Three Planning Scenarios</h2>
        <button id="btnOpenWhatIfModal" class="btn btn-quantum btn-sm">
          ${Icons.sparkles("w-4 h-4")}
          <span>Explore “What If?” Scenarios</span>
        </button>
      </div>

      <div class="path-cards-grid">
        <!-- Path A - Consistent -->
        <div class="path-card path-consistent">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span class="badge" style="background: rgba(0, 242, 254, 0.15); color: var(--accent-cyan);">Path A</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-cyan);">${scenarios.pathA.probability}</span>
          </div>
          <div class="path-name" style="margin-top: 0.75rem;">Consistent</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${scenarios.pathA.tagline}</div>
          <div class="path-completion-date" style="color: var(--accent-cyan);">${scenarios.pathA.completionDate}</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">${scenarios.pathA.description}</p>
        </div>

        <!-- Path B - Irregular -->
        <div class="path-card path-irregular">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span class="badge" style="background: rgba(245, 158, 11, 0.15); color: var(--accent-amber);">Path B</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-amber);">${scenarios.pathB.probability}</span>
          </div>
          <div class="path-name" style="margin-top: 0.75rem;">Irregular</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${scenarios.pathB.tagline}</div>
          <div class="path-completion-date" style="color: var(--accent-amber);">${scenarios.pathB.completionDate}</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">${scenarios.pathB.description}</p>
        </div>

        <!-- Path C - Accelerated -->
        <div class="path-card path-accelerated">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span class="badge" style="background: rgba(16, 185, 129, 0.15); color: var(--accent-emerald);">Path C</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent-emerald);">${scenarios.pathC.probability}</span>
          </div>
          <div class="path-name" style="margin-top: 0.75rem;">Accelerated</div>
          <div style="font-size: 0.85rem; color: var(--text-muted);">${scenarios.pathC.tagline}</div>
          <div class="path-completion-date" style="color: var(--accent-emerald);">${scenarios.pathC.completionDate}</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">${scenarios.pathC.description}</p>
        </div>
      </div>

      <!-- Time Ripple Interactive Feature (Requirement 6) -->
      <div class="ripple-visualizer-box">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.5rem;">
          <div>
            <div class="badge" style="background: rgba(244, 63, 94, 0.15); color: var(--accent-rose); margin-bottom: 0.35rem;">
              Signature Feature • Time Ripple
            </div>
            <h2 style="font-size: 1.5rem; font-weight: 800;">Downstream Ripple Propagation</h2>
            <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.25rem;">
              Observe in real-time how skipping days ripples across future milestone dates.
            </p>
          </div>

          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <button class="btn btn-secondary btn-sm ${simulatedSkipDays === 1 ? "active" : ""}" onclick="window.setRippleSkip(1)">Skip 1 Day</button>
            <button class="btn btn-secondary btn-sm ${simulatedSkipDays === 3 ? "active" : ""}" onclick="window.setRippleSkip(3)">Skip 3 Days</button>
            <button class="btn btn-secondary btn-sm ${simulatedSkipDays === 7 ? "active" : ""}" onclick="window.setRippleSkip(7)">Skip 7 Days</button>
            <button class="btn btn-ghost btn-sm" onclick="window.setRippleSkip(0)">Reset</button>
          </div>
        </div>

        <!-- Ripple Timeline Nodes Comparison -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
          ${rippleNodes.map((rn) => `
            <div class="glass-card" style="padding: 1rem; border-color: ${rn.rippleActive ? "rgba(244, 63, 94, 0.4)" : "var(--border-subtle)"};">
              <div style="font-size: 0.75rem; font-weight: 800; color: ${rn.status === "completed" ? "var(--accent-emerald)" : "var(--accent-cyan)"}; margin-bottom: 0.25rem;">
                ${rn.status === "completed" ? "COMPLETED" : "ROADMAP NODE"}
              </div>
              <div style="font-size: 0.95rem; font-weight: 750; margin-bottom: 0.65rem;">${rn.title}</div>

              <div style="display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.8rem;">
                <div style="display: flex; justify-content: space-between; color: var(--text-dim);">
                  <span>Original:</span>
                  <span style="font-family: var(--font-mono);">${rn.originalDate}</span>
                </div>
                <div style="display: flex; justify-content: space-between; font-weight: 700; color: ${rn.rippleActive ? "var(--accent-rose)" : "var(--text-main)"};">
                  <span>Adjusted:</span>
                  <span style="font-family: var(--font-mono);">${rn.adjustedDate} ${rn.delayDays > 0 ? `(+${rn.delayDays}d)` : ""}</span>
                </div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

export function attachSimulationEvents() {
  window.setRippleSkip = (days) => {
    simulatedSkipDays = days;
    window.refreshCurrentView?.();
  };

  document.getElementById("btnOpenWhatIfModal")?.addEventListener("click", () => {
    document.getElementById("whatIfModal")?.classList.add("open");
  });

  document.getElementById("btnApplyScenarioPermanently")?.addEventListener("click", () => {
    const scenario = store.getState().simulationSettings?.activeScenario;
    if (scenario) {
      scenario.applyPermanently = true;
      store.applyWhatIfScenario(scenario);
      window.showToast?.("Scenario permanently applied to your roadmap.");
      window.refreshCurrentView?.();
    }
  });

  document.getElementById("btnDiscardActiveScenario")?.addEventListener("click", () => {
    store.discardWhatIfScenario();
    window.showToast?.("Scenario discarded. Reverted to standard roadmap.");
    window.refreshCurrentView?.();
  });
}
