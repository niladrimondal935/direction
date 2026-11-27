// Direction App - "What If?" Scenario Experimentation Modal
import { Icons } from "../icons.js";
import { store } from "../state.js";
import { evaluateWhatIfScenario } from "../simulationEngine.js";

let selectedScenarioResult = null;

export function renderWhatIfModal() {
  return `
    <div id="whatIfModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 680px;">
        <div class="modal-header">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div class="brand-icon" style="background: var(--grad-quantum); color: white;">
              ${Icons.sparkles("w-4 h-4")}
            </div>
            <h2 class="modal-title">“What If?” Scenario Laboratory</h2>
          </div>
          <button id="btnCloseWhatIfModal" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <p style="font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.75rem;">
          Experiment with hypothetical decisions to observe simulated outcomes before changing your real roadmap.
        </p>

        <!-- Preset Experiment Buttons -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem; margin-bottom: 2rem;">
          <button class="btn btn-secondary btn-sm whatif-opt-btn" data-type="study_1_hour" style="justify-content: flex-start; text-align: left; padding: 0.75rem;">
            <div>
              <div style="font-weight: 700; color: var(--accent-cyan);">Study 90m vs 60m</div>
              <div style="font-size: 0.75rem; color: var(--text-dim);">Increase daily velocity</div>
            </div>
          </button>

          <button class="btn btn-secondary btn-sm whatif-opt-btn" data-type="weekends_off" style="justify-content: flex-start; text-align: left; padding: 0.75rem;">
            <div>
              <div style="font-weight: 700; color: var(--accent-amber);">Take Weekends Off</div>
              <div style="font-size: 0.75rem; color: var(--text-dim);">Evaluate recovery impact</div>
            </div>
          </button>

          <button class="btn btn-secondary btn-sm whatif-opt-btn" data-type="start_next_month" style="justify-content: flex-start; text-align: left; padding: 0.75rem;">
            <div>
              <div style="font-weight: 700; color: var(--accent-purple);">Start Next Month</div>
              <div style="font-size: 0.75rem; color: var(--text-dim);">Shift commencement date</div>
            </div>
          </button>
        </div>

        <!-- Scenario Evaluation Card Preview -->
        <div id="whatIfResultCard" class="glass-card" style="display: none; border-color: var(--accent-cyan); margin-bottom: 2rem; background: rgba(0, 242, 254, 0.05);">
          <div style="font-size: 0.75rem; font-weight: 800; color: var(--accent-cyan); text-transform: uppercase; margin-bottom: 0.35rem;">
            Simulated Hypothesis
          </div>
          <h3 id="whatIfResultTitle" style="font-size: 1.25rem; font-weight: 800; margin-bottom: 0.5rem;">Hypothesis</h3>
          
          <div style="display: flex; gap: 2rem; margin: 1rem 0; padding: 1rem 0; border-top: 1px solid var(--border-subtle); border-bottom: 1px solid var(--border-subtle);">
            <div>
              <div style="font-size: 0.75rem; color: var(--text-dim);">Standard Target</div>
              <div id="whatIfOrigDate" style="font-size: 1.1rem; font-weight: 700;">Date</div>
            </div>
            <div>
              <div style="font-size: 0.75rem; color: var(--text-dim);">Simulated Target</div>
              <div id="whatIfSimDate" style="font-size: 1.1rem; font-weight: 700; color: var(--accent-cyan);">Date</div>
            </div>
          </div>

          <p id="whatIfResultVerdict" style="font-size: 0.9rem; color: var(--text-main); line-height: 1.5;"></p>
        </div>

        <div style="display: flex; justify-content: flex-end; gap: 0.75rem;">
          <button type="button" id="btnDiscardWhatIf" class="btn btn-secondary">
            ${Icons.x("w-4 h-4")} Discard Scenario
          </button>
          <button type="button" id="btnApplyWhatIf" class="btn btn-primary" style="display: none;">
            ${Icons.check("w-4 h-4")} Apply Scenario
          </button>
        </div>
      </div>
    </div>
  `;
}

export function attachWhatIfEvents() {
  const modal = document.getElementById("whatIfModal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  document.getElementById("btnCloseWhatIfModal")?.addEventListener("click", close);
  document.getElementById("btnDiscardWhatIf")?.addEventListener("click", () => {
    store.discardWhatIfScenario();
    close();
    window.refreshCurrentView?.();
  });

  const resultCard = document.getElementById("whatIfResultCard");
  const applyBtn = document.getElementById("btnApplyWhatIf");

  modal.querySelectorAll(".whatif-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-type");
      const goal = store.getActiveGoal();
      const res = evaluateWhatIfScenario(goal, type);
      if (!res) return;

      selectedScenarioResult = { ...res, type };
      document.getElementById("whatIfResultTitle").textContent = res.title;
      document.getElementById("whatIfOrigDate").textContent = res.originalDate;
      document.getElementById("whatIfSimDate").textContent = res.scenarioDate;
      document.getElementById("whatIfResultVerdict").textContent = res.verdict;

      resultCard.style.display = "block";
      applyBtn.style.display = "inline-flex";
    });
  });

  applyBtn?.addEventListener("click", () => {
    if (selectedScenarioResult) {
      store.applyWhatIfScenario(selectedScenarioResult);
      window.showToast?.("Scenario activated. Explore simulated timelines.");
      close();
      window.location.hash = "#simulation";
      window.refreshCurrentView?.();
    }
  });
}
