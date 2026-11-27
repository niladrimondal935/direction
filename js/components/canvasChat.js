// Direction App - AI Coach "Canvas" Chat Drawer
import { Icons } from "../icons.js";
import { store } from "../state.js";
import { askCanvas } from "../aiAssistant.js";

const chatHistory = [
  {
    sender: "canvas",
    title: "Direction Intelligence Ready",
    message: "Hello! I am Canvas, your roadmap strategist. I continuously analyze your milestones, deadline compression, and daily energy. How can I help clarify your direction today?"
  }
];

export function renderCanvasAiModal() {
  const quickQuestions = [
    "Why am I falling behind?",
    "What should I work on today?",
    "Can I realistically finish this goal?",
    "Which milestone is causing the biggest delay?",
    "Make this plan easier.",
    "Show me another route to my goal."
  ];

  return `
    <div id="canvasAiModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 650px; display: flex; flex-direction: column; height: 85vh;">
        <div class="modal-header" style="margin-bottom: 0.75rem;">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div class="brand-icon" style="background: transparent; box-shadow: none; width: auto; height: auto;">
              ${Icons.canvasAiLogo("w-7 h-7")}
            </div>
            <div>
              <h2 class="modal-title" style="font-size: 1.25rem;">Canvas AI Coach</h2>
              <span style="font-size: 0.75rem; color: var(--accent-cyan);">Intelligent Roadmap Strategist</span>
            </div>
          </div>
          <button id="btnCloseCanvasAi" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <!-- Chat Conversation Area -->
        <div id="chatMessagesArea" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; padding: 1rem 0; margin-bottom: 1rem;">
          ${chatHistory.map((msg) => renderChatMessage(msg)).join("")}
        </div>

        <!-- Quick Question Chips -->
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem;">
          ${quickQuestions.map((q) => `
            <button class="btn btn-ghost btn-sm quick-q-btn" data-q="${q}" style="border: 1px solid var(--border-subtle); border-radius: var(--radius-full); font-size: 0.75rem; background: rgba(255,255,255,0.03);">
              ${Icons.sparkles("w-3 h-3 text-cyan")} ${q}
            </button>
          `).join("")}
        </div>

        <!-- Chat Input Form -->
        <form id="canvasChatForm" style="display: flex; gap: 0.5rem;">
          <input type="text" id="canvasChatInput" class="form-input" placeholder="Ask Canvas about your roadmap, delays, or pacing..." style="flex: 1;" />
          <button type="submit" class="btn btn-quantum" title="Send message to Canvas">
            ${Icons.send("w-4 h-4")}
          </button>
        </form>
      </div>
    </div>
  `;
}

function renderChatMessage(msg) {
  const isCanvas = msg.sender === "canvas";
  // Format markdown bold and ensure **Canvas** is rendered cleanly as Canvas
  let formattedMessage = (msg.message || "")
    .replace(/\*\*Canvas\*\*/g, "Canvas")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

  return `
    <div style="display: flex; gap: 0.75rem; align-self: ${isCanvas ? "flex-start" : "flex-end"}; max-width: 88%;">
      ${isCanvas ? `<div style="flex-shrink: 0; padding-top: 2px;">${Icons.canvasAiLogo("w-7 h-7")}</div>` : ""}
      <div class="glass-card" style="padding: 0.85rem 1.15rem; background: ${isCanvas ? "rgba(139, 92, 246, 0.08)" : "rgba(0, 242, 254, 0.12)"}; border-color: ${isCanvas ? "rgba(139, 92, 246, 0.25)" : "rgba(0, 242, 254, 0.3)"};">
        ${msg.title ? `<div style="font-size: 0.8rem; font-weight: 800; color: ${isCanvas ? "var(--accent-purple)" : "var(--accent-cyan)"}; margin-bottom: 0.35rem;">${msg.title}</div>` : ""}
        <div style="font-size: 0.875rem; line-height: 1.5; color: var(--text-main); white-space: pre-wrap;">${formattedMessage}</div>
      </div>
    </div>
  `;
}

export function attachCanvasChatEvents() {
  const modal = document.getElementById("canvasAiModal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  document.getElementById("btnCloseCanvasAi")?.addEventListener("click", close);

  const msgArea = document.getElementById("chatMessagesArea");
  const form = document.getElementById("canvasChatForm");
  const input = document.getElementById("canvasChatInput");

  function scrollToBottom() {
    if (msgArea) msgArea.scrollTop = msgArea.scrollHeight;
  }

  function handleSend(userQuestion) {
    if (!userQuestion || !userQuestion.trim()) return;

    chatHistory.push({ sender: "user", message: userQuestion.trim() });
    msgArea.innerHTML = chatHistory.map(renderChatMessage).join("");
    scrollToBottom();

    setTimeout(() => {
      const goal = store.getActiveGoal();
      const state = store.getState();
      const responseObj = askCanvas(userQuestion, goal, state.user, state);
      chatHistory.push({
        sender: "canvas",
        title: responseObj.title,
        message: responseObj.response
      });
      msgArea.innerHTML = chatHistory.map(renderChatMessage).join("");
      scrollToBottom();
    }, 300);
  }

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = "";
    handleSend(val);
  });

  modal.querySelectorAll(".quick-q-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const q = btn.getAttribute("data-q");
      handleSend(q);
    });
  });
}
