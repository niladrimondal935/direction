// Direction App - Progress Visualization Dashboard, Orbital Progress & Goal Health
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderInsightsView() {
  const goal = store.getActiveGoal();
  const state = store.getState();
  const user = state.user;
  if (!goal) return `<div>No goal selected</div>`;

  const milestones = goal.milestones || [];
  const completedCount = milestones.filter((m) => m.status === "completed").length;
  const inProgressCount = milestones.filter((m) => m.status === "in_progress").length;
  const pendingCount = milestones.filter((m) => m.status === "pending").length;

  let totalEst = 0;
  let totalComp = 0;
  milestones.forEach((m) => {
    totalEst += m.estimatedHours || 20;
    totalComp += m.completedHours || 0;
  });
  const overallPercent = totalEst > 0 ? Math.round((totalComp / totalEst) * 100) : 0;

  const healthClass = goal.health || "healthy";
  const healthLabel = healthClass === "healthy" ? "Healthy Trajectory" : healthClass === "at_risk" ? "At Risk" : "Falling Behind";

  const activityLog = state.activityLog || [];

  return `
    <div class="simulation-container">
      <div style="margin-bottom: 2.5rem;">
        <div class="badge badge-stage-now" style="margin-bottom: 0.5rem;">Telemetry & Biometrics</div>
        <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 850; letter-spacing: -0.03em;">
          Progress & Goal Health System
        </h1>
        <p style="color: var(--text-muted); font-size: 1.05rem; margin-top: 0.5rem;">
          Real-time diagnostics tracking execution velocity, momentum, and downstream delivery buffers.
        </p>
      </div>

      <!-- Top Metric Cards Grid -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 1.25rem; margin-bottom: 2.5rem;">
        <div class="glass-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Overall Progress</span>
            ${Icons.target("w-4 h-4 text-cyan")}
          </div>
          <div style="font-size: 2.2rem; font-weight: 850; font-family: var(--font-mono); color: var(--accent-cyan);">
            ${overallPercent}%
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
            ${totalComp}h of ~${totalEst}h invested
          </div>
        </div>

        <div class="glass-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Active Streak</span>
            ${Icons.flame("w-4 h-4 text-amber")}
          </div>
          <div style="font-size: 2.2rem; font-weight: 850; font-family: var(--font-mono); color: var(--accent-amber);">
            ${user.streak || 14} <span style="font-size: 1.1rem; font-weight: 600;">Days</span>
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
            Continuous daily focus record
          </div>
        </div>

        <div class="glass-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Velocity Momentum</span>
            ${Icons.zap("w-4 h-4 text-emerald")}
          </div>
          <div style="font-size: 2.2rem; font-weight: 850; font-family: var(--font-mono); color: var(--accent-emerald);">
            ${goal.momentum || 82}%
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
            85% execution adherence rate
          </div>
        </div>

        <div class="glass-card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-dim); text-transform: uppercase;">Milestones Delivered</span>
            ${Icons.checkCircle("w-4 h-4 text-purple")}
          </div>
          <div style="font-size: 2.2rem; font-weight: 850; font-family: var(--font-mono); color: var(--accent-purple);">
            ${completedCount} / ${milestones.length}
          </div>
          <div style="font-size: 0.8rem; color: var(--text-muted); margin-top: 0.25rem;">
            ${inProgressCount} in progress • ${pendingCount} pending
          </div>
        </div>
      </div>

      <!-- Centerpiece: Orbital Progress Visualizer & Goal Health Factor Diagnostics -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(360px, 1fr)); gap: 2rem; margin-bottom: 3rem; align-items: center;">
        
        <!-- Orbital Progress Visualizer (Requirement 9) -->
        <div class="glass-card" style="display: flex; flex-direction: column; align-items: center; padding: 2.5rem 1.5rem; text-align: center;">
          <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.35rem;">Orbital Milestone Radii</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 2rem;">
            Satellites represent roadmap milestones orbiting around your core objective.
          </p>

          <div class="orbital-container">
            <div class="orbit-ring orbit-ring-1"></div>
            <div class="orbit-ring orbit-ring-2"></div>
            <div class="orbit-ring orbit-ring-3"></div>

            <div class="orbital-sun">
              <div class="orbital-sun-percent">${overallPercent}%</div>
              <div class="orbital-sun-label">Achieved</div>
            </div>

            <!-- Satellites -->
            ${milestones.map((m, i) => {
              const ringRadius = 110 + (i % 3) * 55;
              const angle = (i / milestones.length) * (2 * Math.PI) - Math.PI / 2;
              const satX = 230 + Math.cos(angle) * ringRadius - 16;
              const satY = 230 + Math.sin(angle) * ringRadius - 16;
              const isDone = m.status === "completed";

              return `
                <div class="orbital-satellite" style="left: ${satX}px; top: ${satY}px; border-color: ${isDone ? "var(--accent-emerald)" : "var(--accent-cyan)"};" title="${m.title} (${m.progress || 0}%)" onclick="window.location.hash='#canvas'">
                  <span style="font-size: 0.7rem; font-weight: 800; color: ${isDone ? "var(--accent-emerald)" : "var(--accent-cyan)"};">
                    ${isDone ? Icons.check("w-3 h-3") : i + 1}
                  </span>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Goal Health System (Requirement 10) -->
        <div class="glass-card" style="padding: 2.25rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
            <div class="health-pill ${healthClass}">
              <span class="status-dot"></span>
              <span>${healthLabel}</span>
            </div>
            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-dim); font-family: var(--font-mono);">
              Score: ${goal.healthScore || 85}/100
            </span>
          </div>

          <h3 style="font-size: 1.4rem; font-weight: 800; margin-bottom: 0.75rem;">
            ${goal.title}
          </h3>

          <div class="action-explanation" style="margin-bottom: 1.5rem;">
            <strong>Algorithmic Health Rationale:</strong><br />
            “${goal.healthReason}”
          </div>

          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
                <span style="color: var(--text-muted);">Deadline Proximity Buffer</span>
                <span style="font-weight: 700; color: var(--accent-cyan);">Healthy (18d buffer)</span>
              </div>
              <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden;">
                <div style="width: 82%; height: 100%; background: var(--accent-cyan);"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
                <span style="color: var(--text-muted);">Weekly Adherence & Consistency</span>
                <span style="font-weight: 700; color: var(--accent-emerald);">88% High</span>
              </div>
              <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden;">
                <div style="width: 88%; height: 100%; background: var(--accent-emerald);"></div>
              </div>
            </div>

            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem;">
                <span style="color: var(--text-muted);">Remaining Workload Density</span>
                <span style="font-weight: 700; color: var(--accent-purple);">Manageable (~1.1h/day)</span>
              </div>
              <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.08); border-radius: 3px; overflow: hidden;">
                <div style="width: 72%; height: 100%; background: var(--accent-purple);"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Consistency Heatmap Matrix (Requirement 9) -->
      <div class="glass-card" style="padding: 2rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
          <div>
            <h3 style="font-size: 1.2rem; font-weight: 800;">28-Day Execution Heatmap</h3>
            <p style="font-size: 0.85rem; color: var(--text-muted);">
              Daily time invested into roadmap actions over the past 4 weeks.
            </p>
          </div>
          <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.75rem; color: var(--text-dim);">
            <span>Less</span>
            <span class="heatmap-cell" style="width: 12px; height: 12px;"></span>
            <span class="heatmap-cell" data-intensity="1" style="width: 12px; height: 12px;"></span>
            <span class="heatmap-cell" data-intensity="2" style="width: 12px; height: 12px;"></span>
            <span class="heatmap-cell" data-intensity="3" style="width: 12px; height: 12px;"></span>
            <span class="heatmap-cell" data-intensity="4" style="width: 12px; height: 12px;"></span>
            <span>More</span>
          </div>
        </div>

        <div class="heatmap-grid">
          ${activityLog.map((log) => `
            <div class="heatmap-cell" data-intensity="${log.intensity}" title="${log.date}: ${log.hours} hours"></div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}
