// Direction App - Mobile Bottom Navigation
import { Icons } from "../icons.js";

export function renderBottomNav(activeRoute = "canvas") {
  return `
    <nav class="bottom-nav-bar mobile-only">
      <a href="#canvas" class="bottom-nav-item ${activeRoute === "canvas" ? "active" : ""}">
        ${Icons.map("w-5 h-5")}
        <span>Direction</span>
      </a>
      <a href="#today" class="bottom-nav-item ${activeRoute === "today" ? "active" : ""}">
        ${Icons.target("w-5 h-5")}
        <span>Today</span>
      </a>
      <a href="#simulation" class="bottom-nav-item ${activeRoute === "simulation" ? "active" : ""}">
        ${Icons.activity("w-5 h-5")}
        <span>Timeline</span>
      </a>
      <a href="#insights" class="bottom-nav-item ${activeRoute === "insights" ? "active" : ""}">
        ${Icons.orbit("w-5 h-5")}
        <span>Insights</span>
      </a>
      <a href="#vault" class="bottom-nav-item ${activeRoute === "vault" ? "active" : ""}">
        ${Icons.vault("w-5 h-5")}
        <span>Vault</span>
      </a>
      <a href="#achievements" class="bottom-nav-item ${activeRoute === "achievements" ? "active" : ""}">
        ${Icons.trophy("w-5 h-5")}
        <span>Profile</span>
      </a>
    </nav>
  `;
}
