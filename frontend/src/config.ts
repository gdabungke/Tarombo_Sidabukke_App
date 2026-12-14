export const API_BASE_URL: string =
  (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5001";

export async function fetchWithTimeout(
  input: RequestInfo | URL,
  init: RequestInit = {},
  timeoutMs = 2000
): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

export function getAuthHeaders(): Record<string, string> {
  const token = localStorage.getItem("token");
  if (!token || token === "offline-demo-token" || token === "undefined" || token === "null") {
    return {};
  }
  return { Authorization: `Bearer ${token}` };
}

export function readJsonArrayStorage<T = any>(key: string): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function trapFocusInContainer(container: HTMLElement | null, e: KeyboardEvent): boolean {
  if (!container || e.key !== "Tab") return false;
  const focusables = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => el.getClientRects().length > 0 || el === document.activeElement
  );
  if (focusables.length === 0) return false;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement as HTMLElement | null;

  if (!active || !container.contains(active)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
    return true;
  }

  if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
    return true;
  }

  if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
    return true;
  }

  return false;
}

export function findBranchNodeRecursive(node: any, branchFilter: string): any | null {
  if (!node || !branchFilter) return null;
  const q = branchFilter.trim().toLowerCase();
  if (!q) return null;

  const kids = node.children || node._children || [];
  for (const c of kids) {
    if ((c.fullName || "").toLowerCase().includes(q)) {
      return c;
    }
    const deeper = findBranchNodeRecursive(c, branchFilter);
    if (deeper) return deeper;
  }
  return null;
}

export function pruneByMaxGen(node: any, maxGen?: number, depth = 0): any {
  if (!node) return node;
  if (!maxGen || maxGen <= 0) return node;
  const gen = Number(node.generationLevel || depth + 1);
  const rawKids = node.children || node._children || [];
  if (gen >= maxGen) {
    return { ...node, children: [], _children: undefined };
  }
  return {
    ...node,
    children: rawKids.map((c: any) => pruneByMaxGen(c, maxGen, depth + 1)),
  };
}

let cachedTreeRoot: any = null;
let cachedTreeFromServer = false;
let inFlightTreePromise: Promise<{ rootData: any; isLiveServer: boolean }> | null = null;

export function invalidateTreeCache() {
  cachedTreeRoot = null;
  inFlightTreePromise = null;
}

function buildHierarchyFromFlat(flatData: any[]) {
  const map = new Map();
  let root = null;
  flatData.forEach((item) => map.set(item.id, { ...item, children: [] }));
  flatData.forEach((item) => {
    const node = map.get(item.id);
    const parentId = item.parentIdRaw || item.parentId;
    if (parentId) {
      const parent = map.get(parentId);
      if (parent) parent.children.push(node);
    } else {
      root = node;
    }
  });
  return root;
}

export function normalizeBatakText(value: unknown): string {
  return String(value ?? "")
    .toLowerCase()
    .replace(/sidabungke/g, "sidabukke")
    .replace(/\bompung\b/g, "ompu")
    .replace(/\bop\.\s*/g, "ompu ")
    .replace(/\ba\.\s*/g, "amang ")
    .replace(/oo/g, "u")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function fuzzyBatakMatch(haystack: unknown, needle: unknown): boolean {
  const q = normalizeBatakText(needle);
  if (!q) return true;
  const h = normalizeBatakText(haystack);
  if (h.includes(q)) return true;
  const tokens = q.split(" ").filter(Boolean);
  return tokens.length > 1 && tokens.every((t) => h.includes(t));
}

export async function fetchGenealogyTreeData(forceRefresh = false): Promise<{ rootData: any; isLiveServer: boolean }> {
  if (forceRefresh) {
    cachedTreeRoot = null;
  }
  if (!forceRefresh && cachedTreeRoot) {
    window.dispatchEvent(new CustomEvent("tarombo:data-source", { detail: { isLiveServer: cachedTreeFromServer } }));
    return { rootData: cachedTreeRoot, isLiveServer: cachedTreeFromServer };
  }
  if (!forceRefresh && inFlightTreePromise) {
    return inFlightTreePromise;
  }

  const isGitHubPages = window.location.hostname.includes("github.io");
  const jsonUrl = `${(import.meta as any).env?.BASE_URL || "/"}seed.json`;

  const promise = (async () => {
    if (!isGitHubPages) {
      try {
        const res = await fetchWithTimeout(`${API_BASE_URL}/api/genealogy/tree`, { headers: getAuthHeaders() }, 2000);
        if (res.ok) {
          const json = await res.json();
          if (json?.data) {
            cachedTreeRoot = json.data;
            cachedTreeFromServer = true;
            window.dispatchEvent(new CustomEvent("tarombo:data-source", { detail: { isLiveServer: true } }));
            return { rootData: cachedTreeRoot, isLiveServer: true };
          }
        }
      } catch {
        // Fallback ke seed.json
      }
    }

    const res = await fetchWithTimeout(jsonUrl, {}, 4000);
    if (!res.ok) throw new Error(`Gagal memuat data dari ${jsonUrl}`);
    const json = await res.json();
    cachedTreeRoot = Array.isArray(json) ? buildHierarchyFromFlat(json) : json.data || json;
    cachedTreeFromServer = false;
    window.dispatchEvent(new CustomEvent("tarombo:data-source", { detail: { isLiveServer: false } }));
    return { rootData: cachedTreeRoot, isLiveServer: false };
  })();

  inFlightTreePromise = promise;
  try {
    return await promise;
  } finally {
    if (inFlightTreePromise === promise) {
      inFlightTreePromise = null;
    }
  }
}
