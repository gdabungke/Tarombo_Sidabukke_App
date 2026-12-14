/**
 * FUNGSI KODE: treeRenderer.ts
 * Interactive Animated Genealogy Graph — Modern Batak Heritage + GitHub Network Style
 * - Progressive animated branch draw + traveling light dot along each edge (GSAP MotionPath)
 * - Node cards dengan nama (Cinzel), gelar, sundut, parripean, status, & jumlah keturunan
 * - Collapse / Expand cabang dengan indikator jumlah turunan tersembunyi (+N)
 * - Focus Mode, Center on Root, Expand All, Collapse All, Generation Filter, & Smooth Search Focus
 */
import * as d3 from "d3";
import { gsap, prefersReducedMotion } from "./motion.js";
import { escapeHtml, findBranchNodeRecursive, fetchGenealogyTreeData, fuzzyBatakMatch } from "./config.js";
import { openModalFromRenderer, openAddChildModalFromRenderer } from "./modalHelper.js";
import { showToast } from "./toast.js";

interface BranchMeta {
  key: "main" | "dukit" | "lipan" | "unggul";
  label: string;
  color: string;
}

function resolveNodeBranch(d: any): BranchMeta {
  const rootNode = d.ancestors ? d.ancestors()[d.ancestors().length - 1] : d;
  const rootName = (rootNode?.data?.fullName || "").toLowerCase();
  const isRootFilteredOmpu =
    rootName.includes("dukit talun") ||
    rootName.includes("marsait lipan") ||
    rootName.includes("guru marsait") ||
    rootName.includes("ni unggul");

  let targetNode = d;
  if (isRootFilteredOmpu) {
    targetNode = rootNode;
  } else {
    while (targetNode.parent && targetNode.parent.depth >= 1) {
      targetNode = targetNode.parent;
    }
  }

  const name = (targetNode?.data?.fullName || d?.data?.fullName || "").toLowerCase();

  if (name.includes("dukit talun")) {
    return { key: "dukit", label: "op-dukit-talun", color: "#9D2929" };
  }
  if (name.includes("marsait lipan") || name.includes("guru marsait")) {
    return { key: "lipan", label: "op-marsait-lipan", color: "#C69B52" };
  }
  if (name.includes("ni unggul")) {
    return { key: "unggul", label: "op-ni-unggul", color: "#3B5B75" };
  }
  return { key: "main", label: "bona", color: "#171717" };
}

function githubElbowPath(source: { x: number; y: number }, target: { x: number; y: number }): string {
  const sx = source.x;
  const sy = source.y + 66;
  const tx = target.x;
  const ty = target.y - 18;

  if (Math.abs(sx - tx) < 1) {
    return `M ${sx} ${sy} L ${tx} ${ty}`;
  }

  const midY = sy + (ty - sy) * 0.5;
  const dx = tx - sx;
  const r = Math.min(14, Math.abs(dx) / 2, Math.abs(ty - sy) / 2);
  const dirX = dx > 0 ? 1 : -1;

  return [
    `M ${sx} ${sy}`,
    `L ${sx} ${midY - r}`,
    `Q ${sx} ${midY} ${sx + dirX * r} ${midY}`,
    `L ${tx - dirX * r} ${midY}`,
    `Q ${tx} ${midY} ${tx} ${midY + r}`,
    `L ${tx} ${ty}`
  ].join(" ");
}

function countHiddenDescendants(d: any): number {
  const hidden = d._children || [];
  let total = 0;
  for (const c of hidden) {
    total += 1 + countAllDescendants(c);
  }
  return total;
}

function countAllDescendants(d: any): number {
  const kids = d.children || d._children || [];
  let total = 0;
  for (const c of kids) {
    total += 1 + countAllDescendants(c);
  }
  return total;
}

let activeFocusMode = false;
let currentSelectedId: string | null = null;
let activeKeyPanHandler: ((e: KeyboardEvent) => void) | null = null;
let activeFullscreenHandler: (() => void) | null = null;
let activeTreeZoom: d3.ZoomBehavior<Element, unknown> | null = null;
let activeTreeRoot: any = null;
let activeTreeUpdate: ((source: any) => void) | null = null;
let activeSearchMatches: Array<{ node: any; el: SVGGElement }> = [];
let activeSearchIndex = 0;
let minimapBounds = { minX: -500, maxX: 500, minY: 0, maxY: 800 };

function syncMinimapViewport(transform: d3.ZoomTransform) {
  const vpRect = document.getElementById("ot-minimap-viewport");
  const container = document.querySelector("#container-tree-graphic") as HTMLElement | null;
  if (!vpRect || !container) return;
  const cw = container.clientWidth || 1200;
  const ch = container.clientHeight || 640;
  const { minX, maxX, minY, maxY } = minimapBounds;
  const worldW = Math.max(1, maxX - minX);
  const worldH = Math.max(1, maxY - minY);
  const scale = Math.min(148 / worldW, 98 / worldH);
  const offX = (160 - worldW * scale) / 2;
  const offY = (110 - worldH * scale) / 2;

  const vx = (0 - transform.x) / transform.k;
  const vy = (0 - transform.y) / transform.k;
  const vw = cw / transform.k;
  const vh = ch / transform.k;

  const rx = offX + (vx - minX) * scale;
  const ry = offY + (vy - minY) * scale;
  const rw = Math.max(8, vw * scale);
  const rh = Math.max(8, vh * scale);

  vpRect.setAttribute("x", rx.toFixed(1));
  vpRect.setAttribute("y", ry.toFixed(1));
  vpRect.setAttribute("width", rw.toFixed(1));
  vpRect.setAttribute("height", rh.toFixed(1));
}

