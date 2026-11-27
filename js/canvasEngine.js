// Direction App - High Performance Canvas Graph Engine
// Handles node dragging, bezier curve rendering, pan/zoom, pinch-to-zoom, auto-reorganization, and ripple waves.

export class CanvasEngine {
  constructor(container, worldEl, svgLayerEl, options = {}) {
    this.container = container;
    this.world = worldEl;
    this.svgLayer = svgLayerEl;
    this.options = options;

    this.zoom = 1;
    this.panX = 40;
    this.panY = 60;
    this.isPanning = false;
    this.dragStart = { x: 0, y: 0 };

    this.activeNodeDrag = null;
    this.nodeDragOffset = { x: 0, y: 0 };

    // Multi-touch tracking for pinch-to-zoom
    this.activePointers = new Map();
    this.initialPinchDistance = 0;
    this.initialPinchZoom = 1;

    this.onNodePositionChange = options.onNodePositionChange || (() => {});
    this.onNodeSelect = options.onNodeSelect || (() => {});

    this.initEvents();
    this.applyTransform();
  }

  initEvents() {
    // Background Panning & Multi-Touch Pinch
    this.container.addEventListener("pointerdown", (e) => {
      this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      // If clicking directly on a node or button, don't pan canvas
      if (e.target.closest(".canvas-node") || e.target.closest(".canvas-toolbar") || e.target.closest(".canvas-zoom-controls") || e.target.closest(".btn")) {
        return;
      }

      if (this.activePointers.size === 1) {
        this.isPanning = true;
        this.dragStart = { x: e.clientX - this.panX, y: e.clientY - this.panY };
        this.world.classList.add("is-dragging");
      } else if (this.activePointers.size === 2) {
        // Pinch start
        this.isPanning = false;
        const [p1, p2] = Array.from(this.activePointers.values());
        this.initialPinchDistance = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        this.initialPinchZoom = this.zoom;
      }
    });

    window.addEventListener("pointermove", (e) => {
      if (this.activePointers.has(e.pointerId)) {
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      if (this.activePointers.size === 2 && this.initialPinchDistance > 0) {
        // Pinch-to-zoom calculation
        const [p1, p2] = Array.from(this.activePointers.values());
        const currentDist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
        const factor = currentDist / this.initialPinchDistance;
        this.setZoom(this.initialPinchZoom * factor);
      } else if (this.isPanning) {
        this.panX = e.clientX - this.dragStart.x;
        this.panY = e.clientY - this.dragStart.y;
        this.applyTransform();
      } else if (this.activeNodeDrag) {
        const nodeEl = this.activeNodeDrag.element;
        const newX = (e.clientX - this.panX) / this.zoom - this.nodeDragOffset.x;
        const newY = (e.clientY - this.panY) / this.zoom - this.nodeDragOffset.y;

        nodeEl.style.left = `${Math.max(20, Math.round(newX))}px`;
        nodeEl.style.top = `${Math.max(20, Math.round(newY))}px`;

        this.renderConnections(this.currentGoal);
      }
    });

    const handlePointerEnd = (e) => {
      this.activePointers.delete(e.pointerId);
      if (this.activePointers.size < 2) {
        this.initialPinchDistance = 0;
      }
      if (this.activePointers.size === 0) {
        this.isPanning = false;
        this.world.classList.remove("is-dragging");
      }
      if (this.activeNodeDrag) {
        const nodeEl = this.activeNodeDrag.element;
        const finalX = parseInt(nodeEl.style.left, 10);
        const finalY = parseInt(nodeEl.style.top, 10);
        nodeEl.classList.remove("is-node-dragging");
        this.onNodePositionChange(this.activeNodeDrag.id, finalX, finalY);
        this.activeNodeDrag = null;
      }
    };

    window.addEventListener("pointerup", handlePointerEnd);
    window.addEventListener("pointercancel", handlePointerEnd);

    // Zooming via Wheel
    this.container.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) {
        e.preventDefault();
        const zoomDelta = e.deltaY < 0 ? 0.08 : -0.08;
        this.setZoom(this.zoom + zoomDelta);
      }
    }, { passive: false });
  }

  setZoom(newZoom) {
    this.zoom = Math.min(2.0, Math.max(0.35, Math.round(newZoom * 100) / 100));
    this.applyTransform();
  }

  zoomIn() {
    this.setZoom(this.zoom + 0.15);
  }

  zoomOut() {
    this.setZoom(this.zoom - 0.15);
  }

  resetView() {
    this.zoom = 1;
    this.panX = 40;
    this.panY = 60;
    this.applyTransform();
  }

  applyTransform() {
    this.world.style.transform = `translate(${this.panX}px, ${this.panY}px) scale(${this.zoom})`;
  }

  attachNodeDragging(nodeEl, nodeId) {
    nodeEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button") || e.target.closest("input") || e.target.closest("a")) {
        return; // allow clicking buttons without starting drag
      }
      e.stopPropagation();
      this.activeNodeDrag = { element: nodeEl, id: nodeId };
      nodeEl.classList.add("is-node-dragging");

      const rect = nodeEl.getBoundingClientRect();
      const nodeX = (rect.left - this.panX) / this.zoom;
      const nodeY = (rect.top - this.panY) / this.zoom;

      const pointerX = (e.clientX - this.panX) / this.zoom;
      const pointerY = (e.clientY - this.panY) / this.zoom;

      this.nodeDragOffset = {
        x: pointerX - nodeX,
        y: pointerY - nodeY
      };
    });
  }

  renderConnections(goal, isRippling = false) {
    this.currentGoal = goal;
    if (!goal || !goal.milestones || !this.svgLayer) return;

    const nodePositions = new Map();
    goal.milestones.forEach((m) => {
      const el = document.getElementById(`node_${m.id}`);
      if (el) {
        const x = parseInt(el.style.left, 10) || m.x;
        const y = parseInt(el.style.top, 10) || m.y;
        const width = el.offsetWidth || 280;
        const height = el.offsetHeight || 160;
        nodePositions.set(m.id, {
          right: { x: x + width, y: y + height / 2 },
          left: { x, y: y + height / 2 },
          bottom: { x: x + width / 2, y: y + height },
          top: { x: x + width / 2, y }
        });
      } else {
        nodePositions.set(m.id, {
          right: { x: m.x + 280, y: m.y + 80 },
          left: { x: m.x, y: m.y + 80 },
          bottom: { x: m.x + 140, y: m.y + 160 },
          top: { x: m.x + 140, y: m.y }
        });
      }
    });

    let svgHtml = "";
    (goal.connections || []).forEach((c) => {
      const fromPos = nodePositions.get(c.from);
      const toPos = nodePositions.get(c.to);
      if (!fromPos || !toPos) return;

      const p1 = fromPos.right;
      const p2 = toPos.left;

      const dx = Math.abs(p2.x - p1.x) * 0.5;
      const pathData = `M ${p1.x} ${p1.y} C ${p1.x + dx} ${p1.y}, ${p2.x - dx} ${p2.y}, ${p2.x} ${p2.y}`;

      const rippleClass = isRippling ? "ripple-pulse" : "";
      svgHtml += `
        <path d="${pathData}" class="connection-line active ${rippleClass}" />
        <circle cx="${p2.x}" cy="${p2.y}" r="4" fill="var(--accent-cyan)" />
      `;
    });

    this.svgLayer.innerHTML = svgHtml;
  }
}
