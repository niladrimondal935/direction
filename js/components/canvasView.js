// Direction App - The Direction Visual Interactive Canvas View & Mobile Timeline
import { Icons } from "../icons.js";
import { store } from "../state.js";
import { CanvasEngine } from "../canvasEngine.js";

let canvasEngineInstance = null;
let currentMobileViewMode = "canvas"; // default to 2D canvas, toggleable to timeline
let isCanvasFullscreen = false;

export function renderCanvasView() {
  const goal = store.getActiveGoal();
  const state = store.getState();
  const user = state.user || {};

  // ZERO STATE: If no goal exists yet, guide user to build their first Direction!
  if (!goal || !goal.milestones || goal.milestones.length === 0) {
    return `
      <div style="min-height: calc(100vh - 140px); display: flex; align-items: center; justify-content: center; padding: 2rem;">
        <div class="glass-card" style="max-width: 620px; text-align: center; padding: 3.5rem 2rem; border-color: rgba(0, 242, 254, 0.3); box-shadow: var(--shadow-depth);">
          <div style="margin-bottom: 1.5rem; display: flex; justify-content: center;">
            <div style="width: 72px; height: 72px; border-radius: 20px; background: var(--grad-future); display: flex; align-items: center; justify-content: center; color: #07090e; box-shadow: var(--glow-cyan);">
              ${Icons.compass("w-10 h-10")}
            </div>
          </div>

          <span class="badge badge-stage-now" style="margin-bottom: 1rem;">
            ${Icons.sparkles("w-3.5 h-3.5")} Clean Horizon • Start From Zero
          </span>

          <h2 style="font-size: clamp(1.8rem, 4vw, 2.4rem); font-weight: 850; line-height: 1.2; margin-bottom: 0.75rem;">
            Welcome, ${user.name || "Explorer"}.
          </h2>

          <p style="font-size: 1.05rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 2.25rem;">
            Your future is completely unmapped. Direction gives you the power to visually design a long-term goal, break it into high-leverage milestones, and simulate how today's decisions shape your trajectory.
          </p>

          <div style="display: flex; align-items: center; justify-content: center; gap: 1rem; flex-wrap: wrap;">
            <button id="btnZeroBuildDirection" class="btn btn-primary btn-lg" style="box-shadow: var(--glow-cyan);">
              ${Icons.target("w-5 h-5")}
              <span>Build My Direction</span>
            </button>

            <button id="btnZeroAddMilestone" class="btn btn-secondary btn-lg">
              ${Icons.plus("w-5 h-5 text-cyan")}
              <span>Add Custom Milestone</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const milestones = goal.milestones || [];

  return `
    <!-- Multi-Device View Mode Switcher (Mobile & Tablet) -->
    <div class="view-switcher-bar mobile-only">
      <button class="view-switcher-btn ${currentMobileViewMode === "canvas" ? "active" : ""}" id="btnSwitchCanvas">
        ${Icons.map("w-3.5 h-3.5")} Spatial Canvas
      </button>
      <button class="view-switcher-btn ${currentMobileViewMode === "timeline" ? "active" : ""}" id="btnSwitchTimeline">
        ${Icons.activity("w-3.5 h-3.5")} Timeline View
      </button>
    </div>

    <!-- Spatial Interactive Canvas Container -->
    <div class="canvas-viewport-container ${currentMobileViewMode === "timeline" ? "show-mobile-timeline" : ""}" id="canvasContainer">
      <!-- Stages Ribbon Header -->
      <div class="stages-ribbon desktop-only">
        <div class="stage-step active">
          <span class="badge badge-stage-now">NOW</span>
          <span>Current Focus</span>
        </div>
        <span class="stage-arrow">→</span>
        <div class="stage-step">
          <span class="badge badge-stage-next">NEXT</span>
          <span>Upcoming Step</span>
        </div>
        <span class="stage-arrow">→</span>
        <div class="stage-step">
          <span class="badge badge-stage-milestone">MILESTONES</span>
          <span>Intermediate Goals</span>
        </div>
        <span class="stage-arrow">→</span>
        <div class="stage-step">
          <span class="badge badge-stage-future">FUTURE</span>
          <span>End Vision</span>
        </div>
      </div>

      <!-- Canvas Pan & Zoom World -->
      <div class="canvas-world" id="canvasWorld">
        <!-- SVG Connections Layer -->
        <svg class="canvas-svg-layer" id="canvasSvgLayer"></svg>

        <!-- Milestones Node Graph -->
        ${milestones.map((m) => renderMilestoneNode(m, goal.id)).join("")}
      </div>

      <!-- Floating Canvas Toolbar -->
      <div class="canvas-toolbar">
        <button id="btnAddMilestoneBtn" class="btn btn-primary btn-sm">
          ${Icons.plus("w-4 h-4")}
          <span>Add Milestone</span>
        </button>

        <a href="#simulation" class="btn btn-quantum btn-sm">
          ${Icons.play("w-4 h-4")}
          <span>Simulate My Future</span>
        </a>
      </div>

      <!-- Corrected Maximise, Minimise, Zoom & Pan Controls -->
      <div class="canvas-zoom-controls desktop-only">
        <button id="btnZoomIn" class="btn-icon" title="Zoom In">${Icons.plus("w-4 h-4")}</button>
        <button id="btnZoomOut" class="btn-icon" title="Zoom Out">${Icons.minus("w-4 h-4")}</button>
        <button id="btnResetView" class="btn-icon" title="Center View">${Icons.compass("w-4 h-4")}</button>
        <button id="btnToggleFullscreen" class="btn-icon" title="Maximise Canvas (Fullscreen)">
          ${Icons.maximize("w-4 h-4")}
        </button>
      </div>
    </div>

    <!-- Mobile / Tablet Vertical Timeline Transformation -->
    <div class="mobile-vertical-timeline ${currentMobileViewMode === "timeline" ? "show-mobile-timeline" : ""}" id="mobileTimelineContainer">
      <div style="margin-bottom: 1.5rem; text-align: center;">
        <h2 style="font-size: 1.35rem; font-weight: 800;">${goal.title}</h2>
        <div style="display: flex; justify-content: center; align-items: center; gap: 0.5rem; margin-top: 0.5rem;">
          <span class="badge badge-stage-now">Interactive Timeline</span>
          <button id="btnMobileAddMilestone" class="btn btn-primary btn-sm">${Icons.plus("w-3 h-3")} Add Milestone</button>
        </div>
      </div>

      ${milestones.map((m, idx) => `
        <div class="timeline-v-item">
          ${idx < milestones.length - 1 ? '<div class="timeline-v-line"></div>' : ""}
          <div class="timeline-v-dot ${m.status === "completed" ? "completed" : ""}">
            ${m.status === "completed" ? Icons.check("w-3 h-3") : idx + 1}
          </div>
          <div class="glass-card" style="padding: 1.15rem; cursor: pointer;" onclick="window.openNodeModal('${m.id}')">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
              <span class="badge badge-stage-${m.stage || "milestone"}">${m.stage || "milestone"}</span>
              <span style="font-size: 0.75rem; color: var(--text-dim);">${m.deadline}</span>
            </div>
            <h4 style="font-size: 1.05rem; font-weight: 750; margin-bottom: 0.35rem;">${m.title}</h4>
            <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.45; margin-bottom: 0.75rem;">${m.description}</p>
            <div class="node-progress-bar">
              <div class="node-progress-fill" style="width: ${m.progress || 0}%;"></div>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-dim); margin-top: 0.5rem;">
              <span>${m.completedHours || 0}h / ${m.estimatedHours || 20}h</span>
              <span style="font-weight: 700; color: ${m.status === "completed" ? "var(--accent-emerald)" : "var(--accent-cyan)"};">
                ${m.status === "completed" ? "Completed" : `${m.progress || 0}%`}
              </span>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function renderMilestoneNode(m, goalId) {
  const isCompleted = m.status === "completed";
  const stageBadgeClass = `badge-stage-${m.stage || "milestone"}`;

  return `
    <div class="canvas-node status-${m.status || "pending"}" id="node_${m.id}" style="left: ${m.x || 100}px; top: ${m.y || 180}px;" data-id="${m.id}">
      <div class="node-header">
        <span class="badge ${stageBadgeClass}">${m.stage || "milestone"}</span>
        <div style="display: flex; align-items: center; gap: 0.35rem;">
          <button class="btn-icon btn-sm" style="width: 28px; height: 28px;" onclick="window.openNodeModal('${m.id}')" title="Edit milestone">
            ${Icons.edit("w-3.5 h-3.5")}
          </button>
          <div class="node-drag-indicator" title="Drag to reposition">
            ${Icons.dragHandle("w-4 h-4")}
          </div>
        </div>
      </div>

      <div class="node-title">${m.title}</div>
      <div class="node-description">${m.description || "No description provided."}</div>

      <div class="node-progress-bar">
        <div class="node-progress-fill" style="width: ${m.progress || 0}%;"></div>
      </div>

      <!-- Alternative Path Tag if present -->
      ${m.alternativePath ? `
        <div class="alternative-path-card" style="margin-bottom: 0.75rem;">
          <div class="alt-title">
            ${Icons.branch("w-3.5 h-3.5")}
            <span>${m.alternativePath.title}</span>
          </div>
          <div style="font-size: 0.7rem; color: var(--text-muted); margin-bottom: 0.35rem;">
            ${m.alternativePath.description}
          </div>
          <label style="display: flex; align-items: center; gap: 0.35rem; cursor: pointer; font-size: 0.75rem;">
            <input type="checkbox" ${m.alternativePath.active ? "checked" : ""} onchange="window.toggleAltPath('${m.id}')" />
            <span style="font-weight: 600;">Activate Track</span>
          </label>
        </div>
      ` : ""}

      <div class="node-footer">
        <div class="node-deadline">
          ${Icons.calendar("w-3.5 h-3.5")}
          <span>${m.deadline}</span>
        </div>

        <div class="node-actions">
          <button class="btn btn-ghost btn-sm" style="padding: 0.2rem 0.5rem; font-size: 0.75rem;" onclick="window.toggleMilestoneComplete('${m.id}')">
            ${isCompleted ? Icons.checkCircle("w-3.5 h-3.5 text-emerald") : Icons.target("w-3.5 h-3.5")}
            <span>${isCompleted ? "Done" : `${m.progress || 0}%`}</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initCanvasEngine() {
  // Empty state buttons handler
  document.getElementById("btnZeroBuildDirection")?.addEventListener("click", () => {
    document.getElementById("onboardingModal")?.classList.add("open");
  });

  document.getElementById("btnZeroAddMilestone")?.addEventListener("click", () => {
    window.openNodeModal(null);
  });

  const container = document.getElementById("canvasContainer");
  const world = document.getElementById("canvasWorld");
  const svgLayer = document.getElementById("canvasSvgLayer");
  if (!container || !world || !svgLayer) return;

  const goal = store.getActiveGoal();
  if (!goal) return;

  canvasEngineInstance = new CanvasEngine(container, world, svgLayer, {
    onNodePositionChange: (nodeId, x, y) => {
      store.updateMilestonePosition(goal.id, nodeId, x, y);
    }
  });

  // Attach drag listeners to all rendered nodes
  goal.milestones.forEach((m) => {
    const el = document.getElementById(`node_${m.id}`);
    if (el) {
      canvasEngineInstance.attachNodeDragging(el, m.id);
    }
  });

  // Initial connector line rendering
  canvasEngineInstance.renderConnections(goal);

  // Corrected Zoom In / Zoom Out / Reset Controls
  document.getElementById("btnZoomIn")?.addEventListener("click", () => canvasEngineInstance.zoomIn());
  document.getElementById("btnZoomOut")?.addEventListener("click", () => canvasEngineInstance.zoomOut());
  document.getElementById("btnResetView")?.addEventListener("click", () => canvasEngineInstance.resetView());

  // Corrected Maximise & Minimise Fullscreen Button
  const btnToggleFullscreen = document.getElementById("btnToggleFullscreen");
  btnToggleFullscreen?.addEventListener("click", () => {
    if (!document.fullscreenElement && !isCanvasFullscreen) {
      // Enter Fullscreen / Maximise
      if (container.requestFullscreen) {
        container.requestFullscreen().catch(() => {});
      }
      isCanvasFullscreen = true;
      btnToggleFullscreen.innerHTML = Icons.minimize("w-4 h-4");
      btnToggleFullscreen.title = "Minimise Canvas (Exit Fullscreen)";
      container.classList.add("canvas-fullscreen-active");
    } else {
      // Exit Fullscreen / Minimise
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      isCanvasFullscreen = false;
      btnToggleFullscreen.innerHTML = Icons.maximize("w-4 h-4");
      btnToggleFullscreen.title = "Maximise Canvas (Fullscreen)";
      container.classList.remove("canvas-fullscreen-active");
    }
  });

  // Document fullscreen change listener
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && btnToggleFullscreen) {
      isCanvasFullscreen = false;
      btnToggleFullscreen.innerHTML = Icons.maximize("w-4 h-4");
      btnToggleFullscreen.title = "Maximise Canvas (Fullscreen)";
      container.classList.remove("canvas-fullscreen-active");
    }
  });

  // View Switcher (Timeline vs Spatial Canvas)
  document.getElementById("btnSwitchTimeline")?.addEventListener("click", () => {
    currentMobileViewMode = "timeline";
    container.classList.add("show-mobile-timeline");
    document.getElementById("mobileTimelineContainer")?.classList.add("show-mobile-timeline");
    document.getElementById("btnSwitchTimeline")?.classList.add("active");
    document.getElementById("btnSwitchCanvas")?.classList.remove("active");
  });

  document.getElementById("btnSwitchCanvas")?.addEventListener("click", () => {
    currentMobileViewMode = "canvas";
    container.classList.remove("show-mobile-timeline");
    document.getElementById("mobileTimelineContainer")?.classList.remove("show-mobile-timeline");
    document.getElementById("btnSwitchCanvas")?.classList.add("active");
    document.getElementById("btnSwitchTimeline")?.classList.remove("active");
    canvasEngineInstance.renderConnections(store.getActiveGoal());
  });

  // Add Milestone buttons
  const openAdd = () => {
    window.openNodeModal(null);
  };
  document.getElementById("btnAddMilestoneBtn")?.addEventListener("click", openAdd);
  document.getElementById("btnMobileAddMilestone")?.addEventListener("click", openAdd);

  // Expose global helpers
  window.toggleMilestoneComplete = (milestoneId) => {
    const m = goal.milestones.find((node) => node.id === milestoneId);
    if (!m) return;
    const isNowDone = m.status !== "completed";
    store.updateMilestone(goal.id, milestoneId, {
      status: isNowDone ? "completed" : "in_progress",
      progress: isNowDone ? 100 : 50
    });
    const el = document.getElementById(`node_${milestoneId}`);
    if (el && isNowDone) {
      el.classList.add("glow-finish");
      setTimeout(() => el.classList.remove("glow-finish"), 2500);
    }
    canvasEngineInstance.renderConnections(store.getActiveGoal());
    window.showToast?.(isNowDone ? `Milestone '${m.title}' completed!` : `Milestone marked in progress`);
  };

  window.toggleAltPath = (milestoneId) => {
    store.toggleAlternativePath(goal.id, milestoneId);
    window.showToast?.("Alternative path track toggled.");
  };
}