export async function renderGenealogyTree(
  svgSelector: string,
  branchFilter?: string,
  maxGenFilter?: number,
  statusFilter: "all" | "alive" | "deceased" = "all"
) {
  const svg = d3.select(svgSelector);
  if (svg.empty()) return;

  currentSelectedId = null;
  activeSearchMatches = [];
  activeSearchIndex = 0;
  const matchNav = document.getElementById("ot-search-match-nav");
  if (matchNav) matchNav.style.display = "none";
  svg.selectAll("*").remove();

  const container = document.querySelector("#container-tree-graphic") as HTMLElement;
  const width = container ? container.clientWidth : 1200;

  const tooltip = document.getElementById("tree-hover-tooltip");
  const ttName = document.getElementById("tt-name");
  const ttGen = document.getElementById("tt-gen");
  const ttSpouse = document.getElementById("tt-spouse");
  const ttOrigin = document.getElementById("tt-origin");
  const ttNotes = document.getElementById("tt-notes-box");

  svg.append("rect")
    .attr("width", "100%")
    .attr("height", "100%")
    .attr("fill", "transparent")
    .style("pointer-events", "all")
    .style("cursor", "grab");

  const g = svg.append("g").attr("class", "tree-group");
  const travelLayer = g.append("g").attr("class", "travel-dots-layer");

  let mmRaf = 0;
  let lastZoomTransform = d3.zoomIdentity;
  const zoom = d3.zoom()
    .scaleExtent([0.15, 3])
    .filter((event) => {
      const target = event.target as HTMLElement;
      if (
        target.closest(".modal-backdrop-blur") ||
        target.tagName === "INPUT" ||
        target.tagName === "SELECT" ||
        target.tagName === "BUTTON" ||
        target.tagName === "TEXTAREA"
      ) {
        return false;
      }
      return !event.button;
    })
    .on("start", () => {
      svg.select("rect").style("cursor", "grabbing");
    })
    .on("zoom", (event) => {
      g.attr("transform", event.transform);
      const zoomPctEl = document.getElementById("ot-zoom-pct");
      if (zoomPctEl) zoomPctEl.textContent = `${Math.round(event.transform.k * 100)}%`;
      lastZoomTransform = event.transform;
      if (!mmRaf) {
        mmRaf = requestAnimationFrame(() => {
          mmRaf = 0;
          syncMinimapViewport(lastZoomTransform);
        });
      }
      if (tooltip) tooltip.style.display = "none";
    })
    .on("end", () => {
      svg.select("rect").style("cursor", "grab");
    });

  svg.call(zoom as any);

  svg.on("wheel", (event: WheelEvent) => {
    if (event.ctrlKey || event.metaKey) return;
    event.preventDefault();

    const currentTransform = d3.zoomTransform(svg.node() as any);
    const deltaX = event.shiftKey ? -event.deltaY : -event.deltaX;
    const deltaY = event.shiftKey ? 0 : -event.deltaY;

    const newTransform = currentTransform.translate(deltaX / currentTransform.k, deltaY / currentTransform.k);
    svg.call(zoom.transform as any, newTransform);

    if (tooltip) tooltip.style.display = "none";
  }, { passive: false });

  activeTreeZoom = zoom as unknown as d3.ZoomBehavior<Element, unknown>;

  const INITIAL_TREE_Y = 120;

  const keyPanHandler = (e: KeyboardEvent) => {
    if (!container || container.offsetParent === null) return;
    if (document.querySelector(".modal-backdrop-blur.show, .ot-mobile-drawer.show")) return;
    const activeEl = document.activeElement as HTMLElement;
    if (activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA" || activeEl.tagName === "SELECT" || activeEl.isContentEditable)) return;

    if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      svg.transition().duration(180).call(zoom.scaleBy as any, 1.2);
      if (tooltip) tooltip.style.display = "none";
      return;
    }
    if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      svg.transition().duration(180).call(zoom.scaleBy as any, 0.82);
      if (tooltip) tooltip.style.display = "none";
      return;
    }
    if (e.key === "Escape" && activeFocusMode && currentSelectedId) {
      currentSelectedId = null;
      g.selectAll("g.node").classed("ot-graph-focus-dim", false);
      g.selectAll("path.link")
        .classed("ot-graph-focus-dim", false)
        .classed("ot-link-ancestor", false)
        .classed("ot-link-descendant", false)
        .attr("stroke-opacity", 0.72)
        .attr("stroke-width", 2.2);
      return;
    }
    if (e.key === "0") {
      e.preventDefault();
      const cw = container?.clientWidth || width;
      svg.transition().duration(300).call(
        zoom.transform as any,
        d3.zoomIdentity.translate(cw / 2, INITIAL_TREE_Y).scale(0.68)
      );
      if (tooltip) tooltip.style.display = "none";
      return;
    }

    const step = 80;
    let dx = 0;
    let dy = 0;

    if (e.key === "ArrowLeft") dx = step;
    else if (e.key === "ArrowRight") dx = -step;
    else if (e.key === "ArrowUp") dy = step;
    else if (e.key === "ArrowDown") dy = -step;
    else return;

    e.preventDefault();
    const currentTransform = d3.zoomTransform(svg.node() as any);
    svg.transition().duration(120).call(
      zoom.transform as any,
      currentTransform.translate(dx / currentTransform.k, dy / currentTransform.k)
    );

    if (tooltip) tooltip.style.display = "none";
  };

  if (activeKeyPanHandler) {
    window.removeEventListener("keydown", activeKeyPanHandler);
  }
  activeKeyPanHandler = keyPanHandler;
  window.addEventListener("keydown", activeKeyPanHandler);

  d3.select("#btn-zoom-in").on("click", () => {
    svg.transition().duration(240).call(zoom.scaleBy as any, 1.3);
    if (tooltip) tooltip.style.display = "none";
  });

  d3.select("#btn-zoom-out").on("click", () => {
    svg.transition().duration(240).call(zoom.scaleBy as any, 0.7);
    if (tooltip) tooltip.style.display = "none";
  });

  d3.select("#btn-zoom-reset").on("click", () => {
    const cw = container?.clientWidth || width;
    svg.transition().duration(360).call(
      zoom.transform as any,
      d3.zoomIdentity.translate(cw / 2, INITIAL_TREE_Y).scale(0.68)
    );
    if (tooltip) tooltip.style.display = "none";
  });

  const setSourceStatus = (isLiveServer: boolean) => {
    const dot = document.getElementById("ot-tree-source-dot");
    const txt = document.getElementById("ot-tree-source-text");
    if (dot) dot.style.background = isLiveServer ? "var(--accent-emerald)" : "var(--accent-gold)";
    if (txt) txt.textContent = isLiveServer ? "Server Aktif" : "Mode Arsip Offline";
  };

  const updateBreadcrumb = (d: any) => {
    const bc = document.getElementById("ot-tree-breadcrumb");
    if (!bc || !d) return;
    const trail = (d.ancestors ? d.ancestors() : [d])
      .slice()
      .reverse()
      .map((n: any) => n.data?.fullName || "")
      .filter(Boolean);
    if (trail.length > 0) {
      bc.textContent = trail.join(" → ");
    }
  };

  try {
    const fetched = await fetchGenealogyTreeData();
    let rootData = fetched.rootData;
    setSourceStatus(fetched.isLiveServer);

    if (!rootData) {
      container.innerHTML = `<div style="text-align: center; color: var(--text-muted); padding: 40px;">Ndang adong data tarombo.</div>`;
      return;
    }

    if (branchFilter && branchFilter.trim() !== "") {
      const match = findBranchNodeRecursive(rootData, branchFilter);
      if (match) {
        rootData = match;
      }
    }

    const root: any = d3.hierarchy(rootData);
    root.x0 = width / 2;
    root.y0 = INITIAL_TREE_Y;

    // Jika filter Sundut aktif, sembunyikan node yang melebihi batas generasi
    if (maxGenFilter && maxGenFilter > 0) {
      root.descendants().forEach((d: any) => {
        const gen = d.data.generationLevel || d.depth + 1;
        if (gen >= maxGenFilter && d.children) {
          d._children = d.children;
          d.children = null;
        }
      });
    }

    const treeLayout = d3.tree().nodeSize([214, 152]);
    let i = 0;
    let isInitialRender = true;
    const reduced = prefersReducedMotion();

    function spawnTravelDot(pathEl: SVGPathElement, color: string, delaySec: number) {
      if (reduced || !pathEl.getTotalLength) return;
      const dot = travelLayer
        .append("circle")
        .attr("r", 3.2)
        .attr("fill", color)
        .attr("opacity", 0);

      gsap.to(dot.node(), {
        motionPath: {
          path: pathEl,
          align: pathEl,
          alignOrigin: [0.5, 0.5]
        },
        duration: 0.72,
        delay: delaySec,
        ease: "power2.inOut",
        onStart: () => {
          dot.attr("opacity", 0.95);
        },
        onComplete: () => {
          dot.transition().duration(180).attr("opacity", 0).remove();
        }
      });
    }

    const isNodeDimmedByStatus = (d: any): boolean => {
      if (statusFilter === "alive") return !d.data?.isAlive;
      if (statusFilter === "deceased") return Boolean(d.data?.isAlive);
      return false;
    };

    function applyFocusHighlight(focusedNode: any | null) {
      const bcEl = document.getElementById("ot-tree-breadcrumb");
      if (!focusedNode) {
        g.selectAll("g.node").classed("ot-graph-focus-dim", false);
        g.selectAll("path.link")
          .classed("ot-graph-focus-dim", false)
          .classed("ot-link-ancestor", false)
          .classed("ot-link-descendant", false)
          .attr("stroke-opacity", 0.72)
          .attr("stroke-width", 2.2);
        if (bcEl && activeTreeRoot) {
          const rootTitle = rootData.fullName || "Raja Sinalin";
          bcEl.textContent = `${rootTitle} · ${g.selectAll("g.node").size()} tokoh tampil`;
        }
        return;
      }

      const ancestors = new Set<any>(focusedNode.ancestors());
      const descendants = new Set<any>(focusedNode.descendants());
      const related = new Set<any>([...ancestors, ...descendants]);

      g.selectAll("g.node").classed("ot-graph-focus-dim", (nd: any) => !related.has(nd));
      g.selectAll("path.link")
        .classed("ot-graph-focus-dim", (ld: any) => !(related.has(ld.source) && related.has(ld.target)))
        .classed("ot-link-ancestor", (ld: any) => ancestors.has(ld.source) && ancestors.has(ld.target))
        .classed("ot-link-descendant", (ld: any) => descendants.has(ld.source) && descendants.has(ld.target))
        .attr("stroke-opacity", (ld: any) => (related.has(ld.source) && related.has(ld.target) ? 1 : 0.16))
        .attr("stroke-width", (ld: any) => (related.has(ld.source) && related.has(ld.target) ? 3.2 : 1.5));

      if (bcEl) {
        const ancList = focusedNode.ancestors().slice().reverse();
        bcEl.innerHTML = ancList
          .map((a: any, i: number) => {
            const nm = escapeHtml(a.data?.fullName || "Tokoh");
            return i === ancList.length - 1
              ? `<strong style="color:var(--text-main)">${nm}</strong>`
              : `<button type="button" class="ot-breadcrumb-link" data-bc-idx="${i}">${nm}</button>`;
          })
          .join(" &rsaquo; ") + ` · &uarr; ${Math.max(0, ancestors.size - 1)} · &darr; ${Math.max(0, descendants.size - 1)}`;
        bcEl.querySelectorAll<HTMLButtonElement>(".ot-breadcrumb-link").forEach((btn) => {
          btn.addEventListener("click", () => {
            const target = ancList[Number(btn.getAttribute("data-bc-idx"))];
            if (!target) return;
            currentSelectedId = target.data?.id || target.data?.fullName;
            applyFocusHighlight(target);
            svg.transition().duration(480).call(
              zoom.transform as any,
              d3.zoomIdentity.translate(width / 2 - target.x * 1.1, 240 - target.y * 1.1).scale(1.1)
            );
          });
        });
      }
    }

    let initialMinimapBounds: typeof minimapBounds | null = null;
    const hasAnyKids = (n: any) => (Array.isArray(n?.children) && n.children.length > 0) || (Array.isArray(n?._children) && n._children.length > 0);

    function update(source: any) {
      const treeData = treeLayout(root);
      const nodes = treeData.descendants();
      const links = treeData.links();

      const bcEl = document.getElementById("ot-tree-breadcrumb");
      if (bcEl && !(activeFocusMode && currentSelectedId)) {
        const rootTitle = rootData.fullName || "Raja Sinalin";
        bcEl.textContent = `${rootTitle} · ${nodes.length} tokoh tampil`;
      }

      nodes.forEach((d: any) => {
        d.y = d.depth * 164;
      });

      // 1. ANIMATED BRANCH CONNECTION
      const linkSelection = g.selectAll("path.link")
        .data(links, (d: any) => d.target.data?.id || d.target._uid || (d.target._uid = ++i));

      const linkEnter = linkSelection.enter()
        .insert("path", "g")
        .attr("class", "link")
        .attr("fill", "none")
        .attr("stroke", (d: any) => resolveNodeBranch(d.target).color)
        .attr("stroke-opacity", 0.72)
        .attr("stroke-width", 2.2)
        .attr("stroke-linecap", "round")
        .attr("d", (d: any) => {
          if (isInitialRender && !reduced) return githubElbowPath(d.source, d.target);
          const sx = source.x0 ?? source.x;
          const sy = (source.y0 ?? source.y) + 66;
          return `M ${sx} ${sy} L ${sx} ${sy}`;
        });

      if (isInitialRender && !reduced) {
        linkEnter.each(function (d: any, idx: number) {
          const pathEl = this as SVGPathElement;
          const totalLen = pathEl.getTotalLength ? pathEl.getTotalLength() : 200;
          const delaySec = Math.min(idx * 0.025, 0.55);
          d3.select(pathEl)
            .attr("stroke-dasharray", `${totalLen} ${totalLen}`)
            .attr("stroke-dashoffset", totalLen)
            .transition()
            .duration(620)
            .delay(delaySec * 1000)
            .ease(d3.easeCubicOut)
            .attr("stroke-dashoffset", 0)
            .on("end", () => {
              d3.select(pathEl).attr("stroke-dasharray", null).attr("stroke-dashoffset", null);
            });

          spawnTravelDot(pathEl, resolveNodeBranch(d.target).color, delaySec);
        });
      } else {
        linkSelection.merge(linkEnter as any)
          .transition()
          .duration(340)
          .attr("stroke", (d: any) => resolveNodeBranch(d.target).color)
          .attr("stroke-opacity", 0.72)
          .attr("d", (d: any) => githubElbowPath(d.source, d.target));
      }

      linkSelection.exit()
        .transition()
        .duration(240)
        .attr("stroke-opacity", 0)
        .attr("d", () => {
          const sx = source.x;
          const sy = source.y + 66;
          return `M ${sx} ${sy} L ${sx} ${sy}`;
        })
        .remove();

      // 2. NODE CARDS
      const nodeSelection = g.selectAll("g.node")
        .data(nodes, (d: any) => d.data?.id || d._uid || (d._uid = ++i));

      const activateNode = (d: any) => {
        if (tooltip) tooltip.style.display = "none";
        if (activeFocusMode) {
          const id = d.data?.id || d.data?.fullName;
          if (currentSelectedId === id) {
            currentSelectedId = null;
            applyFocusHighlight(null);
          } else {
            currentSelectedId = id;
            applyFocusHighlight(d);
          }
          return;
        }
        openModalFromRenderer(d.data);
      };

      let ttRaf = 0;
      const nodeEnter = nodeSelection.enter()
        .append("g")
        .attr("class", "node")
        .attr("role", "button")
        .attr("tabindex", "0")
        .attr("aria-label", (d: any) => {
          const name = d.data?.fullName || "Ndang adong goar";
          const gen = d.data?.generationLevel || d.depth + 1;
          const huta = d.data?.originVillage || "Samosir";
          return `${name}, Sundut G${gen}, ${huta}`;
        })
        .attr("transform", () => `translate(${source.x0},${source.y0})`)
        .style("cursor", "pointer")
        .on("click", (event: MouseEvent, d: any) => {
          const target = event.target as HTMLElement;
          if (target && (target.closest(".node-bottom-btn") || target.closest(".node-quick-actions"))) return;
          activateNode(d);
        })
        .on("keydown", (event: KeyboardEvent, d: any) => {
          const target = event.target as HTMLElement;
          if (target && (target.closest(".node-bottom-btn") || target.closest(".node-quick-actions"))) return;
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          event.stopPropagation();
          activateNode(d);
        })
        .on("dblclick", (event: MouseEvent, d: any) => {
          if (!activeFocusMode) return;
          const target = event.target as HTMLElement;
          if (target && (target.closest(".node-bottom-btn") || target.closest(".node-quick-actions"))) return;
          event.stopPropagation();
          if (tooltip) tooltip.style.display = "none";
          openModalFromRenderer(d.data);
        })
        .on("mouseenter", function (_event: MouseEvent, d: any) {
          updateBreadcrumb(d);
          const branch = resolveNodeBranch(d);
          if (!activeFocusMode) {
            const ancestors = new Set(d.ancestors());
            g.selectAll("path.link")
              .attr("stroke-opacity", (ld: any) => (ancestors.has(ld.target) ? 1 : 0.22))
              .attr("stroke-width", (ld: any) => (ancestors.has(ld.target) ? 3.2 : 1.7));
          }

          d3.select(this).select("rect.node-card")
            .attr("stroke", branch.color)
            .attr("stroke-width", 1.5);

          if (!tooltip) return;
          const data = d.data || {};
          if (ttName) ttName.innerText = data.fullName || "Ndang adong goar";
          if (ttGen) ttGen.innerText = `Sundut G${data.generationLevel || d.depth + 1}`;
          if (ttSpouse) ttSpouse.innerText = data.spouseInfo && data.spouseInfo.trim() !== "" ? data.spouseInfo : "-";
          if (ttOrigin) ttOrigin.innerText = data.originVillage && data.originVillage.trim() !== "" ? data.originVillage : "-";

          if (ttNotes) {
            const rawNotes = data.notes && data.notes.trim() !== "" ? data.notes : "Klik laho mamereng Jujur Ngolu ni tokoh.";
            ttNotes.innerText = rawNotes.length > 72 ? rawNotes.substring(0, 69) + "..." : rawNotes;
          }

          tooltip.style.display = "block";
          requestAnimationFrame(() => tooltip.classList.add("visible"));
        })
        .on("mousemove", function (event: MouseEvent) {
          if (!tooltip || !container) return;
          const clientX = event.clientX;
          const clientY = event.clientY;
          if (!ttRaf) {
            ttRaf = requestAnimationFrame(() => {
              ttRaf = 0;
              const rect = container.getBoundingClientRect();
              const mouseX = clientX - rect.left;
              const mouseY = clientY - rect.top;
              const maxLeft = Math.max(8, rect.width - (tooltip.offsetWidth || 260) - 12);
              const maxTop = Math.max(8, rect.height - (tooltip.offsetHeight || 160) - 12);
              tooltip.style.left = `${Math.min(mouseX + 16, maxLeft)}px`;
              tooltip.style.top = `${Math.min(mouseY + 16, maxTop)}px`;
            });
          }
        })
        .on("mouseleave", function (_event: MouseEvent, d: any) {
          const branch = resolveNodeBranch(d);
          if (!activeFocusMode) {
            g.selectAll("path.link")
              .attr("stroke-opacity", 0.72)
              .attr("stroke-width", 2.2);
          }

          d3.select(this).select("rect.node-card")
            .attr("stroke", d.depth === 0 ? branch.color : "var(--border-strong)")
            .attr("stroke-width", d.depth === 0 ? 1.5 : 1);

          if (tooltip) {
            tooltip.classList.remove("visible");
            tooltip.style.display = "none";
          }
        });

      // Kartu Node Heritage (216 x 84 px) — Tanpa stroke kiri
      nodeEnter.append("rect")
        .attr("class", "node-card")
        .attr("x", -108)
        .attr("y", -18)
        .attr("width", 216)
        .attr("height", 84)
        .attr("rx", 12)
        .attr("fill", "var(--bg-card)")
        .attr("stroke", (d: any) => d.depth === 0 ? resolveNodeBranch(d).color : "var(--border-strong)")
        .attr("stroke-width", (d: any) => d.depth === 0 ? 1.5 : 1);

      // Header Band Halus di Atas Kartu
      nodeEnter.append("rect")
        .attr("x", -107)
        .attr("y", -17)
        .attr("width", 214)
        .attr("height", 23)
        .attr("rx", 11)
        .attr("fill", "var(--bg-subtle)");

      // Titik Commit Hidup & Berputar Halus
      const commitDot = nodeEnter.append("g")
        .attr("transform", "translate(0, -18)");

      commitDot.each(function (d: any) {
        const branch = resolveNodeBranch(d);
        const isAlive = Boolean(d.data.isAlive);
        const isBranchHead = d.depth <= 1;
        const group = d3.select(this);

        if (isBranchHead && !reduced) {
          group.append("circle")
            .attr("class", "gh-commit-pulse")
            .attr("r", 8)
            .attr("fill", "none")
            .attr("stroke", branch.color)
            .attr("stroke-width", 1.5);

          group.append("circle")
            .attr("class", "gh-dot-orbit")
            .attr("r", 10.5)
            .attr("fill", "none")
            .attr("stroke", branch.color)
            .attr("stroke-width", 1.3)
            .attr("stroke-dasharray", "4 3")
            .attr("stroke-linecap", "round");
        }

        group.append("circle")
          .attr("r", 6.5)
          .attr("fill", isAlive ? "var(--bg-card)" : branch.color)
          .attr("stroke", branch.color)
          .attr("stroke-width", 2);

        group.append("circle")
          .attr("r", 2.2)
          .attr("fill", isAlive ? branch.color : "#F7F5F0");
      });

      // Badge Sundut + Jumlah Keturunan
      nodeEnter.append("text")
        .attr("x", 92)
        .attr("y", -1)
        .attr("text-anchor", "end")
        .attr("fill", "var(--text-muted)")
        .style("font-family", "var(--font-mono)")
        .style("font-size", "9.5px")
        .style("font-weight", "600")
        .text((d: any) => {
          const descCount = countAllDescendants(d);
          return descCount > 0 ? `G${d.data.generationLevel || d.depth + 1} · ${descCount}` : `G${d.data.generationLevel || d.depth + 1}`;
        });

      // Branch Label
      nodeEnter.append("text")
        .attr("x", -90)
        .attr("y", -1)
        .attr("fill", (d: any) => resolveNodeBranch(d).color)
        .style("font-family", "var(--font-mono)")
        .style("font-size", "9px")
        .style("font-weight", "600")
        .text((d: any) => resolveNodeBranch(d).label);

      // Nama Tokoh (Cinzel Heritage)
      nodeEnter.append("text")
        .attr("x", -90)
        .attr("y", 23)
        .attr("text-anchor", "start")
        .attr("fill", "var(--text-main)")
        .style("font-family", "var(--font-heritage)")
        .style("font-size", "12.5px")
        .style("font-weight", "700")
        .text((d: any) => {
          const name = d.data.fullName || "Ndang adong goar";
          return name.length > 22 ? name.substring(0, 20) + "…" : name;
        });

      // Subtitle Parripean / Huta / Status
      nodeEnter.append("text")
        .attr("x", -90)
        .attr("y", 41)
        .attr("text-anchor", "start")
        .attr("fill", "var(--text-muted)")
        .style("font-size", "10.5px")
        .text((d: any) => {
          const sub = d.data.originVillage || d.data.spouseInfo || (d.data.isAlive ? "Mangolu" : "Marujung Ngolu");
          return sub.length > 28 ? sub.substring(0, 26) + "…" : sub;
        });

      // Tombol Collapse / Expand (+N indikator bila disembunyikan) atau + Tambah Anak
      const handleBottomBtn = (d: any) => {
        if (tooltip) tooltip.style.display = "none";
        const hasChildren = hasAnyKids(d);
        if (hasChildren) {
          if (Array.isArray(d.children) && d.children.length > 0) {
            d._children = d.children;
            d.children = null;
          } else {
            d.children = d._children;
            d._children = null;
          }
          update(d);
        } else {
          const currentGen = d.data.generationLevel || d.depth + 1;
          openAddChildModalFromRenderer(d.data, currentGen);
        }
      };

      const bottomBtnGroup = nodeEnter.append("g")
        .attr("class", "node-bottom-btn")
        .attr("role", "button")
        .attr("tabindex", "0")
        .attr("aria-label", (d: any) => (hasAnyKids(d) ? "Bungka atau tutup cabang" : "Tambah anak"))
        .attr("transform", "translate(0, 66)")
        .style("cursor", "pointer")
        .on("click", (event: MouseEvent, d: any) => {
          event.stopPropagation();
          event.preventDefault();
          handleBottomBtn(d);
        })
        .on("keydown", (event: KeyboardEvent, d: any) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          event.stopPropagation();
          handleBottomBtn(d);
        });

      bottomBtnGroup.append("rect")
        .attr("class", "toggle-pill-bg")
        .attr("x", -16)
        .attr("y", -9)
        .attr("width", 32)
        .attr("height", 18)
        .attr("rx", 9)
        .attr("fill", (d: any) => {
          const hasChildren = hasAnyKids(d);
          if (!hasChildren) return "#2D6A4F";
          return Array.isArray(d._children) && d._children.length > 0 ? "#C69B52" : resolveNodeBranch(d).color;
        })
        .attr("stroke", "var(--bg-card)")
        .attr("stroke-width", 1.8);

      bottomBtnGroup.append("text")
        .attr("class", "toggle-pill-label")
        .attr("y", 3.5)
        .attr("text-anchor", "middle")
        .attr("fill", "#FFFFFF")
        .style("font-family", "var(--font-mono)")
        .style("font-size", "10px")
        .style("font-weight", "700")
        .text((d: any) => {
          if (Array.isArray(d._children) && d._children.length > 0) return `+${countHiddenDescendants(d)}`;
          if (Array.isArray(d.children) && d.children.length > 0) return "−";
          return "+";
        });

      bottomBtnGroup.append("title")
        .text((d: any) => (hasAnyKids(d) ? "Bungka / Tutup Dangka" : "+ Tambai Anak"));

      // Quick Action Mini Bar (Detail | + Anak | Tutur)
      const qaGroup = nodeEnter.append("g")
        .attr("class", "node-quick-actions")
        .attr("transform", "translate(0, -68)");

      const qaItems: Array<{ label: string; x: number; w: number; onClick: (d: any) => void }> = [
        { label: "Detail", x: -64, w: 42, onClick: (d: any) => openModalFromRenderer(d.data) },
        { label: "+ Anak", x: -19, w: 44, onClick: (d: any) => openAddChildModalFromRenderer(d.data, d.data.generationLevel || d.depth + 1) },
        { label: "Tutur", x: 28, w: 40, onClick: (d: any) => window.dispatchEvent(new CustomEvent("tarombo:open-partuturon", { detail: d.data?.fullName || "" })) }
      ];

      qaItems.forEach((btnDef) => {
        const btnG = qaGroup.append("g")
          .attr("class", "node-qa-btn")
          .attr("role", "button")
          .attr("tabindex", "0")
          .style("cursor", "pointer")
          .on("click", (event: MouseEvent, d: any) => {
            event.stopPropagation();
            event.preventDefault();
            if (tooltip) tooltip.style.display = "none";
            btnDef.onClick(d);
          })
          .on("keydown", (event: KeyboardEvent, d: any) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            event.stopPropagation();
            if (tooltip) tooltip.style.display = "none";
            btnDef.onClick(d);
          });

        btnG.append("rect")
          .attr("x", btnDef.x)
          .attr("y", -10)
          .attr("width", btnDef.w)
          .attr("height", 18)
          .attr("rx", 9)
          .attr("fill", "var(--bg-card)")
          .attr("stroke", "var(--border-strong)")
          .attr("stroke-width", 1);

        btnG.append("text")
          .attr("x", btnDef.x + btnDef.w / 2)
          .attr("y", 2.5)
          .attr("text-anchor", "middle")
          .attr("fill", "var(--text-main)")
          .style("font-size", "9.5px")
          .style("font-weight", "700")
          .text(btnDef.label);
      });

      // Transisi Node
      if (isInitialRender && !reduced) {
        nodeEnter
          .attr("transform", (d: any) => `translate(${d.x},${d.y - 10})`)
          .style("opacity", 0)
          .transition()
          .duration(460)
          .delay((_d: any, idx: number) => Math.min(idx * 22, 460))
          .ease(d3.easeCubicOut)
          .attr("transform", (d: any) => `translate(${d.x},${d.y})`)
          .style("opacity", (d: any) => (isNodeDimmedByStatus(d) ? 0.28 : 1));
        isInitialRender = false;
      } else {
        isInitialRender = false;
        nodeSelection.merge(nodeEnter as any)
          .transition()
          .duration(340)
          .attr("transform", (d: any) => `translate(${d.x},${d.y})`)
          .style("opacity", (d: any) => (isNodeDimmedByStatus(d) ? 0.28 : 1));
      }

      nodeSelection.select(".toggle-pill-bg")
        .transition()
        .duration(220)
        .attr("fill", (d: any) => {
          const hasChildren = hasAnyKids(d);
          if (!hasChildren) return "#2D6A4F";
          return Array.isArray(d._children) && d._children.length > 0 ? "#C69B52" : resolveNodeBranch(d).color;
        });

      nodeSelection.select(".toggle-pill-label")
        .text((d: any) => {
          if (Array.isArray(d._children) && d._children.length > 0) return `+${countHiddenDescendants(d)}`;
          if (Array.isArray(d.children) && d.children.length > 0) return "−";
          return "+";
        });

      nodeSelection.exit()
        .transition()
        .duration(260)
        .attr("transform", () => `translate(${source.x},${source.y})`)
        .style("opacity", 0)
        .remove();

      nodes.forEach((d: any) => {
        d.x0 = d.x;
        d.y0 = d.y;
      });

      // Render Minimap Nodes & Sync Viewport
      if (nodes.length > 0) {
        if (!initialMinimapBounds) {
          const xs = nodes.map((n: any) => n.x as number);
          const ys = nodes.map((n: any) => n.y as number);
          initialMinimapBounds = {
            minX: Math.min(...xs) - 130,
            maxX: Math.max(...xs) + 130,
            minY: Math.min(...ys) - 40,
            maxY: Math.max(...ys) + 110
          };
        }
        minimapBounds = initialMinimapBounds;
        const mmNodesEl = document.getElementById("ot-minimap-nodes");
        if (mmNodesEl) {
          const worldW = Math.max(1, minimapBounds.maxX - minimapBounds.minX);
          const worldH = Math.max(1, minimapBounds.maxY - minimapBounds.minY);
          const mmScale = Math.min(148 / worldW, 98 / worldH);
          const offX = (160 - worldW * mmScale) / 2;
          const offY = (110 - worldH * mmScale) / 2;
          mmNodesEl.innerHTML = nodes
            .map((n: any) => {
              const cx = (offX + (n.x - minimapBounds.minX) * mmScale).toFixed(1);
              const cy = (offY + (n.y - minimapBounds.minY) * mmScale).toFixed(1);
              const color = resolveNodeBranch(n).color;
              return `<circle cx="${cx}" cy="${cy}" r="2.1" fill="${color}" opacity="0.85"></circle>`;
            })
            .join("");
        }
        const mmSvg = document.getElementById("ot-minimap-svg");
        if (mmSvg && !mmSvg.getAttribute("data-wired")) {
          mmSvg.setAttribute("data-wired", "1");
          mmSvg.addEventListener("click", (ev: MouseEvent) => {
            const rect = mmSvg.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const mx = ((ev.clientX - rect.left) / rect.width) * 160;
            const my = ((ev.clientY - rect.top) / rect.height) * 110;
            const worldW = Math.max(1, minimapBounds.maxX - minimapBounds.minX);
            const worldH = Math.max(1, minimapBounds.maxY - minimapBounds.minY);
            const mmScale = Math.min(148 / worldW, 98 / worldH);
            const offX = (160 - worldW * mmScale) / 2;
            const offY = (110 - worldH * mmScale) / 2;
            const targetWorldX = minimapBounds.minX + (mx - offX) / mmScale;
            const targetWorldY = minimapBounds.minY + (my - offY) / mmScale;
            const cw = container ? container.clientWidth : 1200;
            const ch = container ? container.clientHeight : 640;
            const curT = d3.zoomTransform(svg.node() as any);
            svg.transition().duration(320).call(
              zoom.transform as any,
              d3.zoomIdentity.translate(cw / 2 - targetWorldX * curT.k, ch / 2 - targetWorldY * curT.k).scale(curT.k)
            );
          });
        }
        syncMinimapViewport(d3.zoomTransform(svg.node() as any));
      }
    }

    activeTreeRoot = root;
    activeTreeUpdate = update;

    update(root);

    svg.call(
      zoom.transform as any,
      d3.zoomIdentity.translate(width / 2, INITIAL_TREE_Y).scale(0.68)
    );

    // KONTROL NAVIGASI GRAF (Expand All, Collapse All, Center Root, Focus Mode)
    const btnExpandAll = document.getElementById("btn-tree-expand-all");
    if (btnExpandAll) {
      btnExpandAll.onclick = () => {
        root.descendants().forEach((d: any) => {
          const gen = d.data?.generationLevel || d.depth + 1;
          if (maxGenFilter && maxGenFilter > 0 && gen >= maxGenFilter) return;
          if (d._children) {
            d.children = d._children;
            d._children = null;
          }
        });
        update(root);
      };
    }

    const btnCollapseAll = document.getElementById("btn-tree-collapse-all");
    if (btnCollapseAll) {
      btnCollapseAll.onclick = () => {
        root.descendants().forEach((d: any) => {
          if (d.depth >= 1 && d.children) {
            d._children = d.children;
            d.children = null;
          }
        });
        update(root);
      };
    }

    const btnCenterRoot = document.getElementById("btn-tree-center-root");
    if (btnCenterRoot) {
      btnCenterRoot.onclick = () => {
        const cw = container?.clientWidth || width;
        currentSelectedId = null;
        applyFocusHighlight(null);
        svg.transition().duration(500).call(
          zoom.transform as any,
          d3.zoomIdentity.translate(cw / 2, INITIAL_TREE_Y).scale(0.9)
        );
      };
    }

    const btnFullscreen = document.getElementById("btn-tree-fullscreen");
    if (btnFullscreen && container) {
      const syncFsBtn = () => {
        const isFs = Boolean(document.fullscreenElement === container || container.classList.contains("ot-canvas-fullscreen"));
        btnFullscreen.setAttribute("aria-pressed", String(isFs));
      };
      btnFullscreen.onclick = async () => {
        try {
          if (document.fullscreenElement === container) {
            await document.exitFullscreen();
          } else if (container.classList.contains("ot-canvas-fullscreen")) {
            container.classList.remove("ot-canvas-fullscreen");
          } else if (container.requestFullscreen) {
            await container.requestFullscreen();
          } else {
            container.classList.toggle("ot-canvas-fullscreen");
          }
        } catch {
          container.classList.toggle("ot-canvas-fullscreen");
        }
        syncFsBtn();
      };
      if (activeFullscreenHandler) {
        document.removeEventListener("fullscreenchange", activeFullscreenHandler);
      }
      activeFullscreenHandler = syncFsBtn;
      document.addEventListener("fullscreenchange", activeFullscreenHandler);
    }

    const btnFocus = document.getElementById("btn-tree-focus-mode");
    if (btnFocus) {
      btnFocus.setAttribute("aria-pressed", String(activeFocusMode));
      btnFocus.style.background = activeFocusMode ? "var(--accent-red-soft)" : "transparent";
      btnFocus.style.color = activeFocusMode ? "var(--accent-red)" : "var(--text-muted)";
      btnFocus.onclick = () => {
        activeFocusMode = !activeFocusMode;
        btnFocus.setAttribute("aria-pressed", String(activeFocusMode));
        btnFocus.style.background = activeFocusMode ? "var(--accent-red-soft)" : "transparent";
        btnFocus.style.color = activeFocusMode ? "var(--accent-red)" : "var(--text-muted)";
        if (!activeFocusMode) {
          currentSelectedId = null;
          applyFocusHighlight(null);
        } else {
          showToast("Mode Fokus aktif: klik tokoh di bagan untuk menyoroti garis keturunannya.", "info");
        }
      };
    }

    const buildExportSvg = () => {
      const svgNode = document.getElementById("genealogy-svg") as unknown as SVGSVGElement | null;
      if (!svgNode) return null;
      const treeGroupNode = svgNode.querySelector("g.tree-group") as SVGGElement | null;
      const bbox = treeGroupNode?.getBBox();
      const cloned = svgNode.cloneNode(true) as SVGSVGElement;
      cloned.querySelector(".travel-dots-layer")?.remove();
      cloned.querySelectorAll(".node-quick-actions").forEach((el) => el.remove());
      const clonedGroup = cloned.querySelector("g.tree-group");
      if (clonedGroup) clonedGroup.removeAttribute("transform");

      const pad = 48;
      let vw = 1200;
      let vh = 800;
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        const vx = Math.floor(bbox.x - pad);
        const vy = Math.floor(bbox.y - pad);
        vw = Math.ceil(bbox.width + pad * 2);
        vh = Math.ceil(bbox.height + pad * 2);
        cloned.setAttribute("viewBox", `${vx} ${vy} ${vw} ${vh}`);
        cloned.setAttribute("width", String(vw));
        cloned.setAttribute("height", String(vh));
        cloned.removeAttribute("style");
      }

      const cs = getComputedStyle(document.body);
      const resolveCssVars = (val: string) =>
        val.replace(/var\((--[a-zA-Z0-9-]+)\)/g, (_m, varName) => cs.getPropertyValue(varName).trim() || "#171717");

      const bgColor = cs.getPropertyValue("--bg-card").trim() || "#F7F5F0";
      const rectBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        rectBg.setAttribute("x", String(Math.floor(bbox.x - pad)));
        rectBg.setAttribute("y", String(Math.floor(bbox.y - pad)));
        rectBg.setAttribute("width", String(vw));
        rectBg.setAttribute("height", String(vh));
      } else {
        rectBg.setAttribute("width", "100%");
        rectBg.setAttribute("height", "100%");
      }
      rectBg.setAttribute("fill", bgColor);
      cloned.insertBefore(rectBg, cloned.firstChild);

      cloned.querySelectorAll("*").forEach((el) => {
        ["fill", "stroke"].forEach((attr) => {
          const v = el.getAttribute(attr);
          if (v && v.includes("var(")) el.setAttribute(attr, resolveCssVars(v));
        });
        const styleAttr = el.getAttribute("style");
        if (styleAttr && styleAttr.includes("var(")) {
          el.setAttribute("style", resolveCssVars(styleAttr));
        }
      });

      const serializer = new XMLSerializer();
      return { source: serializer.serializeToString(cloned), vw, vh };
    };

    const btnExport = document.getElementById("btn-tree-export-svg");
    if (btnExport) {
      btnExport.onclick = () => {
        const out = buildExportSvg();
        if (!out) return;
        const blob = new Blob([`<?xml version="1.0" standalone="no"?>\r\n${out.source}`], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "tarombo-raja-sidabukke.svg";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast("Bagan tarombo berhasil diekspor ke file SVG!", "success");
      };
    }

    const btnExportPng = document.getElementById("btn-tree-export-png");
    if (btnExportPng) {
      btnExportPng.onclick = () => {
        const out = buildExportSvg();
        if (!out) return;
        const scale = Math.min(2, Math.max(1, Math.floor(3200 / Math.max(1, out.vw))));
        const svgBlob = new Blob([`<?xml version="1.0" standalone="no"?>\r\n${out.source}`], { type: "image/svg+xml;charset=utf-8" });
        const svgUrl = URL.createObjectURL(svgBlob);
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = out.vw * scale;
          canvas.height = out.vh * scale;
          const ctx = canvas.getContext("2d");
          if (!ctx) { URL.revokeObjectURL(svgUrl); return; }
          ctx.scale(scale, scale);
          ctx.drawImage(img, 0, 0, out.vw, out.vh);
          canvas.toBlob((pngBlob) => {
            URL.revokeObjectURL(svgUrl);
            if (!pngBlob) return;
            const pngUrl = URL.createObjectURL(pngBlob);
            const link = document.createElement("a");
            link.href = pngUrl;
            link.download = "tarombo-raja-sidabukke.png";
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(pngUrl);
            showToast("Bagan tarombo PNG resolusi tinggi berhasil diunduh!", "success");
          }, "image/png");
        };
        img.onerror = () => {
          URL.revokeObjectURL(svgUrl);
          showToast("Gagal mengekspor PNG. Gunakan Ekspor SVG.", "error");
        };
        img.src = svgUrl;
      };
    }
  } catch (err) {
    console.error("Gagal manggambar bagan tarombo:", err);
  }
}

