// Direction App - Standard Authentication Modal (Sign In / Sign Up)
import { Icons } from "../icons.js";
import { store } from "../state.js";

let authMode = "login"; // "login" or "signup"

export function renderAuthModal() {
  return `
    <div id="authModal" class="modal-backdrop">
      <div class="modal-window" style="max-width: 480px; text-align: left;">
        <div class="modal-header" style="border-bottom: none; padding-bottom: 0;">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div id="authBrandLogo">${Icons.logoDark("w-8 h-8")}</div>
            <div>
              <h2 class="modal-title" id="authModalTitle">Welcome to Direction</h2>
              <div style="font-size: 0.8rem; color: var(--text-muted);">Navigate your personal future</div>
            </div>
          </div>
          <button id="btnCloseAuthModal" class="btn-close" aria-label="Close" title="Close">
            ${Icons.x("w-5 h-5")}
          </button>
        </div>

        <!-- Auth Mode Toggle Tabs -->
        <div style="display: flex; background: rgba(0, 0, 0, 0.25); border: 1px solid var(--border-subtle); border-radius: var(--radius-full); padding: 0.25rem; margin: 1.5rem 0 1.25rem 0;">
          <button id="btnTabLogin" class="view-switcher-btn ${authMode === "login" ? "active" : ""}" style="border-radius: var(--radius-full);">
            ${Icons.logIn("w-4 h-4")} Sign In
          </button>
          <button id="btnTabSignup" class="view-switcher-btn ${authMode === "signup" ? "active" : ""}" style="border-radius: var(--radius-full);">
            ${Icons.userPlus("w-4 h-4")} Create Account
          </button>
        </div>

        <!-- Error Banner -->
        <div id="authErrorBanner" style="display: none; padding: 0.75rem 1rem; border-radius: var(--radius-md); background: rgba(244, 63, 94, 0.12); border: 1px solid rgba(244, 63, 94, 0.35); color: var(--accent-rose); font-size: 0.85rem; margin-bottom: 1.25rem;"></div>

        <!-- Auth Form -->
        <form id="authForm">
          <div id="signupFieldsGroup" style="display: ${authMode === "signup" ? "block" : "none"};">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="authNameInput" class="form-input" placeholder="e.g. Alex Morgan" />
            </div>

            <div class="form-group">
              <label class="form-label">Pursuit / Headline</label>
              <input type="text" id="authTitleInput" class="form-input" placeholder="e.g. AI Researcher, Founder, Runner" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="authEmailInput" class="form-input" placeholder="you@domain.com" required />
          </div>

          <div class="form-group">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
              <label class="form-label" style="margin-bottom: 0;">Password</label>
            </div>
            <div style="position: relative;">
              <input type="password" id="authPasswordInput" class="form-input" placeholder="••••••••••••" required style="padding-right: 2.75rem;" />
              <button type="button" id="btnTogglePassword" class="btn-icon btn-sm" style="position: absolute; right: 0.35rem; top: 50%; transform: translateY(-50%); width: 30px; height: 30px; background: transparent; border: none;" title="Show/Hide Password">
                ${Icons.compass("w-4 h-4 text-cyan")}
              </button>
            </div>
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; font-size: 0.8rem; color: var(--text-muted);">
            <label style="display: flex; align-items: center; gap: 0.45rem; cursor: pointer;">
              <input type="checkbox" id="authRememberMe" checked />
              <span>Remember me</span>
            </label>
            <span style="color: var(--accent-cyan); cursor: pointer;" onclick="window.showToast?.('Password reset instructions sent to your email.')">
              Forgot password?
            </span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <button type="submit" id="btnSubmitAuth" class="btn btn-primary btn-lg" style="width: 100%; box-shadow: var(--glow-cyan);">
              <span id="authSubmitIcon">${authMode === "login" ? Icons.logIn("w-5 h-5") : Icons.userPlus("w-5 h-5")}</span>
              <span id="authSubmitText">${authMode === "login" ? "Sign In to Direction" : "Create My Account"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  `;
}

