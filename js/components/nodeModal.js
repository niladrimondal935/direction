// Direction App - Milestone Node Editor Modal
import { Icons } from "../icons.js";
import { store } from "../state.js";

let currentEditingNodeId = null;

export function renderNodeModal() {
  return `
    <div id="nodeEditorModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 650px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div class="brand-icon">${Icons.target("w-4 h-4")}</div>
            <h2 class="modal-title" id="nodeModalHeaderTitle">Milestone Details</h2>
          </div>
          <button id="btnCloseNodeModal" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <form id="nodeEditorForm">
          <div class="form-group">
            <label class="form-label">Milestone Title</label>
            <input type="text" id="nodeTitleInput" class="form-input" required />
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label class="form-label">Roadmap Stage</label>
              <select id="nodeStageInput" class="form-select">
                <option value="now">NOW (Immediate Focus)</option>
                <option value="next">NEXT (Direct Prerequisite)</option>
                <option value="milestone">MILESTONE (Intermediate)</option>
                <option value="future">FUTURE (Ultimate Vision)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Deadline</label>
              <input type="date" id="nodeDeadlineInput" class="form-input" required />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Description & Core Scope</label>
            <textarea id="nodeDescInput" class="form-textarea" rows="2"></textarea>
          </div>

          <!-- Tasks Checklist -->
          <div class="form-group">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
              <label class="form-label" style="margin-bottom: 0;">Sub-Tasks & Action Steps</label>
              <button type="button" id="btnAddTaskToNode" class="btn btn-ghost btn-sm">
                ${Icons.plus("w-3.5 h-3.5")} Add Task
              </button>
            </div>
            <div id="nodeTasksList" style="display: flex; flex-direction: column; gap: 0.5rem; max-height: 180px; overflow-y: auto;"></div>
          </div>

          <!-- Notes & Resources -->
          <div class="form-group">
            <label class="form-label">Strategy Notes & Key References</label>
            <textarea id="nodeNotesInput" class="form-textarea" rows="2" placeholder="Key insights, heuristics, or reminders..."></textarea>
          </div>

          <!-- Anticipated Obstacles -->
          <div class="form-group">
            <label class="form-label">Potential Obstacles & Friction Points</label>
            <input type="text" id="nodeObstaclesInput" class="form-input" placeholder="What friction might slow this down?" />
          </div>

          <!-- Alternative Path Branch -->
          <div style="background: rgba(139, 92, 246, 0.08); border: 1px dashed rgba(139, 92, 246, 0.35); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1.5rem;">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
              <span style="font-size: 0.85rem; font-weight: 700; color: var(--accent-purple); display: flex; align-items: center; gap: 0.4rem;">
                ${Icons.branch("w-4 h-4")} Alternative Path / Contingency Branch
              </span>
              <input type="checkbox" id="nodeAltPathCheckbox" />
            </div>
            <div id="nodeAltPathFields" style="display: none; flex-direction: column; gap: 0.65rem;">
              <input type="text" id="nodeAltTitleInput" class="form-input" placeholder="Alternative Branch Title (e.g. MLOps Specialist Track)" />
              <textarea id="nodeAltDescInput" class="form-textarea" rows="2" placeholder="How does this alternative path differ?"></textarea>
            </div>
          </div>

          <!-- Modal Footer Actions -->
          <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 1rem; border-top: 1px solid var(--border-subtle);">
            <button type="button" id="btnDeleteNode" class="btn btn-danger btn-sm">
              ${Icons.trash("w-4 h-4")} Delete
            </button>

            <div style="display: flex; gap: 0.75rem;">
              <button type="button" id="btnCancelNodeModal" class="btn btn-secondary">
                ${Icons.x("w-4 h-4")} Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                ${Icons.check("w-4 h-4")} Save Changes
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function attachNodeModalEvents() {
  const modal = document.getElementById("nodeEditorModal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  document.getElementById("btnCloseNodeModal")?.addEventListener("click", close);
  document.getElementById("btnCancelNodeModal")?.addEventListener("click", close);

  // Global window opener
  window.openNodeModal = (milestoneId) => {
    window.setupNodeModalContent(milestoneId);
    modal.classList.add("open");
  };

  // Toggle alternative path input fields
  const altCheckbox = document.getElementById("nodeAltPathCheckbox");
  const altFields = document.getElementById("nodeAltPathFields");
  altCheckbox?.addEventListener("change", () => {
    if (altFields) altFields.style.display = altCheckbox.checked ? "flex" : "none";
  });

  // Setup modal content for a given milestone ID (or null for add)
  window.setupNodeModalContent = (milestoneId) => {
    currentEditingNodeId = milestoneId;
    const goal = store.getActiveGoal();
    const isNew = !milestoneId;

    document.getElementById("nodeModalHeaderTitle").textContent = isNew ? "Add New Milestone" : "Edit Milestone";
    document.getElementById("btnDeleteNode").style.display = isNew ? "none" : "inline-flex";

    let m = null;
    if (!isNew && goal) {
      m = goal.milestones.find((node) => node.id === milestoneId);
    }

    document.getElementById("nodeTitleInput").value = m ? m.title : "";
    document.getElementById("nodeStageInput").value = m ? (m.stage || "milestone") : "milestone";
    document.getElementById("nodeDeadlineInput").value = m ? m.deadline : new Date(Date.now() + 30 * 86400000).toISOString().split("T")[0];
    document.getElementById("nodeDescInput").value = m ? (m.description || "") : "";
    document.getElementById("nodeNotesInput").value = m ? (m.notes || "") : "";
    document.getElementById("nodeObstaclesInput").value = m ? (m.obstacles || "") : "";

    const hasAlt = !!(m && m.alternativePath);
    if (altCheckbox) altCheckbox.checked = hasAlt;
    if (altFields) {
      altFields.style.display = hasAlt ? "flex" : "none";
      document.getElementById("nodeAltTitleInput").value = m?.alternativePath?.title || "";
      document.getElementById("nodeAltDescInput").value = m?.alternativePath?.description || "";
    }

    renderTasksList(m ? m.tasks : []);
  };

  let currentTasksBuffer = [];
  function renderTasksList(tasks = []) {
    currentTasksBuffer = [...tasks];
    const listEl = document.getElementById("nodeTasksList");
    if (!listEl) return;

    if (currentTasksBuffer.length === 0) {
      listEl.innerHTML = `<div style="font-size: 0.8rem; color: var(--text-dim); padding: 0.5rem 0;">No tasks defined yet. Add key action steps above.</div>`;
      return;
    }

    listEl.innerHTML = currentTasksBuffer.map((t, idx) => `
      <div style="display: flex; align-items: center; justify-content: space-between; background: rgba(255, 255, 255, 0.04); padding: 0.5rem 0.75rem; border-radius: var(--radius-sm);">
        <label style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; cursor: pointer; flex: 1;">
          <input type="checkbox" ${t.completed ? "checked" : ""} onchange="window.toggleBufferTask(${idx})" />
          <span style="text-decoration: ${t.completed ? "line-through" : "none"}; color: ${t.completed ? "var(--text-dim)" : "var(--text-main)"};">
            ${t.title}
          </span>
        </label>
        <button type="button" class="btn-icon btn-sm" style="width: 22px; height: 22px; color: var(--accent-rose);" onclick="window.removeBufferTask(${idx})">
          ${Icons.x("w-3 h-3")}
        </button>
      </div>
    `).join("");
  }

  window.toggleBufferTask = (index) => {
    if (currentTasksBuffer[index]) {
      currentTasksBuffer[index].completed = !currentTasksBuffer[index].completed;
      renderTasksList(currentTasksBuffer);
    }
  };

  window.removeBufferTask = (index) => {
    currentTasksBuffer.splice(index, 1);
    renderTasksList(currentTasksBuffer);
  };

  document.getElementById("btnAddTaskToNode")?.addEventListener("click", () => {
    const taskTitle = prompt("Enter new sub-task title:");
    if (taskTitle && taskTitle.trim()) {
      currentTasksBuffer.push({
        id: "t_" + Date.now() + "_" + Math.floor(Math.random() * 100),
        title: taskTitle.trim(),
        completed: false,
        energy: "medium",
        duration: 45
      });
      renderTasksList(currentTasksBuffer);
    }
  });

  // Save changes
  document.getElementById("nodeEditorForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const goal = store.getActiveGoal();
    if (!goal) return;

    const title = document.getElementById("nodeTitleInput").value;
    const stage = document.getElementById("nodeStageInput").value;
    const deadline = document.getElementById("nodeDeadlineInput").value;
    const description = document.getElementById("nodeDescInput").value;
    const notes = document.getElementById("nodeNotesInput").value;
    const obstacles = document.getElementById("nodeObstaclesInput").value;

    let alternativePath = null;
    if (altCheckbox?.checked) {
      alternativePath = {
        title: document.getElementById("nodeAltTitleInput").value || "Alternative Track",
        description: document.getElementById("nodeAltDescInput").value || "",
        active: false,
        xOffset: 40,
        yOffset: 140
      };
    }

    if (currentEditingNodeId) {
      store.updateMilestone(goal.id, currentEditingNodeId, {
        title,
        stage,
        deadline,
        description,
        notes,
        obstacles,
        tasks: currentTasksBuffer,
        alternativePath
      });
      window.showToast?.("Milestone updated.");
    } else {
      store.addMilestone(goal.id, {
        title,
        stage,
        deadline,
        description,
        notes,
        obstacles,
        tasks: currentTasksBuffer,
        alternativePath
      });
      window.showToast?.("New milestone added to Direction.");
    }

    close();
    window.refreshCurrentView?.();
  });

  // Delete milestone
  document.getElementById("btnDeleteNode")?.addEventListener("click", () => {
    if (currentEditingNodeId && confirm("Are you sure you want to delete this milestone?")) {
      const goal = store.getActiveGoal();
      store.deleteMilestone(goal.id, currentEditingNodeId);
      close();
      window.showToast?.("Milestone removed.");
      window.refreshCurrentView?.();
    }
  });
}