export function searchAndFocusMember(name: string): boolean {
  const query = name.trim().toLowerCase();
  if (!query) return false;

  if (activeTreeRoot && activeTreeUpdate) {
    let expandedAny = false;
    const expandPathIfNeeded = (node: any): boolean => {
      const selfMatch = fuzzyBatakMatch(`${node.data?.fullName || ""} ${node.data?.taromboName || ""}`, query);
      let childMatch = false;
      const allKids = [...(node.children || []), ...(node._children || [])];
      for (const k of allKids) {
        if (expandPathIfNeeded(k)) childMatch = true;
      }
      if (childMatch && node._children) {
        node.children = node._children;
        node._children = null;
        expandedAny = true;
      }
      return selfMatch || childMatch;
    };
    expandPathIfNeeded(activeTreeRoot);
    if (expandedAny) {
      activeTreeUpdate(activeTreeRoot);
    }
  }

  const svg = d3.select("#genealogy-svg");
  const nodes = svg.selectAll("g.node");
  activeSearchMatches = [];
  activeSearchIndex = 0;

  nodes.each(function (d: any) {
    if (fuzzyBatakMatch(`${d.data?.fullName || ""} ${d.data?.taromboName || ""}`, query)) {
      activeSearchMatches.push({ node: d, el: this as SVGGElement });
    }
  });

  const matchNav = document.getElementById("ot-search-match-nav");
  const matchCount = document.getElementById("ot-search-match-count");
  if (activeSearchMatches.length > 0) {
    if (matchNav) matchNav.style.display = activeSearchMatches.length > 1 ? "inline-flex" : "none";
    if (matchCount) matchCount.textContent = `1/${activeSearchMatches.length}`;
    focusSearchMatchAt(0);
    return true;
  }

  if (matchNav) matchNav.style.display = "none";
  return false;
}

