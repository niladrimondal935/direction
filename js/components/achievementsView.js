// Direction App - User Profile & Meaningful Achievements
import { Icons } from "../icons.js";
import { store } from "../state.js";

export function renderAchievementsView() {
  const state = store.getState();
  const user = state.user || {};
  const achievements = state.achievements || [];
  const isLoggedIn = store.isLoggedIn();

  const avatarDisplay = user.avatar
    ? `<img src="${user.avatar}" alt="${user.name}" style="width: 84px; height: 84px; border-radius: var(--radius-lg); object-fit: cover; border: 2px solid var(--accent-cyan); box-shadow: var(--glow-cyan);" />`
    : `<div style="width: 84px; height: 84px; border-radius: var(--radius-lg); background: var(--grad-future); display: flex; align-items: center; justify-content: center; color: #07090e; font-size: 2rem; font-weight: 850; box-shadow: var(--glow-cyan);">${user.initials || "D"}</div>`;

  return `
    <div class="simulation-container">
      <div style="margin-bottom: 2.5rem;">
        <div class="badge badge-stage-future" style="margin-bottom: 0.5rem;">
          ${Icons.user("w-3.5 h-3.5")} User Profile & Legacy
        </div>
        <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 850; letter-spacing: -0.03em;">
          Profile & Achievements
        </h1>
        <p style="color: var(--text-muted); font-size: 1.05rem; margin-top: 0.25rem;">
          Customize your navigator identity, set your profile photo, and review earned milestones.
        </p>
      </div>

      <!-- User Profile Card -->
      <div class="glass-card" style="margin-bottom: 2.5rem; padding: 2rem;">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1.75rem;">
          
          <!-- Avatar & Details -->
          <div style="display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap;">
            <div style="position: relative;">
              ${avatarDisplay}
            </div>

            <div>
              <div style="display: flex; align-items: center; gap: 0.75rem;">
                <h2 style="font-size: 1.6rem; font-weight: 850;" id="profileDisplayName">${user.name || "Explorer"}</h2>
                <span class="badge badge-stage-now">${user.level || "Initiate"}</span>
              </div>
              <div style="font-size: 0.95rem; color: var(--text-muted); margin-top: 0.2rem;" id="profileDisplayTitle">
                ${user.title || "Future Architect"}
              </div>
              <div style="font-size: 0.8rem; color: var(--text-dim); margin-top: 0.2rem;">
                ${user.email || "explorer@direction.app"} • Joined ${user.joinedDate || "Today"}
              </div>

              <!-- Streak & Hours Stats -->
              <div style="display: flex; gap: 0.75rem; margin-top: 0.75rem; font-size: 0.8rem;">
                <span class="meta-pill">${Icons.flame("w-3.5 h-3.5 text-amber")} ${user.streak || 0} Day Streak</span>
                <span class="meta-pill">${Icons.clock("w-3.5 h-3.5 text-cyan")} ${user.totalHoursInvested || 0}h Invested</span>
              </div>
            </div>
          </div>

          <!-- Account Session Controls -->
          <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
            ${isLoggedIn ? `
              <button id="btnProfileLogout" class="btn btn-secondary btn-sm" title="Sign out of current account">
                ${Icons.logOut("w-4 h-4 text-rose")}
                <span>Sign Out</span>
              </button>
            ` : `
              <button id="btnProfileLogin" class="btn btn-primary btn-sm" onclick="window.openAuthModal('login')">
                ${Icons.logIn("w-4 h-4")}
                <span>Sign In / Create Account</span>
              </button>
            `}
            <button id="btnExportData" class="btn btn-secondary btn-sm" title="Export roadmap JSON">
              ${Icons.download("w-4 h-4")}
              <span>Export</span>
            </button>
            <button id="btnImportData" class="btn btn-secondary btn-sm" title="Import roadmap JSON">
              ${Icons.upload("w-4 h-4")}
              <span>Import</span>
            </button>
          </div>
        </div>

        <!-- Profile Photo Actions: Camera vs Gallery (User Requirement) -->
        <div style="margin-top: 1.75rem; padding-top: 1.5rem; border-top: 1px solid var(--border-subtle); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
          <div>
            <div style="font-size: 0.9rem; font-weight: 750;">Set Your Profile Photo</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">Click a photo with your camera or select an image from your gallery</div>
          </div>

          <div style="display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap;">
            <!-- Camera input -->
            <input type="file" id="cameraFileInput" accept="image/*" capture="user" style="display: none;" />
            <button id="btnTriggerCamera" class="btn btn-primary btn-sm">
              ${Icons.camera("w-4 h-4")}
              <span>Click Picture</span>
            </button>

            <!-- Gallery input -->
            <input type="file" id="galleryFileInput" accept="image/*" style="display: none;" />
            <button id="btnTriggerGallery" class="btn btn-secondary btn-sm">
              ${Icons.image("w-4 h-4 text-cyan")}
              <span>Choose from Gallery</span>
            </button>

            ${user.avatar ? `
              <button id="btnRemoveAvatar" class="btn btn-danger btn-sm">
                ${Icons.trash("w-3.5 h-3.5")}
                <span>Remove Photo</span>
              </button>
            ` : ""}
          </div>
        </div>
      </div>

      <!-- Profile Edit Form -->
      <div class="glass-card" style="margin-bottom: 3rem;">
        <h3 style="font-size: 1.25rem; font-weight: 800; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem;">
          ${Icons.edit("w-4 h-4 text-cyan")} Edit Navigator Profile
        </h3>

        <form id="profileEditForm">
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="editProfileName" class="form-input" value="${user.name || ""}" required />
            </div>

            <div class="form-group">
              <label class="form-label">Pursuit / Headline</label>
              <input type="text" id="editProfileTitle" class="form-input" value="${user.title || ""}" required />
            </div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" id="editProfileEmail" class="form-input" value="${user.email || ""}" ${isLoggedIn ? "readonly style='opacity: 0.7;'" : ""} />
            </div>
          </div>

          <div style="display: flex; justify-content: flex-end; margin-top: 1rem;">
            <button type="submit" class="btn btn-primary">
              ${Icons.check("w-4 h-4")}
              <span>Save Profile Changes</span>
            </button>
          </div>
        </form>
      </div>

      <!-- Meaningful Achievements Grid (All start from 0 for every user) -->
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.25rem;">
        <div>
          <h2 style="font-size: 1.5rem; font-weight: 800;">Milestone Achievements</h2>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Earned through deliberate daily focus and roadmap execution.</p>
        </div>
      </div>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
        ${achievements.map((ach) => {
          const isUnlocked = ach.unlocked;
          return `
            <div class="glass-card" style="border-color: ${isUnlocked ? "rgba(0, 242, 254, 0.35)" : "var(--border-subtle)"}; opacity: ${isUnlocked ? 1 : 0.7};">
              <div style="display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 1rem;">
                <div style="width: 44px; height: 44px; border-radius: var(--radius-md); background: ${isUnlocked ? "rgba(0, 242, 254, 0.15)" : "rgba(255, 255, 255, 0.05)"}; color: ${isUnlocked ? "var(--accent-cyan)" : "var(--text-dim)"}; display: flex; align-items: center; justify-content: center; box-shadow: ${isUnlocked ? "0 0 15px rgba(0, 242, 254, 0.25)" : "none"};">
                  ${Icons[ach.icon] ? Icons[ach.icon]("w-5 h-5") : Icons.trophy("w-5 h-5")}
                </div>
                <span class="badge ${isUnlocked ? "badge-stage-now" : ""}">
                  ${isUnlocked ? "UNLOCKED" : "LOCKED (0%)"}
                </span>
              </div>

              <h3 style="font-size: 1.2rem; font-weight: 800; margin-bottom: 0.35rem; color: ${isUnlocked ? "var(--text-main)" : "var(--text-muted)"};">
                ${ach.title}
              </h3>

              <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1.25rem;">
                ${ach.description}
              </p>

              <div>
                <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-dim); margin-bottom: 0.35rem;">
                  <span>${isUnlocked ? `Completed on ${ach.unlockedDate}` : (ach.counterText || "Requirements remaining")}</span>
                  <span style="font-weight: 700;">${ach.progress || 0}%</span>
                </div>
                <div class="node-progress-bar" style="margin-bottom: 0;">
                  <div class="node-progress-fill" style="width: ${ach.progress || 0}%; background: ${isUnlocked ? "var(--grad-future)" : "rgba(255, 255, 255, 0.15)"};"></div>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Hidden file input for JSON import -->
      <input type="file" id="importFileInput" accept=".json" style="display: none;" />
    </div>
  `;
}

export function attachAchievementsEvents() {
  const cameraInput = document.getElementById("cameraFileInput");
  const galleryInput = document.getElementById("galleryFileInput");

  // Camera capture trigger
  document.getElementById("btnTriggerCamera")?.addEventListener("click", () => {
    cameraInput?.click();
  });

  // Gallery file trigger
  document.getElementById("btnTriggerGallery")?.addEventListener("click", () => {
    galleryInput?.click();
  });

  // Remove photo trigger
  document.getElementById("btnRemoveAvatar")?.addEventListener("click", () => {
    if (confirm("Remove your current profile photo?")) {
      store.removeUserAvatar();
      window.showToast?.("Profile photo removed.");
      window.refreshCurrentView?.();
    }
  });

  // Handle selected image file (crop & convert to base64 DataURL)
  function processSelectedImage(file) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file (PNG, JPG, WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Resize to 300x300 for crisp rendering without bloated storage
        const canvas = document.createElement("canvas");
        const size = 300;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");

        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;

        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.88);

        store.setUserAvatar(dataUrl);
        window.showToast?.("Profile photo updated successfully!");
        window.refreshCurrentView?.();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  cameraInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    processSelectedImage(file);
  });

  galleryInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    processSelectedImage(file);
  });

  // Profile Edit form submit
  document.getElementById("profileEditForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("editProfileName")?.value?.trim();
    const title = document.getElementById("editProfileTitle")?.value?.trim();
    const email = document.getElementById("editProfileEmail")?.value?.trim();

    store.updateUserProfile({ name, title, email });
    window.showToast?.("Profile details saved.");
    window.refreshCurrentView?.();
  });

  // Logout
  document.getElementById("btnProfileLogout")?.addEventListener("click", () => {
    if (confirm("Sign out of Direction? Your data remains securely saved.")) {
      store.logOut();
      window.showToast?.("You have signed out.");
      window.location.hash = "#landing";
      window.refreshCurrentView?.();
    }
  });

  // Export JSON
  document.getElementById("btnExportData")?.addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(store.exportJSON());
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `direction_backup_${new Date().toISOString().split("T")[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    window.showToast?.("Roadmap data exported successfully.");
  });

  // Import JSON
  const importInput = document.getElementById("importFileInput");
  document.getElementById("btnImportData")?.addEventListener("click", () => {
    importInput?.click();
  });

  importInput?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const success = store.importJSON(event.target.result);
        if (success) {
          window.showToast?.("Roadmap data imported.");
          window.location.hash = "#canvas";
          window.refreshCurrentView?.();
        } else {
          alert("Invalid Direction JSON file.");
        }
      };
      reader.readAsText(file);
    }
  });
}
