/**
 * Spielvariablen und Effektliste, nach dem Vorbild der Reiter „Global Vars“ und „Affects“ in Shadow Keeper
 * (Aaron O'Neil). Beide öffnen sich als Blatt, weil die Listen sehr lang werden können.
 */
import { h, openSheet, toast } from './dom.js';
import { changed, hooks, type ViewChar } from './state.js';
import { card, note } from './widgets.js';
import type { GameFile } from '../game.js';
import type { ChrFile, EffectEntry } from '../chr.js';
import { PROFICIENCY_OPCODE, effectName, fromEquippedItem, isScriptState, timingName } from '../effect-names.js';
import { itemLabel, itemName } from '../item-names.js';
import { spellLabel } from '../spells.js';
import { spellName } from '../spell-names.js';

/** Höchstzahl gleichzeitig gezeigter Zeilen, damit die Liste auf dem iPad flüssig bleibt. */
const MAX_ROWS = 150;

// ------------------------------------------------------------------ Spielvariablen

export function globalsCard(g: GameFile): HTMLElement {
  const n = g.getGlobals().length;
  return card(
    'Spielvariablen',
    note(n ? `${n} Variablen im Spielstand. Sie steuern Quests, Gespräche und Ereignisse.` : 'Dieser Spielstand enthält keine lesbaren Variablen.'),
    n ? h('button', { type: 'button', class: 'btn small ghost', onclick: () => openGlobals(g) }, 'Variablen ansehen und ändern') : null,
  );
}

