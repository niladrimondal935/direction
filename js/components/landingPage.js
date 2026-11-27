// Direction App - Landing Page with Flowing Timeline Canvas Animation
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderLandingPage() {
  const isLoggedIn = store.isLoggedIn();

  return `
    <div class="landing-container">
      <!-- Background Flowing Timeline Canvas -->
      <canvas id="flowingTimelineCanvas"></canvas>

      <div class="hero-content">
        <div class="hero-pill">
          ${Icons.sparkles("w-4 h-4")}
          <span>Next-Generation Future Simulator & Life Navigation</span>
        </div>

        <h1 class="hero-title">
          Your future is built <br />
          <span class="gradient-text">one decision at a time.</span>
        </h1>

        <p class="hero-subtitle">
          Direction is a personal future simulator where you visually design long-term goals, 
          break them into high-leverage daily actions, and simulate how today's habits alter tomorrow.
        </p>

        <div class="hero-actions">
          <button id="btnLandingBuild" class="btn btn-primary btn-lg" style="box-shadow: var(--glow-cyan);">
            ${Icons.target("w-5 h-5")}
            <span>${isLoggedIn ? "Open My Direction" : "Build My Future"}</span>
          </button>

          ${!isLoggedIn ? `
            <button id="btnLandingLogin" class="btn btn-secondary btn-lg" onclick="window.openAuthModal('login')">
              ${Icons.logIn("w-5 h-5 text-cyan")}
              <span>Sign In to Account</span>
            </button>
          ` : `
            <a href="#today" class="btn btn-secondary btn-lg">
              ${Icons.zap("w-5 h-5 text-cyan")}
              <span>Today's Actions</span>
            </a>
          `}
        </div>

        <!-- Signature Highlights -->
        <div class="hero-features">
          <div class="hero-feature-card">
            <div class="feature-icon-wrapper" style="background: rgba(0, 242, 254, 0.15); color: var(--accent-cyan);">
              ${Icons.map("w-6 h-6")}
            </div>
            <h3 class="feature-title">Visual Direction</h3>
            <p class="feature-desc">
              Watch your future unfold across a continuous interactive canvas from NOW → NEXT → MILESTONES → FUTURE.
            </p>
          </div>

          <div class="hero-feature-card">
            <div class="feature-icon-wrapper" style="background: rgba(139, 92, 246, 0.15); color: var(--accent-violet);">
              ${Icons.activity("w-6 h-6")}
            </div>
            <h3 class="feature-title">Future Simulation</h3>
            <p class="feature-desc">
              Compare 3 planning paths: Consistent, Irregular, and Accelerated to visualize timeline feasibility.
            </p>
          </div>

          <div class="hero-feature-card">
            <div class="feature-icon-wrapper" style="background: rgba(16, 185, 129, 0.15); color: var(--accent-emerald);">
              ${Icons.target("w-6 h-6")}
            </div>
            <h3 class="feature-title">Daily Decision Engine</h3>
            <p class="feature-desc">
              No endless 20-item to-do lists. Direction curates only the 3 most valuable actions matched to your daily energy.
            </p>
          </div>

          <div class="hero-feature-card">
            <div class="feature-icon-wrapper" style="background: rgba(245, 158, 11, 0.15); color: var(--accent-amber);">
              ${Icons.ripple("w-6 h-6")}
            </div>
            <h3 class="feature-title">Time Ripple & What If?</h3>
            <p class="feature-desc">
              Experiment with hypothetical choices or observe how skipping days ripples across future milestones.
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initLandingFlowAnimation() {
  const canvas = document.getElementById("flowingTimelineCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let animationFrameId;

  function resize() {
    if (canvas && canvas.parentElement) {
      canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
      canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
    }
  }
  resize();
  window.addEventListener("resize", resize);

  // Simulated milestone particles flowing along an organic bezier wave
  const particles = [];
  const particleCount = 28;
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      progress: i / particleCount,
      speed: 0.0006 + Math.random() * 0.0005,
      size: 4 + Math.random() * 4,
      glow: Math.random() > 0.5 ? "rgba(0, 242, 254, 0.6)" : "rgba(139, 92, 246, 0.5)",
      offsetY: (Math.random() - 0.5) * 60
    });
  }

  let step = 0;

  function render() {
    // If canvas has been removed from DOM, cancel the loop cleanly
    if (!document.getElementById("flowingTimelineCanvas")) {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width;
    const h = canvas.height;
    step += 0.015;

    // Draw flowing wave spine
    ctx.beginPath();
    ctx.moveTo(0, h * 0.55 + Math.sin(step) * 20);

    const cp1x = w * 0.3;
    const cp1y = h * 0.4 + Math.cos(step * 0.8) * 40;
    const cp2x = w * 0.7;
    const cp2y = h * 0.7 + Math.sin(step * 0.9) * 40;
    const endX = w;
    const endY = h * 0.5 + Math.cos(step) * 20;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY);
    ctx.strokeStyle = "rgba(0, 242, 254, 0.15)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Secondary subtle echo wave
    ctx.beginPath();
    ctx.moveTo(0, h * 0.5 + Math.sin(step + 1) * 30);
    ctx.bezierCurveTo(cp1x, cp1y + 40, cp2x, cp2y - 40, endX, endY - 20);
    ctx.strokeStyle = "rgba(139, 92, 246, 0.1)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Render milestone nodes along the curve
    particles.forEach((p) => {
      p.progress += p.speed;
      if (p.progress > 1) p.progress = 0;

      const t = p.progress;
      const x = Math.pow(1 - t, 3) * 0 +
        3 * Math.pow(1 - t, 2) * t * cp1x +
        3 * (1 - t) * Math.pow(t, 2) * cp2x +
        Math.pow(t, 3) * endX;

      const y = Math.pow(1 - t, 3) * (h * 0.55) +
        3 * Math.pow(1 - t, 2) * t * cp1y +
        3 * (1 - t) * Math.pow(t, 2) * cp2y +
        Math.pow(t, 3) * endY + p.offsetY;

      ctx.save();
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.glow;
      ctx.shadowColor = p.glow;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.restore();
    });

    animationFrameId = requestAnimationFrame(render);
  }

  render();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener("resize", resize);
  };
}

export function attachLandingEvents() {
  document.getElementById("btnLandingBuild")?.addEventListener("click", () => {
    if (!store.isLoggedIn()) {
      window.openAuthModal("signup");
    } else {
      document.getElementById("onboardingModal")?.classList.add("open");
    }
  });
}
