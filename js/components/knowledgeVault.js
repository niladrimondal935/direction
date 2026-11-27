// Direction App - Searchable Knowledge Vault & Resource Repository
import { Icons } from "../icons.js";
import { store } from "../state.js";

let vaultSearchQuery = "";
let selectedVaultType = "all";

const typeIcons = {
  note: Icons.fileText("w-4 h-4 text-cyan"),
  link: Icons.link("w-4 h-4 text-blue"),
  video: Icons.video("w-4 h-4 text-rose"),
  book: Icons.book("w-4 h-4 text-amber"),
  doc: Icons.fileText("w-4 h-4 text-purple"),
  idea: Icons.lightbulb("w-4 h-4 text-emerald")
};

function renderVaultCardsHtml() {
  const state = store.getState();
  const goal = store.getActiveGoal();
  const allResources = state.vault || [];

  const filtered = allResources.filter((r) => {
    const q = vaultSearchQuery.toLowerCase().trim();
    const matchesSearch = !q ||
      r.title.toLowerCase().includes(q) ||
      (r.content && r.content.toLowerCase().includes(q)) ||
      (r.tags && r.tags.some(t => t.toLowerCase().includes(q)));

    const matchesType = selectedVaultType === "all" || r.type === selectedVaultType;
    return matchesSearch && matchesType;
  });

  if (filtered.length === 0) {
    return `
      <div class="glass-card" style="grid-column: 1 / -1; text-align: center; padding: 4rem 1.5rem;">
        <div style="color: var(--text-dim); margin-bottom: 1rem;">${Icons.vault("w-12 h-12")}</div>
        <h3>No matching resources found</h3>
        <p style="color: var(--text-muted); margin-top: 0.5rem;">Try a different search query or add a new resource below.</p>
      </div>
    `;
  }

  return filtered.map((res) => {
    const milestone = goal?.milestones?.find((m) => m.id === res.milestoneId);
    return `
      <div class="vault-item-card" id="vaultItem_${res.id}">
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
            <span class="badge" style="background: rgba(255, 255, 255, 0.06); text-transform: uppercase; font-size: 0.7rem;">
              ${typeIcons[res.type] || Icons.fileText("w-3.5 h-3.5")}
              <span>${res.type}</span>
            </span>
            <button class="btn-icon btn-sm" style="width: 24px; height: 24px; color: var(--accent-rose);" onclick="window.deleteResource('${res.id}')" title="Delete resource">
              ${Icons.trash("w-3.5 h-3.5")}
            </button>
          </div>

          <h4 style="font-size: 1.05rem; font-weight: 750; margin-bottom: 0.5rem; line-height: 1.35;">
            ${res.url ? `<a href="${res.url}" target="_blank" rel="noopener" style="color: inherit; text-decoration: none;">${res.title} ↗</a>` : res.title}
          </h4>

          <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">
            ${res.content || "No extended notes."}
          </p>
        </div>

        <div>
          ${milestone ? `
            <div style="display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.75rem; color: var(--accent-cyan); background: rgba(0, 242, 254, 0.08); padding: 0.2rem 0.6rem; border-radius: var(--radius-full); margin-bottom: 0.75rem;">
              ${Icons.target("w-3 h-3")}
              <span>${milestone.title}</span>
            </div>
          ` : ""}

          <div style="display: flex; flex-wrap: wrap; gap: 0.35rem;">
            ${(res.tags || []).map(t => `<span style="font-size: 0.7rem; color: var(--text-dim); background: rgba(255,255,255,0.04); padding: 0.15rem 0.45rem; border-radius: 4px;">#${t}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

export function renderKnowledgeVault() {
  const goal = store.getActiveGoal();

  return `
    <div class="simulation-container">
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
        <div>
          <div class="badge badge-stage-milestone" style="margin-bottom: 0.5rem;">Knowledge Vault</div>
          <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); font-weight: 850; letter-spacing: -0.03em;">
            Searchable Resource Vault
          </h1>
          <p style="color: var(--text-muted); font-size: 1.05rem; margin-top: 0.25rem;">
            Curated websites, deep notes, books, videos, and strategic ideas attached directly to roadmap milestones.
          </p>
        </div>

        <button id="btnOpenAddResourceModal" class="btn btn-primary">
          ${Icons.plus("w-4 h-4")}
          <span>Add Resource</span>
        </button>
      </div>

      <!-- Search & Filter Controls -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
        <div style="position: relative; flex: 1; max-width: 420px;">
          <div style="position: absolute; left: 1rem; top: 50%; transform: translateY(-50%); color: var(--text-dim);">
            ${Icons.search("w-4 h-4")}
          </div>
          <input type="text" id="vaultSearchInput" class="form-input" style="padding-left: 2.75rem;" placeholder="Search resources, notes, or tags in real-time..." value="${vaultSearchQuery}" />
        </div>

        <div style="display: flex; align-items: center; gap: 0.35rem; overflow-x: auto; max-width: 100%;" id="vaultTypeFilters">
          ${["all", "note", "link", "video", "book", "doc", "idea"].map((type) => `
            <button class="btn btn-sm ${selectedVaultType === type ? "btn-primary" : "btn-secondary"}" data-type="${type}" onclick="window.filterVaultType('${type}')" style="text-transform: capitalize;">
              ${type}
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Vault Cards Grid -->
      <div class="vault-grid" id="vaultGridContainer">
        ${renderVaultCardsHtml()}
      </div>

      <!-- Add Resource Modal -->
      <div id="addResourceModal" class="modal-backdrop">
        <div class="modal-window" style="max-width: 580px;">
          <div class="modal-header">
            <h2 class="modal-title">Attach New Resource</h2>
            <button id="btnCloseAddResourceModal" class="btn-close" aria-label="Close" title="Close">
              ${Icons.x("w-5 h-5")}
            </button>
          </div>

          <form id="addResourceForm">
            <div class="form-group">
              <label class="form-label">Resource Title</label>
              <input type="text" id="newResTitle" class="form-input" placeholder="e.g. PyTorch Tensor Internals Walkthrough" required />
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
              <div class="form-group">
                <label class="form-label">Type</label>
                <select id="newResType" class="form-select">
                  <option value="note">Note / Synthesis</option>
                  <option value="link">Website / Article</option>
                  <option value="video">Video Tutorial</option>
                  <option value="book">Book / Reference</option>
                  <option value="doc">Documentation</option>
                  <option value="idea">Strategic Idea</option>
                </select>
              </div>

              <div class="form-group">
                <label class="form-label">Attach to Milestone</label>
                <select id="newResMilestone" class="form-select">
                  <option value="">General / Unattached</option>
                  ${(goal?.milestones || []).map((m) => `<option value="${m.id}">${m.title}</option>`).join("")}
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">URL (Optional)</label>
              <input type="url" id="newResUrl" class="form-input" placeholder="https://..." />
            </div>

            <div class="form-group">
              <label class="form-label">Key Content / Synthesis Notes</label>
              <textarea id="newResContent" class="form-textarea" rows="3" placeholder="Key takeaways and summary..."></textarea>
            </div>

            <div class="form-group">
              <label class="form-label">Tags (comma-separated)</label>
              <input type="text" id="newResTags" class="form-input" placeholder="python, deep-learning, deployment" />
            </div>

            <div style="display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem;">
              <button type="button" id="btnCancelAddResource" class="btn btn-secondary">
                ${Icons.x("w-4 h-4")} Cancel
              </button>
              <button type="submit" class="btn btn-primary">
                ${Icons.check("w-4 h-4")} Save to Vault
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;
}

export function attachKnowledgeVaultEvents() {
  const searchInput = document.getElementById("vaultSearchInput");
  const gridContainer = document.getElementById("vaultGridContainer");

  // Real-time in-place search with zero reload and zero focus drop!
  searchInput?.addEventListener("input", (e) => {
    vaultSearchQuery = e.target.value;
    if (gridContainer) {
      gridContainer.innerHTML = renderVaultCardsHtml();
    }
  });

  window.filterVaultType = (type) => {
    selectedVaultType = type;
    document.querySelectorAll("#vaultTypeFilters button").forEach((btn) => {
      if (btn.getAttribute("data-type") === type) {
        btn.className = "btn btn-sm btn-primary";
      } else {
        btn.className = "btn btn-sm btn-secondary";
      }
    });
    if (gridContainer) {
      gridContainer.innerHTML = renderVaultCardsHtml();
    }
  };

  window.deleteResource = (id) => {
    if (confirm("Remove resource from vault?")) {
      store.deleteVaultResource(id);
      window.showToast?.("Resource deleted.");
      if (gridContainer) {
        gridContainer.innerHTML = renderVaultCardsHtml();
      }
    }
  };

  const modal = document.getElementById("addResourceModal");
  document.getElementById("btnOpenAddResourceModal")?.addEventListener("click", () => {
    modal?.classList.add("open");
  });
  document.getElementById("btnCloseAddResourceModal")?.addEventListener("click", () => {
    modal?.classList.remove("open");
  });
  document.getElementById("btnCancelAddResource")?.addEventListener("click", () => {
    modal?.classList.remove("open");
  });

  document.getElementById("addResourceForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("newResTitle").value;
    const type = document.getElementById("newResType").value;
    const milestoneId = document.getElementById("newResMilestone").value;
    const url = document.getElementById("newResUrl").value;
    const content = document.getElementById("newResContent").value;
    const tags = document.getElementById("newResTags").value.split(",").map(t => t.trim()).filter(Boolean);

    store.addVaultResource({
      title,
      type,
      milestoneId,
      url,
      content,
      tags
    });

    modal?.classList.remove("open");
    window.showToast?.("Resource saved to Knowledge Vault.");
    if (gridContainer) {
      gridContainer.innerHTML = renderVaultCardsHtml();
    }
  });
}