export function attachAuthModalEvents() {
  const modal = document.getElementById("authModal");
  if (!modal) return;

  const close = () => modal.classList.remove("open");
  document.getElementById("btnCloseAuthModal")?.addEventListener("click", close);

  // Expose global open helper
  window.openAuthModal = (mode = "login") => {
    authMode = mode;
    updateModalMode();
    modal.classList.add("open");
  };

  const loginTab = document.getElementById("btnTabLogin");
  const signupTab = document.getElementById("btnTabSignup");
  const signupGroup = document.getElementById("signupFieldsGroup");
  const submitText = document.getElementById("authSubmitText");
  const submitIcon = document.getElementById("authSubmitIcon");
  const modalTitle = document.getElementById("authModalTitle");
  const errorBanner = document.getElementById("authErrorBanner");
  const passwordInput = document.getElementById("authPasswordInput");

  function updateModalMode() {
    if (errorBanner) errorBanner.style.display = "none";
    if (authMode === "login") {
      loginTab?.classList.add("active");
      signupTab?.classList.remove("active");
      if (signupGroup) signupGroup.style.display = "none";
      if (submitText) submitText.textContent = "Sign In to Direction";
      if (submitIcon) submitIcon.innerHTML = Icons.logIn("w-5 h-5");
      if (modalTitle) modalTitle.textContent = "Welcome Back to Direction";
    } else {
      signupTab?.classList.add("active");
      loginTab?.classList.remove("active");
      if (signupGroup) signupGroup.style.display = "block";
      if (submitText) submitText.textContent = "Create My Account";
      if (submitIcon) submitIcon.innerHTML = Icons.userPlus("w-5 h-5");
      if (modalTitle) modalTitle.textContent = "Start From Zero • Create Account";
    }
  }

  loginTab?.addEventListener("click", () => {
    authMode = "login";
    updateModalMode();
  });

  signupTab?.addEventListener("click", () => {
    authMode = "signup";
    updateModalMode();
  });

  // Toggle password visibility
  document.getElementById("btnTogglePassword")?.addEventListener("click", () => {
    if (passwordInput) {
      passwordInput.type = passwordInput.type === "password" ? "text" : "password";
    }
  });

  // Form submit
  document.getElementById("authForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmailInput")?.value?.trim() || "";
    const password = document.getElementById("authPasswordInput")?.value || "";

    if (authMode === "signup") {
      const name = document.getElementById("authNameInput")?.value?.trim() || "Explorer";
      const title = document.getElementById("authTitleInput")?.value?.trim() || "Future Architect";

      const res = store.signUp(name, email, password, title);
      if (res.success) {
        window.showToast?.(`Welcome to Direction, ${name}! Your roadmap starts from zero.`);
        close();
        window.location.hash = "#canvas";
        window.refreshCurrentView?.();
      } else {
        if (errorBanner) {
          errorBanner.textContent = res.message;
          errorBanner.style.display = "block";
        }
      }
    } else {
      const res = store.logIn(email, password);
      if (res.success) {
        window.showToast?.(`Welcome back, ${res.user.name}!`);
        close();
        window.location.hash = "#canvas";
        window.refreshCurrentView?.();
      } else {
        // If not found, offer one-click create
        if (errorBanner) {
          errorBanner.innerHTML = `${res.message} <br/><button type="button" id="btnQuickSignupFromError" class="btn btn-secondary btn-sm" style="margin-top: 0.5rem;">${Icons.userPlus("w-3.5 h-3.5")} Create account with this email</button>`;
          errorBanner.style.display = "block";

          document.getElementById("btnQuickSignupFromError")?.addEventListener("click", () => {
            authMode = "signup";
            updateModalMode();
          });
        }
      }
    }
  });
}