function focusSearchMatchAt(idx: number) {
  if (activeSearchMatches.length === 0) return;
  const len = activeSearchMatches.length;
  activeSearchIndex = ((idx % len) + len) % len;
  const match = activeSearchMatches[activeSearchIndex];
  const matchCount = document.getElementById("ot-search-match-count");
  if (matchCount) matchCount.textContent = `${activeSearchIndex + 1}/${len}`;

  const svg = d3.select("#genealogy-svg");
  const container = document.querySelector("#container-tree-graphic");
  const width = container ? container.clientWidth : 1200;
  const height = container ? container.clientHeight : 640;
  const targetScale = 1.15;

  if (activeTreeZoom) {
    svg.transition().duration(650).call(
      activeTreeZoom.transform as any,
      d3.zoomIdentity.translate(width / 2 - match.node.x * targetScale, height / 2 - match.node.y * targetScale).scale(targetScale)
    );
  }

  d3.select(match.el).select("rect.node-card")
    .transition().duration(200)
    .attr("stroke", "#C69B52")
    .attr("stroke-width", 2.8)
    .transition().duration(800)
    .attr("stroke", resolveNodeBranch(match.node).color)
    .attr("stroke-width", 1.8);
}

export function navigateSearchMatch(delta: number) {
  if (activeSearchMatches.length === 0) return;
  focusSearchMatchAt(activeSearchIndex + delta);
}
