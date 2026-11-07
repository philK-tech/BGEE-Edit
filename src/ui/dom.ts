export type Child = Node | string | number | null | undefined | false;
export type Attr = string | number | boolean | ((e: Event) => void);

/** Kleiner Element-Baukasten. Funktionen als Attribut werden zu Ereignis-Listenern ("onclick" oder "click"). */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, Attr> = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (typeof v === 'function') el.addEventListener(k.replace(/^on/, ''), v);
    // aria-* Attribute sind keine echten HTML-Boolean-Attribute: "true"/"false" als Text,
    // nicht nur An- oder Abwesenheit, sonst bleiben aria-selected="" und aria-pressed="" für
    // Screenreader ungültig und die Auswahl ist nicht erkennbar.
    else if (typeof v === 'boolean' && k.startsWith('aria-')) el.setAttribute(k, v ? 'true' : 'false');
    else if (typeof v === 'boolean') {
      if (v) el.setAttribute(k, '');
    } else el.setAttribute(k, String(v));
  }
  for (const c of children) if (c !== null && c !== undefined && c !== false) el.append(typeof c === 'number' ? String(c) : c);
  return el;
}

export const $ = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;

export function clear(el: Element): void {
  el.textContent = '';
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;

/** Kurze Meldung am oberen Rand. Fehler bleiben länger stehen. */
export function toast(message: string, kind: 'info' | 'ok' | 'error' = 'info'): void {
  const el = $('toast');
  el.textContent = message;
  el.className = `toast ${kind}`;
  el.hidden = !message;
  if (toastTimer) clearTimeout(toastTimer);
  if (message) toastTimer = setTimeout(() => (el.hidden = true), kind === 'error' ? 9000 : 3500);
}

export interface SheetHandle {
  close(): void;
}

const FOCUSABLE = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Unteres Blatt (auf dem iPhone von unten, am Desktop mittig). Schließt per Tippen daneben, Escape oder Knopf. */
export function openSheet(title: string, sub: string, body: HTMLElement, onClose?: () => void): SheetHandle {
  const back = h('div', { class: 'sheet-back' });
  // Wer das Blatt geöffnet hat (meist ein Knopf), bekommt beim Schließen den Fokus zurück,
  // sonst fällt er auf <body> zurück und Tastatur- oder Screenreader-Navigation springt an den Anfang.
  const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const close = () => {
    document.removeEventListener('keydown', onKey);
    back.remove();
    document.body.classList.remove('noscroll');
    opener?.focus?.();
    onClose?.();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  const sheet = h(
    'div',
    { class: 'sheet', role: 'dialog', 'aria-modal': 'true', 'aria-label': title, tabindex: -1 },
    h('div', { class: 'sheet-head' }, h('div', {}, h('div', { class: 'sheet-title' }, title), sub ? h('div', { class: 'sheet-sub' }, sub) : null), h('button', { type: 'button', class: 'iconbtn', 'aria-label': 'Schließen', onclick: close }, '✕')),
    body,
  );
  back.addEventListener('click', (e) => {
    if (e.target === back) close();
  });
  back.append(sheet);
  document.body.append(back);
  document.body.classList.add('noscroll');
  document.addEventListener('keydown', onKey);
  // Fokus ins Blatt setzen, sonst bleibt er auf dem (jetzt verdeckten) Auslöser im Hintergrund stehen.
  (sheet.querySelector<HTMLElement>(FOCUSABLE) ?? sheet).focus({ preventScroll: true });
  return { close };
}

export const clampInt = (v: number, min: number, max: number): number => Math.min(max, Math.max(min, Math.trunc(v)));
