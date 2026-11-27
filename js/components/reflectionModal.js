// Direction App - End of Day 3-Question Reflection System
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderReflectionModal() {
  return `
    <div id="reflectionModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 600px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div class="brand-icon" style="background: var(--grad-quantum); color: white;">
              ${Icons.sparkles("w-4 h-4")}
            </div>
            <h2 class="modal-title">Daily Evening Reflection</h2>
          </div>
          <button id="btnCloseReflectionModal" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.75rem;">
          Three targeted questions to close out today and optimize tomorrow's decision engine.
        </p>

        <form id="reflectionForm">
          <div class="form-group">
            <label class="form-label">1. What did you accomplish today?</label>
            <textarea id="refAccomplished" class="form-textarea" rows="2" placeholder="Tasks closed, breakthroughs, or progress made..." required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">2. What blocked or slowed you down?</label>
            <textarea id="refBlocked" class="form-textarea" rows="2" placeholder="Friction points, unexpected fatigue, distractions, or conceptual bugs..." required></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">3. What single adjustment should change tomorrow?</label>
            <input type="text" id="refChangeTomorrow" class="form-input" placeholder="e.g. Schedule deep work at 8 AM, break problem into smaller functions" required />
          </div>

          <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.75rem;">
            <button type="button" id="btnCancelReflection" class="btn btn-secondary">
              ${Icons.x("w-4 h-4")} Cancel
            </button>
            <button type="submit" class="btn btn-primary" style="box-shadow: var(--glow-cyan);">
              ${Icons.check("w-4 h-4")} Save Reflection & Extend Streak
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function attachReflectionEvents() {
  const modal = document.getElementById("reflectionModal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  document.getElementById("btnCloseReflectionModal")?.addEventListener("click", close);
  document.getElementById("btnCancelReflection")?.addEventListener("click", close);

  document.getElementById("reflectionForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const accomplished = document.getElementById("refAccomplished").value;
    const blocked = document.getElementById("refBlocked").value;
    const changeTomorrow = document.getElementById("refChangeTomorrow").value;

    store.addReflection({ accomplished, blocked, changeTomorrow });
    close();
    window.showToast?.("Reflection recorded! Daily streak incremented.");
    window.refreshCurrentView?.();
  });
}
