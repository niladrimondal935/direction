// Direction App - Responsive Header Navbar & Controls
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderNavbar(activeRoute = "canvas") {
  const state = store.getState();
  const goal = store.getActiveGoal();
  const theme = state.theme || "dark";
  const user = state.user || {};
  const isLoggedIn = store.isLoggedIn();

  const healthClass = goal?.health || "healthy";
  const healthLabel = healthClass === "healthy" ? "Healthy" : healthClass === "at_risk" ? "At Risk" : "Falling Behind";

  // Dynamic Theme Logo
  const brandLogoSvg = theme === "light" ? Icons.logoLight("w-8 h-8") : Icons.logoDark("w-8 h-8");

  // User Profile Avatar in Navbar
  const avatarSmall = user.avatar
    ? `<img src="${user.avatar}" alt="${user.name}" style="width: 28px; height: 28px; border-radius: 50%; object-fit: cover; border: 1.5px solid var(--accent-cyan);" />`
    : `<div style="width: 28px; height: 28px; border-radius: 50%; background: var(--grad-future); display: flex; align-items: center; justify-content: center; color: #07090e; font-size: 0.75rem; font-weight: 800;">${user.initials || "D"}</div>`;

  return `
    <header class="app-navbar">
      <div style="display: flex; align-items: center; gap: 1.25rem;">
        <a href="${isLoggedIn ? "#canvas" : "#landing"}" class="nav-brand" title="Direction — Future Simulator">
          <div class="brand-logo-container">${brandLogoSvg}</div>
          <span style="font-weight: 850; letter-spacing: -0.04em;">DIRECTION</span>
        </a>

        <!-- Goal Indicator (Desktop Only) -->
        ${goal ? `
          <div class="desktop-only" style="display: flex; align-items: center; gap: 0.65rem; border-left: 1px solid var(--border-subtle); padding-left: 1rem;">
            <span style="font-size: 0.85rem; font-weight: 600; color: var(--text-muted); max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
              ${goal.title}
            </span>
            <div class="health-pill ${healthClass}" title="${goal.healthReason || ""}">
              <span class="status-dot"></span>
              <span>${healthLabel}</span>
            </div>
          </div>
        ` : `
          <div class="desktop-only" style="border-left: 1px solid var(--border-subtle); padding-left: 1rem; font-size: 0.8rem; color: var(--text-dim);">
            No Active Goal • Start From Zero
          </div>
        `}
      </div>

      <!-- Navigation Links (Desktop) -->
      <nav class="nav-links desktop-only">
        <a href="#canvas" class="nav-link ${activeRoute === "canvas" ? "active" : ""}">
          ${Icons.map("w-4 h-4")} Direction
        </a>
        <a href="#today" class="nav-link ${activeRoute === "today" ? "active" : ""}">
          ${Icons.target("w-4 h-4")} Today
        </a>
        <a href="#simulation" class="nav-link ${activeRoute === "simulation" ? "active" : ""}">
          ${Icons.activity("w-4 h-4")} Timeline
        </a>
        <a href="#insights" class="nav-link ${activeRoute === "insights" ? "active" : ""}">
          ${Icons.orbit("w-4 h-4")} Insights
        </a>
        <a href="#vault" class="nav-link ${activeRoute === "vault" ? "active" : ""}">
          ${Icons.vault("w-4 h-4")} Resources
        </a>
        <a href="#achievements" class="nav-link ${activeRoute === "achievements" ? "active" : ""}">
          ${Icons.trophy("w-4 h-4")} Profile
        </a>
      </nav>

      <!-- Right Header Actions -->
      <div class="nav-actions">
        <!-- Energy Quick Indicator (Desktop) -->
        <button id="btnOpenEnergy" class="btn btn-secondary btn-sm desktop-only" title="Adjust daily energy setting">
          ${Icons.zap("w-4 h-4 text-cyan")}
          <span style="text-transform: capitalize;">${user.energy ? user.energy.replace("_", " ") : "High"}</span>
        </button>

        <!-- AI Assistant Canvas Trigger with Canvas AI Logo -->
        <button id="btnOpenCanvasAI" class="btn btn-quantum btn-sm" title="Ask AI Coach Canvas">
          ${Icons.canvasAiLogo("w-4 h-4")}
          <span>Canvas AI</span>
        </button>

        <!-- Theme Toggle Button with Sun/Moon Logo -->
        <button id="btnToggleTheme" class="btn-icon" title="Toggle Theme (Dark / Light)">
          ${theme === "dark" ? Icons.sun("w-4 h-4 text-amber") : Icons.moon("w-4 h-4 text-cyan")}
        </button>

        <!-- User Authentication & Profile Pill -->
        ${isLoggedIn ? `
          <a href="#achievements" class="btn btn-secondary btn-sm" style="display: flex; align-items: center; gap: 0.5rem; padding: 0.35rem 0.75rem;" title="View Profile (${user.name})">
            ${avatarSmall}
            <span style="font-size: 0.85rem; font-weight: 700; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
              ${user.name}
            </span>
          </a>
        ` : `
          <button id="btnOpenAuthNav" class="btn btn-primary btn-sm" onclick="window.openAuthModal('login')">
            ${Icons.logIn("w-4 h-4")}
            <span>Sign In</span>
          </button>
        `}
      </div>
    </header>
  `;
}

export function attachNavbarEvents() {
  document.getElementById("btnToggleTheme")?.addEventListener("click", () => {
    const current = store.getState().theme || "dark";
    store.setTheme(current === "dark" ? "light" : "dark");
  });

  document.getElementById("btnOpenCanvasAI")?.addEventListener("click", () => {
    document.getElementById("canvasAiModal")?.classList.add("open");
  });

  document.getElementById("btnOpenEnergy")?.addEventListener("click", () => {
    window.location.hash = "#today";
  });
}
