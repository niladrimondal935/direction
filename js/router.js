// Direction App - Lightweight Client-Side View Router

export class Router {
  constructor(routes, containerEl) {
    this.routes = routes;
    this.container = containerEl;
    this.currentRoute = null;

    window.addEventListener("hashchange", () => this.handleRoute());
  }

  init() {
    this.handleRoute();
  }

  refresh() {
    this.handleRoute();
  }

  handleRoute() {
    let hash = window.location.hash.slice(1) || "canvas";
    if (!window.location.hash) {
      hash = "landing";
    }

    const route = this.routes[hash] || this.routes["canvas"];
    this.currentRoute = hash;

    if (route) {
      this.container.innerHTML = route.render();
      if (route.afterRender) {
        route.afterRender();
      }
    }

    // Update active nav indicators
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${hash}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    document.querySelectorAll(".bottom-nav-item").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === `#${hash}`) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
}