function openGlobals(g: GameFile): void {
  const search = h('input', { type: 'search', placeholder: 'Name suchen, z. B. CHAPTER …', autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Variable suchen' });
  const onlySet = h('input', { type: 'checkbox' });
  const list = h('ul', { class: 'members' });
  const info = h('p', { class: 'muted small' });

  const render = () => {
    const q = search.value.trim().toUpperCase();
    const all = g.getGlobals();
    const hits = all.filter((v) => (!q || v.name.toUpperCase().includes(q)) && (!onlySet.checked || v.value !== 0));
    list.replaceChildren(
      ...hits.slice(0, MAX_ROWS).map((v) => {
        const name = v.name.trim() || `(ohne Namen ${v.index + 1})`;
        const input = h('input', { type: 'number', inputmode: 'numeric', value: String(v.value), 'aria-label': `Wert von ${name}`, class: 'varval' });
        input.addEventListener('change', () => {
          const next = Number(input.value);
          if (!Number.isFinite(next) || input.value.trim() === '') {
            input.value = String(v.value);
            return toast('Bitte eine ganze Zahl eingeben.', 'error');
          }
          g.setGlobalAt(v.index, next);
          const now = g.getGlobals()[v.index]!.value;
          input.value = String(now);
          if (now !== v.value) {
            changed(`variable:${v.index}`, `Variable ${name}`, v.value, now);
            v.value = now;
          }
        });
        return h('li', { class: 'member' }, h('span', { class: 'mname' }, name), input);
      }),
    );
    info.textContent = hits.length > MAX_ROWS ? `${hits.length} Treffer, die ersten ${MAX_ROWS} sind zu sehen. Suche genauer.` : `${hits.length} von ${all.length} Variablen.`;
  };
  search.addEventListener('input', render);
  onlySet.addEventListener('change', render);
  render();

  openSheet(
    'Spielvariablen',
    'globale Variablen aus BALDUR.GAM',
    h(
      'div',
      { class: 'sheet-body' },
      h('p', { class: 'note' }, 'Nur ändern, wenn du weißt, wofür die Variable steht. Falsche Werte können Quests und Gespräche unlösbar machen. Vorher den Spielstand sichern. Rückgängig nimmt jede Änderung einzeln zurück.'),
      search,
      h('label', { class: 'check' }, onlySet, h('span', {}, 'Nur Variablen ungleich 0')),
      info,
      list,
    ),
    hooks.view,
  );
}

// ------------------------------------------------------------------ Effekte

/** Quelle mit deutschem Namen, wenn bekannt: erst Zauber, dann Gegenstand, sonst der Code. */
const sourceName = (resref: string): string => {
  if (!resref) return '';
  if (spellName(resref)) return spellLabel(resref).name;
  if (itemName(resref)) return itemLabel(resref).name;
  return resref;
};

/** Entfernen nur für Effekte, die weder von getragenen Gegenständen kommen noch Skriptzustände sind. */
const removable = (e: EffectEntry) => !fromEquippedItem(e.timing) && !isScriptState(e.opcode);

function effectLine(e: EffectEntry): string {
  const parts = [timingName(e.timing)];
  if (e.param1 || e.param2) parts.push(`Werte ${e.param1} / ${e.param2}`);
  if (e.resource) parts.push(`Ressource ${e.resource}`);
  const src = sourceName(e.source);
  if (src) parts.push(`von ${src}`);
  return parts.join(' · ');
}

/** Effekte, die die Liste zeigt: ohne Waffenfertigkeiten, die haben einen eigenen Reiter. */
const listed = (cre: ChrFile) => cre.listEffects().filter((e) => e.opcode !== PROFICIENCY_OPCODE);

export function effectsCard(v: ViewChar): HTMLElement {
  const all = listed(v.cre);
  const free = all.filter(removable).length;
  const text = !all.length
    ? 'Keine Effekte außer den Waffenfertigkeiten.'
    : `${all.length} ${all.length === 1 ? 'Effekt' : 'Effekte'} auf dem Charakter, ${free} davon ${free === 1 ? 'lässt' : 'lassen'} sich entfernen. Effekte getragener Gegenstände und Skriptzustände bleiben stehen. Waffenfertigkeiten stehen im Reiter „Fertigkeiten“.`;
  return card(
    'Effekte',
    note(text),
    all.length ? h('button', { type: 'button', class: 'btn small ghost', onclick: () => openEffects(v) }, 'Effekte ansehen') : null,
  );
}

function openEffects(v: ViewChar): void {
  const cre = v.cre;
  const search = h('input', { type: 'search', placeholder: 'Effekt oder Quelle suchen …', autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Effekt suchen' });
  const list = h('ul', { class: 'members' });
  const info = h('p', { class: 'muted small' });

  const render = () => {
    const q = search.value.trim().toLowerCase();
    const all = listed(cre);
    const hits = all.filter((e) => !q || `${effectName(e.opcode)} ${e.opcode} ${effectLine(e)} ${e.source}`.toLowerCase().includes(q));
    list.replaceChildren(
      ...hits.slice(0, MAX_ROWS).map((e) =>
        h(
          'li',
          { class: 'member' },
          h('span', { class: 'mname' }, `${effectName(e.opcode)} (${e.opcode})`, h('small', {}, effectLine(e))),
          !removable(e)
            ? h('span', { class: 'muted small' }, fromEquippedItem(e.timing) ? 'Gegenstand' : 'Skript')
            : h('button', {
                type: 'button',
                class: 'btn small danger',
                'aria-label': `${effectName(e.opcode)} entfernen`,
                onclick: () => {
                  const before = listed(cre).length;
                  cre.removeEffects([e.index]);
                  changed(`${v.title}: Effekte`, `${v.title}: Effekte`, before, listed(cre).length);
                  toast(`${effectName(e.opcode)} entfernt.`, 'ok');
                  render();
                },
              }, 'Entfernen'),
        ),
      ),
    );
    info.textContent = hits.length > MAX_ROWS ? `${hits.length} Treffer, die ersten ${MAX_ROWS} sind zu sehen.` : `${hits.length} von ${all.length} Effekten.`;
  };
  search.addEventListener('input', render);
  render();

  openSheet(
    'Effekte',
    v.title,
    h(
      'div',
      { class: 'sheet-body' },
      h('p', { class: 'note' }, 'Hier lassen sich Zauberwirkungen, Flüche oder hängengebliebene Zustände entfernen. Effekte getragener Gegenstände verschwinden mit dem Ablegen des Gegenstands. Manche Effekte gehören zu Klassenfähigkeiten oder Quests, im Zweifel lieber stehen lassen.'),
      search,
      info,
      list,
    ),
    hooks.view,
  );
}
