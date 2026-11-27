// Direction App - Main Application Orchestrator & Bootstrapper
import { store } from "./state.js";
import { Router } from "./router.js";
import { renderNavbar, attachNavbarEvents } from "./components/navbar.js";
import { renderBottomNav } from "./components/bottomNav.js";
import { renderLandingPage, initLandingFlowAnimation, attachLandingEvents } from "./components/landingPage.js";
import { renderOnboardingModal, attachOnboardingEvents } from "./components/onboardingModal.js";
import { renderCanvasView, initCanvasEngine } from "./components/canvasView.js";
import { renderNodeModal, attachNodeModalEvents } from "./components/nodeModal.js";
import { renderTodayView, attachTodayEvents } from "./components/todayView.js";
import { renderFocusOverlay, attachFocusEvents } from "./components/focusMode.js";
import { renderSimulationView, attachSimulationEvents } from "./components/simulationView.js";
import { renderWhatIfModal, attachWhatIfEvents } from "./components/whatIfModal.js";
import { renderInsightsView } from "./components/insightsView.js";
import { renderKnowledgeVault, attachKnowledgeVaultEvents } from "./components/knowledgeVault.js";
import { renderAchievementsView, attachAchievementsEvents } from "./components/achievementsView.js";
import { renderReflectionModal, attachReflectionEvents } from "./components/reflectionModal.js";
import { renderCanvasAiModal, attachCanvasChatEvents } from "./components/canvasChat.js";
import { renderAuthModal, attachAuthModalEvents } from "./components/authModal.js";

// Register Service Worker for 100% Offline Multi-Device Execution
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").then(
      (reg) => console.log("Direction ServiceWorker active on device:", reg.scope),
      (err) => console.warn("ServiceWorker registration skipped:", err)
    );
  });
}

// Toast System
window.showToast = (message) => {
  let container = document.getElementById("toastContainer");
  if (!container) {
    container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
};

// Bootstrap function
function initApp() {
  const state = store.getState();

  // Apply theme
  document.documentElement.setAttribute("data-theme", state.theme || "dark");

  const appEl = document.getElementById("app");
  if (!appEl) return;

  const currentRoute = window.location.hash.slice(1) || "canvas";

  appEl.innerHTML = `
    <!-- Background visual atmospheric stars and grid -->
    <div class="bg-atmosphere"></div>
    <div class="bg-grid"></div>

    <!-- Header Navigation -->
    <div id="navbarContainer">${renderNavbar(currentRoute)}</div>

    <!-- Main View Content Area -->
    <main id="mainContent" style="flex: 1; position: relative; z-index: 5;"></main>

    <!-- Mobile Bottom Navigation -->
    <div id="bottomNavContainer">${renderBottomNav(currentRoute)}</div>

    <!-- Global Modals & Overlays -->
    <div id="modalsMount">
      ${renderOnboardingModal()}
      ${renderNodeModal()}
      ${renderFocusOverlay()}
      ${renderWhatIfModal()}
      ${renderReflectionModal()}
      ${renderCanvasAiModal()}
      ${renderAuthModal()}
    </div>
  `;

  // Attach global header and modal event handlers
  attachNavbarEvents();
  attachOnboardingEvents();
  attachNodeModalEvents();
  attachFocusEvents();
  attachWhatIfEvents();
  attachReflectionEvents();
  attachCanvasChatEvents();
  attachAuthModalEvents();

  // Configure Client-Side Router
  const mainContent = document.getElementById("mainContent");
  const routes = {
    landing: {
      render: () => renderLandingPage(),
      afterRender: () => {
        initLandingFlowAnimation();
        attachLandingEvents();
      }
    },
    canvas: {
      render: () => renderCanvasView(),
      afterRender: () => {
        initCanvasEngine();
      }
    },
    today: {
      render: () => renderTodayView(),
      afterRender: () => {
        attachTodayEvents();
      }
    },
    simulation: {
      render: () => renderSimulationView(),
      afterRender: () => {
        attachSimulationEvents();
      }
    },
    insights: {
      render: () => renderInsightsView(),
      afterRender: () => {}
    },
    vault: {
      render: () => renderKnowledgeVault(),
      afterRender: () => {
        attachKnowledgeVaultEvents();
      }
    },
    achievements: {
      render: () => renderAchievementsView(),
      afterRender: () => {
        attachAchievementsEvents();
      }
    }
  };

  const router = new Router(routes, mainContent);
  router.init();

  // Expose global in-place view refresher (eliminates hard page reloads)
  window.refreshCurrentView = () => {
    router.refresh();
  };

  // Re-render header when state updates
  store.subscribe((newState) => {
    const navContainer = document.getElementById("navbarContainer");
    if (navContainer) {
      navContainer.innerHTML = renderNavbar(router.currentRoute);
      attachNavbarEvents();
    }
  });
}

// Start on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
