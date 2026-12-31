import css from '../styles/tokens.css?raw';

// The guidance is here. The values are read from src/styles/tokens.css, so this page can't disagree with it.
const read = (block = '') => Object.fromEntries([...block.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value]));
const base = read(css.match(/:root\s*{([^}]*)}/)?.[1]);
const outdoorOnly = read(css.match(/\[data-theme="outdoor"\]\s*{([^}]*)}/)?.[1]);

export function tokenValue(name: string, outdoor = false): string {
  const value = (outdoor ? outdoorOnly[name] : undefined) ?? base[name] ?? '';
  const other = value.match(/^var\(--([\w-]+)\)$/)?.[1];
  return other ? tokenValue(other, outdoor) : value;
}

export const spaces = Object.keys(base).filter((name) => name.startsWith('space-'));

export const sizes: { name: string; usage: string }[] = [
  { name: 'target-min', usage: 'Smallest height of anything tappable.' },
  { name: 'target-action', usage: 'Height of a main action.' },
  { name: 'row-height', usage: 'Smallest height of a player row.' },
  { name: 'bar-height', usage: 'Smallest height of the connection bar.' },
  { name: 'radius-control', usage: 'Corners of buttons and fields.' },
  { name: 'border-control', usage: 'Outline of buttons and fields.' },
  { name: 'border-sheet', usage: 'Line above a correction panel.' },
];

export const motions: { name: string; usage: string }[] = [
  { name: 'motion-press', usage: 'Hover on the case study page. A press itself is instant.' },
  { name: 'motion-change', usage: 'Text fades, shirt colours, and the way back from a press.' },
  { name: 'motion-enter', usage: 'Panels, alerts, messages and toasts arriving.' },
  { name: 'motion-ease', usage: 'The curve for anything that moves.' },
];

export const colours: { name: string; usage: string }[] = [
  { name: "pitch-green", usage: "Identity green, the same in both themes. Use it for brand moments; use pitch-ground behind players." },
  { name: "pitch-ground", usage: "Screen ground behind the player grid." },
  { name: "pitch-stripe", usage: "Mown stripes on pitch-ground. Decoration only." },
  { name: "pitch-line", usage: "Pitch markings on pitch-ground. Decoration only: never carries meaning." },
  { name: "pitch-ink", usage: "Text and shirt outlines on pitch-ground and pitch-stripe." },
  { name: "bar", usage: "Connection bar and the bottom action bar." },
  { name: "on-bar", usage: "Text, icons and borders on bar." },
  { name: "surface", usage: "Screen header, correction panel, and the primary button." },
  { name: "surface-selected", usage: "The choice recorded now, inside a white panel." },
  { name: "ink", usage: "Text, icons and control borders on surface, surface-selected and face-ground." },
  { name: "attention", usage: "The missing players panel. Reserve it for things still waiting on the coach." },
  { name: "on-attention", usage: "Text and icons on attention. Also the fill of a button placed on it." },
  { name: "present-fill", usage: "Present shirt." },
  { name: "present-ink", usage: "Number and tick on present-fill." },
  { name: "absent-fill", usage: "Absent shirt and badge. On the pitch it always has an absent-ink outline." },
  { name: "absent-ink", usage: "Number, cross and outline on absent-fill." },
  { name: "late-fill", usage: "Late shirt and badge." },
  { name: "late-ink", usage: "Number, clock and outline on late-fill." },
  { name: "justified-fill", usage: "Justified shirt and badge. Close to present-fill in lightness, so always with justified-stripe, the speech bubble and the word." },
  { name: "justified-stripe", usage: "Stripes on the shoulders and sleeves of a justified shirt. Never behind the number." },
  { name: "justified-ink", usage: "Number, speech bubble and outline on justified-fill." },
  { name: "urgent", usage: "Ground of an urgent alert and the Find box. Only for a child who may be missing." },
  { name: "on-urgent", usage: "Text and outlined buttons on urgent. The warning icon and main button use attention." },
  { name: "drawing-ground", usage: "Ground of an exercise drawing, and of the tile that replaces a missing one. The same in both themes." },
  { name: "drawing-line", usage: "Pitch markings inside an exercise drawing. Decoration only." },
  { name: "drawing-white", usage: "White players, cones, arrows and text on drawing-ground." },
  { name: "drawing-black", usage: "Black players on drawing-ground, always with a drawing-white outline." },
  { name: "face-ground", usage: "Circle behind a player photo or initials." },
  { name: "focus", usage: "Focus ring, always drawn with a white ring inside it so it shows on every ground." },
];

export const textStyles: { name: string; usage: string; sample: string }[] = [
  { name: "type-panel-title", usage: "The result at the top of a panel.", sample: "2 players missing" },
  { name: "type-screen-title", usage: "Team or screen name in the header.", sample: "Under-12 Blue" },
  { name: "type-sheet-title", usage: "Who or what is being corrected.", sample: "Dani Roca, number 4" },
  { name: "type-row-title", usage: "Full name in a list row.", sample: "Iker Navarro" },
  { name: "type-choice", usage: "The word on a choice.", sample: "Present" },
  { name: "type-message-title", usage: "What happened, at the top of a parent message.", sample: "Dani has arrived" },
  { name: "type-message-text", usage: "The one or two sentences a parent must read.", sample: "You don't need to do anything." },
  { name: "type-prompt", usage: "The one instruction above the players.", sample: "Tap anyone who isn't here" },
  { name: "type-action", usage: "The main action, 60px high.", sample: "Mark the other 14 present" },
  { name: "type-control", usage: "Every other button.", sample: "Arrived" },
  { name: "type-player", usage: "Name under a shirt.", sample: "Adrián" },
  { name: "type-player-compact", usage: "Name under a shirt when a panel is open or the squad is over 16.", sample: "Emma F." },
  { name: "type-player-long", usage: "Any name with a word longer than 7 letters.", sample: "Maximiliano" },
  { name: "type-body", usage: "Session details and longer text.", sample: "Training 17:30" },
  { name: "type-summary", usage: "Totals under a panel title.", sample: "14 present, 0 late, 2 absent" },
  { name: "type-detail", usage: "What happened, in one line. Also the connection bar.", sample: "Parent told at 17:45" },
  { name: "type-note", usage: "What Undo will undo. The smallest size allowed.", sample: "Dani absent" },
];
