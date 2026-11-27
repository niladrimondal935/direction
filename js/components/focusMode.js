// Direction App - Minimalist Deep Work Focus Mode
import { Icons } from "../icons.js";
import { store } from "../state.js";

let focusTimerInterval = null;
let secondsRemaining = 25 * 60;
let isPaused = false;
let activeTaskId = null;

const motivationalQuotes = [
  "“Focus is the art of knowing what to ignore.”",
  "“Small daily acts of courage compound into extraordinary trajectories.”",
  "“The future arrives one deliberate 45-minute block at a time.”",
  "“Deep work produces rare value in an era of constant distraction.”",
  "“Stay with the problem just 5 minutes longer than comfort dictates.”"
];

export function renderFocusOverlay() {
  return `
    <div id="focusOverlay" class="focus-overlay">
      <div class="focus-box">
        <div class="focus-badge">
          ${Icons.zap("w-4 h-4")}
          <span>Deep Focus Mode</span>
        </div>

        <h1 class="focus-task-title" id="focusTaskTitle">Action Title</h1>
        <div class="focus-milestone-sub" id="focusMilestoneSub">Milestone Parent</div>

        <div class="focus-timer" id="focusTimerDisplay">25:00</div>

        <p class="focus-quote" id="focusQuoteDisplay">
          “Focus is the art of knowing what to ignore.”
        </p>

        <div class="focus-controls">
          <button id="btnFocusPause" class="btn btn-secondary btn-lg" style="min-width: 130px;">
            <span id="focusPauseIcon">${Icons.pause("w-5 h-5")}</span>
            <span id="focusPauseText">Pause</span>
          </button>

          <button id="btnFocusComplete" class="btn btn-primary btn-lg" style="min-width: 160px; box-shadow: var(--glow-cyan);">
            ${Icons.checkCircle("w-5 h-5")}
            <span>Complete Task</span>
          </button>

          <button id="btnFocusExit" class="btn btn-ghost btn-sm" style="color: var(--text-dim);" title="Exit Focus Mode">
            ${Icons.x("w-5 h-5")} Exit
          </button>
        </div>
      </div>
    </div>
  `;
}

export function attachFocusEvents() {
  const overlay = document.getElementById("focusOverlay");
  const timerDisplay = document.getElementById("focusTimerDisplay");
  const pauseBtn = document.getElementById("btnFocusPause");
  const pauseText = document.getElementById("focusPauseText");
  const pauseIcon = document.getElementById("focusPauseIcon");

  window.enterFocusMode = (taskId, taskTitle, milestoneTitle, durationMinutes = 25) => {
    activeTaskId = taskId;
    secondsRemaining = Math.max(5, durationMinutes) * 60;
    isPaused = false;

    document.getElementById("focusTaskTitle").textContent = decodeURIComponent(taskTitle);
    document.getElementById("focusMilestoneSub").textContent = decodeURIComponent(milestoneTitle);
    document.getElementById("focusQuoteDisplay").textContent = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];

    overlay.classList.add("active");
    startTimer();
  };

  function updateTimerDisplay() {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    if (timerDisplay) {
      timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
  }

  function startTimer() {
    clearInterval(focusTimerInterval);
    updateTimerDisplay();
    focusTimerInterval = setInterval(() => {
      if (!isPaused && secondsRemaining > 0) {
        secondsRemaining--;
        updateTimerDisplay();
        if (secondsRemaining === 0) {
          clearInterval(focusTimerInterval);
          window.showToast?.("Deep work block complete! Mark as completed below.");
        }
      }
    }, 1000);
  }

  pauseBtn?.addEventListener("click", () => {
    isPaused = !isPaused;
    if (isPaused) {
      pauseText.textContent = "Resume";
      pauseIcon.innerHTML = Icons.play("w-5 h-5");
    } else {
      pauseText.textContent = "Pause";
      pauseIcon.innerHTML = Icons.pause("w-5 h-5");
    }
  });

  document.getElementById("btnFocusComplete")?.addEventListener("click", () => {
    clearInterval(focusTimerInterval);
    overlay.classList.remove("active");

    if (activeTaskId) {
      store.completeTask(activeTaskId);
    }

    // Return to Direction canvas and trigger celebratory node glow
    window.location.hash = "#canvas";
    window.showToast?.("Great work! Milestone progress updated.");
  });

  document.getElementById("btnFocusExit")?.addEventListener("click", () => {
    if (confirm("Exit focus mode? Your timer will stop.")) {
      clearInterval(focusTimerInterval);
      overlay.classList.remove("active");
    }
  });
}
