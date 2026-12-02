/**
 * Lightweight language-switch text morph.
 *
 * Performs a left-to-right character transition (e.g. DOCS -> 문OCS -> 문서)
 * by mutating existing text nodes directly. There is no React re-render per
 * frame, no extra DOM nodes, and layout is throttled to ~30fps to keep the
 * whole switch well under a millisecond of JS work per frame.
 *
 * Hard limits: 300ms duration, prefers-reduced-motion respected.
 */

const DEFAULT_DURATION_MS = 300;
const MIN_FRAME_MS = 32; // ~30fps cap — halves layout/paint work vs 60fps

const SKIP_ANCESTOR_SELECTOR =
  'script,style,noscript,textarea,option,canvas,[aria-hidden="true"]';

export type TextSnapshot = { node: Text; text: string };

type MorphPair = {
  node: Text;
  from: string;
  to: string;
  length: number;
  last: string;
};

type MorphRun = () => void;

let activeRun: MorphRun | null = null;

function collectTextNodes(): Text[] {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node: Node): number {
      const value = node.nodeValue;
      if (!value || !value.trim()) return NodeFilter.FILTER_REJECT;
      const parent = (node as Text).parentElement;
      if (!parent || parent.closest(SKIP_ANCESTOR_SELECTOR)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    },
  });

  const nodes: Text[] = [];
  let current = walker.nextNode();
  while (current) {
    nodes.push(current as Text);
    current = walker.nextNode();
  }
  return nodes;
}

function buildMorph(from: string, to: string, resolved: number, length: number): string {
  let result = '';
  for (let i = 0; i < length; i += 1) {
    if (i < resolved) {
      if (i < to.length) result += to[i];
    } else if (i < from.length) {
      result += from[i];
    }
  }
  return result;
}

/** Capture the currently rendered language so it can be morphed after the switch. */
export function captureTextSnapshot(): TextSnapshot[] {
  return collectTextNodes().map((node) => ({ node, text: node.nodeValue ?? '' }));
}

/** Immediately jump any running morph to its final text. */
export function finishActiveMorph(): void {
  const run = activeRun;
  activeRun = null;
  run?.();
}

/** Animate every text node that changed from the snapshot to its current value. */
export function morphTextNodes(snapshot: TextSnapshot[], durationMs = DEFAULT_DURATION_MS): void {
  finishActiveMorph();

  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const currentNodes = collectTextNodes();
  if (currentNodes.length !== snapshot.length) return; // DOM changed shape; keep final text

  const pairs: MorphPair[] = [];
  for (let i = 0; i < currentNodes.length; i += 1) {
    const node = currentNodes[i];
    const from = snapshot[i].text;
    const to = node.nodeValue ?? '';
    if (!from || from === to) continue;
    pairs.push({ node, from, to, length: Math.max(from.length, to.length), last: from });
  }
  if (pairs.length === 0) return;

  // Restore the previous language before paint so the morph starts from the
  // old strings rather than flashing the finished translation first.
  for (const pair of pairs) {
    if (pair.node.isConnected) pair.node.nodeValue = pair.from;
  }

  const start = performance.now();
  let lastFrame = 0;
  let rafId = 0;
  let timeoutId = 0;
  let finished = false;

  const apply = (progress: number) => {
    for (const pair of pairs) {
      if (!pair.node.isConnected || pair.last === pair.to) continue;
      if (pair.node.nodeValue !== pair.last) {
        // Something else (e.g. React) wrote this node; stop controlling it.
        pair.last = pair.to;
        continue;
      }
      const resolved = Math.floor(progress * pair.length);
      const value =
        resolved >= pair.length ? pair.to : buildMorph(pair.from, pair.to, resolved, pair.length);
      if (value !== pair.node.nodeValue) pair.node.nodeValue = value;
      pair.last = value;
    }
  };

  const finish = () => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(rafId);
    window.clearTimeout(timeoutId);
    for (const pair of pairs) {
      if (pair.node.isConnected && pair.node.nodeValue !== pair.to) {
        pair.node.nodeValue = pair.to;
      }
    }
    if (activeRun === finish) activeRun = null;
  };

  const frame = (now: number) => {
    if (finished) return;
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / durationMs);
    if (progress >= 1) {
      apply(1);
      finish();
      return;
    }
    if (elapsed - lastFrame >= MIN_FRAME_MS) {
      lastFrame = elapsed;
      apply(progress);
    }
    rafId = requestAnimationFrame(frame);
  };

  activeRun = finish;
  rafId = requestAnimationFrame(frame);
  // Safety net: if rAF is throttled (e.g. background tab) or never fires,
  // guarantee the final language is applied shortly after the duration.
  timeoutId = window.setTimeout(finish, durationMs + 120);
}
