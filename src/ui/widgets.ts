import { h, clampInt, type Child } from './dom.js';
import { icon } from './icons.js';
import { changed } from './state.js';

export interface StepperOpts {
  /** Anzeigename und Schlüssel im Änderungsprotokoll, z. B. "Xan: Stärke". */
  label: string;
  /** Sichtbare Beschriftung, falls sie kürzer sein soll als der Protokollname. */
  display?: string;
  get: () => number;
  set: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  hint?: string;
  icon?: string;
  /** Schnellwahl-Knöpfe, z. B. +1000. */
  presets?: { label: string; to: (cur: number) => number }[];
  compact?: boolean;
  onAfter?: () => void;
}

/** Zahlenfeld mit Minus/Plus. Zeigt nach jeder Eingabe den tatsächlich gespeicherten (begrenzten) Wert. */
export function stepper(o: StepperOpts): HTMLElement {
  const step = o.step ?? 1;
  const input = h('input', { type: 'number', inputmode: 'numeric', min: o.min, max: o.max, value: o.get(), 'aria-label': o.label });
  const commit = (raw: number) => {
    const before = o.get();
    if (!Number.isFinite(raw)) {
      input.value = String(before);
      return;
    }
    o.set(clampInt(raw, o.min, o.max));
    const after = o.get();
    input.value = String(after);
    if (after !== before) {
      changed(o.label, o.label, before, after);
      o.onAfter?.();
    }
  };
  input.addEventListener('change', () => commit(input.value.trim() === '' ? NaN : Number(input.value)));
  const minus = h('button', { type: 'button', class: 'pm', 'aria-label': `${o.label} verringern`, onclick: () => commit(o.get() - step) }, '−');
  const plus = h('button', { type: 'button', class: 'pm', 'aria-label': `${o.label} erhöhen`, onclick: () => commit(o.get() + step) }, '+');
  const label = h('span', { class: 'stp-label' }, o.icon ? icon(o.icon) : null, o.display ?? (o.label.includes(': ') ? o.label.split(': ').slice(1).join(': ') : o.label));
  return h(
    'div',
    { class: `stp${o.compact ? ' compact' : ''}` },
    label,
    h('div', { class: 'stp-ctl' }, minus, input, plus),
    o.hint ? h('small', {}, o.hint) : null,
    o.presets?.length
      ? h('div', { class: 'presets' }, ...o.presets.map((p) => h('button', { type: 'button', class: 'chip', onclick: () => commit(p.to(o.get())) }, p.label)))
      : null,
  );
}

/** Sterne-Auswahl. Tippen auf den aktuell höchsten Stern senkt um eins. */
export function stars(label: string, value: number, max: number, onChange: (v: number) => void, limit = max): HTMLElement {
  let cur = value;
  const box = h('div', { class: 'stars', role: 'group', 'aria-label': label });
  const draw = () => {
    box.textContent = '';
    for (let i = 1; i <= max; i++) {
      box.append(
        h(
          'button',
          {
            type: 'button',
            class: `star${i <= cur ? ' on' : ''}${i > limit ? ' over' : ''}`,
            'aria-label': `${label}: ${i} ${i === 1 ? 'Stern' : 'Sterne'}`,
            'aria-pressed': i <= cur,
            onclick: () => {
              cur = cur === i ? i - 1 : i;
              onChange(cur);
              draw();
            },
          },
          // Kästchen wie im Charakterbogen des Spiels.
          h('span', { class: 'pip', 'aria-hidden': 'true' }),
        ),
      );
    }
  };
  draw();
  return box;
}

/** Schalter mit Beschriftung. */
export function toggle(label: string, on: boolean, onChange: (v: boolean) => void): HTMLElement {
  const box = h('input', { type: 'checkbox', role: 'switch', ...(on ? { checked: true } : {}) });
  box.addEventListener('change', () => onChange(box.checked));
  return h('label', { class: 'switch' }, box, h('span', { class: 'track' }), h('span', {}, label));
}

/** Auswahlfeld für ein ID-Feld. Unbekannte Werte bleiben als eigener Eintrag erhalten. */
export function idSelect(
  label: string,
  current: number,
  table: Record<number, string>,
  nameOf: (id: number) => string,
  onPick: (id: number) => void,
): HTMLElement {
  const sel = h('select', { 'aria-label': label });
  const ids = Object.keys(table).map(Number).sort((a, b) => table[a]!.localeCompare(table[b]!));
  for (const id of ids) sel.append(h('option', { value: id, ...(id === current ? { selected: true } : {}) }, table[id]!));
  if (!table[current]) sel.append(h('option', { value: current, selected: true }, nameOf(current)));
  sel.addEventListener('change', () => onPick(Number(sel.value)));
  return h('label', { class: 'field' }, h('span', { class: 'flabel' }, label), sel);
}

/** Beschriftete Gruppe (Karte). */
export function card(title: string, ...children: Child[]): HTMLElement {
  return h('section', { class: 'card' }, h('h3', {}, title), ...children);
}

export function note(text: string): HTMLElement {
  return h('p', { class: 'note' }, text);
}
