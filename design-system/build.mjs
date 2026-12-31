// Writes the design system files. Values come from canvas/register-screen.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
const put = (p, s) => { const u = new URL('./project/' + p, import.meta.url); mkdirSync(new URL('.', u), { recursive: true }); writeFileSync(u, s); };
const c = (name, pitch, outdoor, usage) => ({ name, value: outdoor ? { pitch, outdoor } : { pitch }, usage });
const v = (name, value, usage) => ({ name, value, usage });
const t = (name, fontSize, lineHeight, fontWeight, usage, sample) => ({ name: 'type-' + name, fontSize: fontSize + 'rem', lineHeight, fontWeight, usage, sample });
const tokens = {
  name: 'Football academy', version: 1,
  color: { themes: [{ id: 'pitch', name: 'Pitch' }, { id: 'outdoor', name: 'Outdoor' }], tokens: [
    c('pitch-green', '#0a5c36', 0, 'Identity green, the same in both themes. Use it for brand moments; use pitch-ground behind players.'),
    c('pitch-ground', '{pitch-green}', '#ffffff', 'Screen ground behind the player grid.'),
    c('pitch-stripe', '#0c653c', '#ffffff', 'Mown stripes on pitch-ground. Decoration only.'),
    c('pitch-line', '#2f7d56', '#cfd6d1', 'Pitch markings on pitch-ground. Decoration only: never carries meaning.'),
    c('pitch-ink', '#ffffff', '#000000', 'Text and shirt outlines on pitch-ground and pitch-stripe.'),
    c('bar', '#073f25', '#000000', 'Connection bar and the bottom action bar.'),
    c('on-bar', '#ffffff', 0, 'Text, icons and borders on bar.'),
    c('surface', '#ffffff', 0, 'Screen header, correction panel, and the primary button.'),
    c('surface-selected', '#e4e8e5', 0, 'The choice recorded now, inside a white panel.'),
    c('ink', '#0a3d25', 0, 'Text, icons and control borders on surface, surface-selected and face-ground.'),
    c('attention', '#ffd21f', 0, 'The missing players panel. Reserve it for things still waiting on the coach.'),
    c('on-attention', '#17110c', 0, 'Text and icons on attention. Also the fill of a button placed on it.'),
    c('present-fill', '#ffffff', '#bfe8cf', 'Present shirt.'),
    c('present-ink', '#0a4a2c', '#000000', 'Number and tick on present-fill.'),
    c('absent-fill', '#17110c', 0, 'Absent shirt and badge. On the pitch it always has an absent-ink outline.'),
    c('absent-ink', '#ffffff', 0, 'Number, cross and outline on absent-fill.'),
    c('late-fill', '#ffd21f', 0, 'Late shirt and badge.'),
    c('late-ink', '#17110c', 0, 'Number, clock and outline on late-fill.'),
    c('justified-fill', '#aebbb3', 0, 'Justified shirt and badge. Close to present-fill in lightness, so always with justified-stripe, the speech bubble and the word.'),
    c('justified-stripe', '#7f8f86', 0, 'Stripes on the shoulders and sleeves of a justified shirt. Never behind the number.'),
    c('justified-ink', '#17110c', 0, 'Number, speech bubble and outline on justified-fill.'),
    c('urgent', '#17110c', 0, 'Ground of an urgent alert and the Find box. Only for a child who may be missing.'),
    c('on-urgent', '#ffffff', 0, 'Text and outlined buttons on urgent. The warning icon and main button use attention.'),
    c('drawing-ground', '{pitch-green}', 0, 'Ground of an exercise drawing, and of the tile that replaces a missing one. The same in both themes.'),
    c('drawing-line', '#2f7d56', 0, 'Pitch markings inside an exercise drawing. Decoration only.'),
    c('drawing-white', '#ffffff', 0, 'White players, cones, arrows and text on drawing-ground.'),
    c('drawing-black', '#17110c', 0, 'Black players on drawing-ground, always with a drawing-white outline.'),
    c('face-ground', '#d5eadd', 0, 'Circle behind a player photo or initials.'),
    c('focus', '#1557ff', 0, 'Focus ring, always drawn with a white ring inside it so it shows on every ground.'),
  ] },
  type: { fonts: [], families: { sans: "'Saira Semi Condensed', 'Arial Narrow', Arial, sans-serif" }, groups: [
    { name: 'Titles', family: 'sans', styles: [
      t('panel-title', 1.563, 1.1, 800, 'The result at the top of a panel.', '2 players missing'),
      t('screen-title', 1.5, 1.1, 800, 'Team or screen name in the header.', 'Under-12 Blue'),
      t('sheet-title', 1.375, 1.15, 800, 'Who or what is being corrected.', 'Dani Roca, number 4'),
      t('row-title', 1.25, 1.15, 800, 'Full name in a list row.', 'Iker Navarro'),
      t('choice', 1.188, 1.2, 800, 'The word on a choice.', 'Present') ] },
    { name: 'Messages', family: 'sans', styles: [
      t('message-title', 1.75, 1.1, 800, 'What happened, at the top of a parent message.', 'Dani has arrived'),
      t('message-text', 1.188, 1.35, 600, 'The one or two sentences a parent must read.', "You don't need to do anything.") ] },
    { name: 'Actions', family: 'sans', styles: [
      t('prompt', 1.188, 1.25, 700, 'The one instruction above the players.', "Tap anyone who isn't here"),
      t('action', 1.125, 1.15, 700, 'The main action, 60px high.', 'Mark the other 14 present'),
      t('control', 1.063, 1.2, 700, 'Every other button.', 'Arrived') ] },
    { name: 'Players', family: 'sans', styles: [
      t('player', 1.125, 1.15, 700, 'Name under a shirt.', 'Adrián'),
      t('player-compact', 1, 1.15, 700, 'Name under a shirt when a panel is open or the squad is over 16.', 'Emma F.'),
      t('player-long', .875, 1.15, 700, 'Any name with a word longer than 7 letters.', 'Maximiliano') ] },
    { name: 'Reading', family: 'sans', styles: [
      t('body', 1, 1.35, 400, 'Session details and longer text.', 'Training 17:30'),
      t('summary', 1, 1.35, 600, 'Totals under a panel title.', '14 present, 0 late, 2 absent'),
      t('detail', .938, 1.3, 600, 'What happened, in one line. Also the connection bar.', 'Parent told at 17:45'),
      t('note', .875, 1.2, 600, 'What Undo will undo. The smallest size allowed.', 'Dani absent') ] } ] },
  spacing: { tokens: [ v('space-4', '4px', 'Above a shirt; tight vertical padding.'), v('space-6', '6px', 'Between player tiles; row padding.'), v('space-8', '8px', 'Between header controls, and between choices.'), v('space-10', '10px', 'Between buttons in the action bar.'), v('space-12', '12px', 'Between a face, its text and its button.'), v('space-14', '14px', 'Side padding of outlined buttons; top of a panel.'), v('space-16', '16px', 'Side padding of panels, bars and solid buttons.'), v('space-20', '20px', 'Left edge of text on every screen; bottom of the action bar.') ] },
  radius: { tokens: [ v('radius-control', '12px', 'Every button and choice.'), v('radius-round', '50%', 'Player faces and badges.') ] },
  size: { tokens: [ v('target-min', '48px', 'Smallest height of anything a coach taps.'), v('target-action', '60px', 'Main action, Undo and choices.'), v('row-height', '64px', 'Smallest list row. It grows with the text.'), v('bar-height', '44px', 'Connection bar. It is information, not a target.') ] },
  stroke: { tokens: [ v('border-control', '2px', 'Outline of buttons and choices.'), v('border-sheet', '3px', 'Top edge of a white panel over the pitch.'), v('shirt-stroke', '2.5', 'Shirt outline in the Pitch theme.'), v('shirt-stroke-outdoor', '3.5', 'Shirt outline in the Outdoor theme.') ] },
};
put('tokens.json', JSON.stringify(tokens, null, 1));

put('components/bundle.css', `.ac-button,.ac-icon-button,.ac-tile,.ac-choice{cursor:pointer;touch-action:manipulation;box-sizing:border-box;margin:0}
.ac-button:focus-visible,.ac-icon-button:focus-visible,.ac-tile:focus-visible,.ac-choice:focus-visible{outline:3px solid var(--focus);outline-offset:-3px;box-shadow:inset 0 0 0 5px #ffffff}
.ac-button{display:inline-flex;align-items:center;justify-content:center;gap:var(--space-8);min-height:var(--target-min);min-width:0;padding:var(--space-4) var(--space-16);border:var(--border-control) solid transparent;border-radius:var(--radius-control)}
.ac-button[data-size=action]{min-height:var(--target-action)}
.ac-button[data-variant=primary]{background:var(--surface);color:var(--ink);border-color:var(--on-bar)}
.ac-button[data-variant=quiet]{background:var(--bar);color:var(--on-bar);border-color:var(--on-bar)}
.ac-button[data-variant=outline]{background:var(--surface);color:var(--ink);border-color:var(--ink);padding-inline:var(--space-14)}
.ac-button[data-variant=strong]{background:var(--on-attention);color:var(--surface)}
.ac-button[data-variant=urgent]{background:var(--attention);color:var(--on-attention)}
.ac-button[data-variant=plain]{background:transparent;color:inherit;border-color:currentColor;padding-inline:var(--space-14);justify-content:flex-start;text-align:left}
.ac-button>span{min-width:0;overflow-wrap:anywhere}.ac-button span span{display:block}
.ac-icon-button{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--target-min);height:var(--target-min);padding:0;border:var(--border-control) solid var(--ink);border-radius:var(--radius-control);background:var(--surface);color:var(--ink)}
.ac-icon-button[data-plain]{border-color:transparent;background:transparent}
.ac-icon-button[aria-pressed=true]{background:#000000;color:#ffffff}
.ac-tile,.ac-badge{--s-fill:var(--pitch-ground);--s-line:var(--pitch-ink);--s-ink:var(--pitch-ink);--s-ring:var(--pitch-ink);--s-dash:5 4}
[data-status=present]{--s-fill:var(--present-fill);--s-ink:var(--present-ink);--s-dash:0}
[data-status=absent]{--s-fill:var(--absent-fill);--s-line:var(--absent-ink);--s-ink:var(--absent-ink);--s-ring:var(--absent-fill);--s-dash:0}
[data-status=justified]{--s-fill:var(--justified-fill);--s-line:var(--justified-ink);--s-ink:var(--justified-ink);--s-ring:var(--justified-fill);--s-dash:0}
[data-status=late]{--s-fill:var(--late-fill);--s-line:var(--late-ink);--s-ink:var(--late-ink);--s-ring:var(--late-fill);--s-dash:0}
.ac-tile{display:flex;flex-direction:column;align-items:center;min-width:0;width:100%;padding:var(--space-4) 0 0;border:0;background:transparent;color:var(--pitch-ink)}
.ac-tile svg{flex:none}.ac-tile>span{max-width:100%;overflow-wrap:anywhere;text-align:center}
.ac-shirt{fill:var(--s-fill);stroke:var(--s-line);stroke-width:var(--shirt-stroke);stroke-dasharray:var(--s-dash);stroke-linejoin:round}
[data-theme=outdoor] .ac-shirt{stroke-width:var(--shirt-stroke-outdoor)}
.ac-shirt-line{fill:none}.ac-stripe{fill:var(--justified-stripe)}.ac-s-fill{fill:var(--s-fill)}
.ac-s-ink{fill:var(--s-ink)}.ac-s-mark{fill:none;stroke:var(--s-ink);stroke-linecap:round;stroke-linejoin:round}
.ac-ring{fill:var(--face-ground);stroke:var(--s-ring);stroke-width:3;stroke-dasharray:var(--s-dash)}
.ac-badge-disc{fill:var(--s-fill);stroke:var(--s-line);stroke-width:2}
.ac-num-disc{fill:var(--surface);stroke:var(--ink);stroke-width:1.5}.ac-ink{fill:var(--ink)}.ac-halo{fill:var(--absent-ink)}
.ac-status{display:inline-flex;align-items:center;gap:var(--space-6);flex:none}
.ac-row{display:flex;align-items:center;gap:var(--space-12);min-height:var(--row-height);padding:var(--space-6) 0;box-sizing:border-box}
.ac-face{display:flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border-radius:var(--radius-round);background:var(--surface);color:var(--on-attention);object-fit:cover;overflow:hidden}
.ac-grow{flex:1;min-width:0;overflow-wrap:anywhere}
.ac-sync{display:flex;align-items:center;gap:var(--space-10);min-height:var(--bar-height);padding:0 var(--space-16) 0 var(--space-20);background:var(--bar);color:var(--on-bar)}
.ac-sync .ac-grow{padding:var(--space-6) 0}.ac-sync .ac-button{margin:var(--space-6) 0}
.ac-header{display:flex;align-items:center;gap:var(--space-8);padding:var(--space-12) var(--space-16) var(--space-12) var(--space-20);background:var(--surface);color:var(--ink)}
.ac-header h1,.ac-panel h2{margin:0}.ac-header [data-plain]{margin:0 -4px 0 -12px}
.ac-choice{display:flex;align-items:center;gap:var(--space-12);width:100%;min-height:var(--target-action);padding:var(--space-6) var(--space-14);border:var(--border-control) solid var(--ink);border-radius:var(--radius-control);background:var(--surface);color:var(--ink);text-align:left}
.ac-choice[aria-pressed=true]{background:var(--surface-selected)}.ac-choice span span{display:block}
.ac-panel{padding:var(--space-14) var(--space-16) var(--space-16) var(--space-20);animation:ac-rise .32s cubic-bezier(.16,1,.3,1)}
.ac-panel[data-tone=attention]{background:var(--attention);color:var(--on-attention)}
.ac-panel[data-tone=surface]{background:var(--surface);color:var(--ink);border-top:var(--border-sheet) solid var(--ink)}
.ac-alert{background:var(--urgent);color:var(--on-urgent);padding:18px var(--space-16) var(--space-20) var(--space-20)}
.ac-alert h2,.ac-alert p,.ac-message h1,.ac-message p,.ac-message dl,.ac-message dd{margin:0}.ac-alert h2:focus,.ac-message h1:focus{outline:none}
.ac-alert p{margin-top:var(--space-6)}
.ac-alert-head{display:flex;align-items:flex-start;gap:var(--space-14)}.ac-alert-head>svg{color:var(--attention)}
.ac-alert-actions{display:flex;flex-wrap:wrap;gap:var(--space-10);margin-top:var(--space-16)}.ac-alert-actions .ac-button{flex:1 1 8rem;justify-content:center;text-align:center}
.ac-find{background:var(--urgent);color:var(--on-urgent);padding:var(--space-12) var(--space-14);margin:var(--space-6) 0}
.ac-find .ac-alert-head{gap:var(--space-12)}.ac-find .ac-alert-actions{gap:var(--space-8);margin-top:var(--space-10)}
.ac-message{background:var(--surface);color:var(--ink)}
.ac-message-top{display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-12) var(--space-16);padding:var(--space-20);background:var(--pitch-ground);color:var(--pitch-ink)}
.ac-message-top h1{flex:1 1 9rem;min-width:0;text-wrap:balance}.ac-message-top svg{flex:none}
.ac-message-body{padding:var(--space-16) var(--space-20) var(--space-20)}
.ac-notice{display:inline-flex;align-items:center;gap:var(--space-6);padding:var(--space-4) var(--space-10);border-radius:var(--radius-control);background:var(--surface-selected)}
.ac-message .type-message-text{margin:var(--space-14) 0}
.ac-fact{display:flex;flex-wrap:wrap;justify-content:space-between;gap:0 var(--space-12);padding:var(--space-8) 0;border-top:1px solid var(--surface-selected)}
.ac-message .ac-signature{margin-top:var(--space-14)}
.ac-message-actions{display:flex;flex-direction:column;gap:var(--space-10);padding:var(--space-14) var(--space-16) var(--space-20);border-top:var(--border-sheet) solid var(--ink)}
.ac-message-actions .ac-button{width:100%}.ac-message-actions .type-prompt{margin:0 0 0 var(--space-4)}
.ac-chips{display:flex;flex-wrap:wrap;gap:var(--space-8)}.ac-chips .ac-button{padding-inline:var(--space-14)}
.ac-chips .ac-button[aria-pressed=true]{background:var(--ink);color:var(--surface)}
.ac-chips[data-scroll]{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--space-20));padding:var(--space-4) var(--space-20)}.ac-chips[data-scroll] .ac-button{flex:none}
.ac-field{min-width:0;color:var(--ink)}.ac-field label{display:block;margin-bottom:var(--space-8)}.ac-field p,.ac-stepper p{margin:var(--space-6) 0 0}
.ac-input{display:block;width:100%;min-height:var(--target-min);box-sizing:border-box;margin:0;padding:var(--space-10) var(--space-14);border:var(--border-control) solid var(--ink);border-radius:var(--radius-control);background:var(--surface);color:var(--ink)}
.ac-field input.ac-input,.ac-field select.ac-input{font-weight:600}.ac-field textarea{resize:vertical}
.ac-input:focus-visible,.ac-exercise:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.ac-need{display:flex;align-items:center;gap:var(--space-6)}
.ac-stepper{display:flex;align-items:center;gap:var(--space-10);min-height:var(--target-action);border-top:1px solid var(--surface-selected);color:var(--ink)}.ac-stepper>output{min-width:4.2rem;text-align:center}
.ac-exercise{display:flex;align-items:center;gap:var(--space-14);width:100%;box-sizing:border-box;margin:0;padding:var(--space-12) 0;border:0;border-top:1px solid var(--surface-selected);background:transparent;color:var(--ink);text-align:left;cursor:pointer;touch-action:manipulation}
.ac-exercise .ac-grow>span{display:block}
.ac-drawing{display:block;flex:none;background:var(--drawing-ground)}.ac-drawing[data-wide]{width:100%;max-height:270px}
.ac-no-drawing{display:flex;align-items:center;justify-content:center;flex:none;box-sizing:border-box;width:96px;min-height:72px;padding:var(--space-4);background:var(--drawing-ground);color:var(--drawing-white);text-align:center;overflow-wrap:anywhere}
.ac-key{display:flex;flex-wrap:wrap;gap:var(--space-6) var(--space-16);padding:var(--space-10) var(--space-20);background:var(--bar);color:var(--on-bar)}.ac-key span{display:flex;align-items:center;gap:var(--space-6)}
.ac-fold{display:flex;align-items:center;gap:var(--space-10);padding:var(--space-10) 0;border-top:1px solid var(--surface-selected);color:var(--ink)}
.ac-panel-head{display:flex;align-items:center;gap:var(--space-12);min-height:var(--target-action)}
.ac-panel h2:focus{outline:none}
@keyframes ac-rise{from{clip-path:inset(100% 0 0)}to{clip-path:inset(0)}}
@media (prefers-reduced-motion:reduce){.ac-panel{animation:none}}
`);

const comps = ['Button', 'IconButton', 'PlayerTile', 'PlayerRow', 'StatusLabel', 'SyncBar', 'ScreenHeader', 'Choice', 'Panel', 'UrgentAlert', 'FindPlayer', 'ParentMessage', 'FilterChips', 'TextField', 'SelectField', 'Stepper', 'FoldedSection', 'ExerciseDrawing', 'ExerciseRow'];
put('components/bundle.js', `/* @ds-bundle: ${JSON.stringify({ format: 4, namespace: 'Academy', components: comps.map((name) => ({ name })) })} */
(function () {
  var R = window.React, h = R.createElement;
  var icons = { present: 'M5 12.5l4.5 4.5L19 7.5', absent: 'M6 6l12 12M18 6L6 18', late: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2', justified: 'M4 5h16v11h-8l-4 4v-4H4Z',
    bell: 'M6 10a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20.5h4', phone: 'M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
    plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6L6 18', search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l5 5', camera: 'M4 7h4l2-3h4l2 3h4v13H4ZM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3',
    back: 'M15 5l-7 7 7 7', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
    sun: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8',
    offline: 'M4 4l16 16M7 18h10M8 9a5 5 0 0 0-1 9M11 7a5 5 0 0 1 6 5a3 3 0 0 1 2 5', syncing: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
    synced: 'M5 12.5l4.5 4.5L19 7.5', failed: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5' };
  var words = { unrecorded: 'Not recorded', present: 'Present', absent: 'Absent', late: 'Late', justified: 'Justified' };
  var sync = { offline: 'Offline. Changes are saved on this phone', syncing: 'Sending changes…', synced: 'All changes saved', failed: 'Not sent yet, but safe on this phone' };
  function icon(name, size, w) { return h('svg', { 'aria-hidden': true, width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: w || 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', style: { flex: 'none' } }, h('path', { d: icons[name] })); }
  function mark(status, transform, w) { return icons[status] ? h('g', { transform: transform }, h('path', { className: 'ac-s-mark', d: icons[status], strokeWidth: w })) : null; }
  function initials(name) { return name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join(''); }

  var body = 'M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z';
  function shirt(status, number, id) {
    var j = status === 'justified';
    return [h('path', { key: 1, className: 'ac-shirt', d: body }),
      j ? h('g', { key: 2 }, h('defs', null, h('pattern', { id: id, width: 11, height: 11, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, h('rect', { className: 'ac-stripe', width: 4.5, height: 11 }))),
        h('path', { d: body, fill: 'url(#' + id + ')' }), h('path', { className: 'ac-s-fill', d: 'M22 23h34v46H22Z' }), h('path', { className: 'ac-shirt ac-shirt-line', d: body })) : null,
      h('text', { key: 3, className: 'ac-s-ink', x: 39, y: 44, textAnchor: 'middle', fontSize: 25, fontWeight: 800 }, number), h(R.Fragment, { key: 4 }, mark(status, 'translate(30.5 48) scale(.7)', 3.4))];
  }
  function useId() { return 'ac' + R.useId().replace(/[^a-z0-9]/gi, ''); }
  function Button(p) {
    var size = p.size || 'control';
    return h('button', { type: 'button', className: 'ac-button type-' + size, 'data-variant': p.variant || 'outline', 'data-size': size, onClick: p.onClick, 'aria-label': p.label, style: p.grow ? { flex: 1 } : undefined },
      p.icon ? icon(p.icon, 22) : null, h('span', null, p.detail ? h('span', { className: 'type-control' }, p.children) : p.children, p.detail ? h('span', { className: 'type-note' }, p.detail) : null));
  }
  function IconButton(p) { return h('button', { type: 'button', className: 'ac-icon-button', 'aria-label': p.label, 'aria-pressed': p.pressed, 'data-plain': p.plain ? '' : undefined, onClick: p.onClick }, icon(p.icon, 25, 2.2)); }
  function PlayerTile(p) {
    var s = p.status || 'unrecorded', id = useId(), label = p.label || p.name.split(' ')[0];
    var long = label.split(/[ -]/).some(function (w) { return w.length > 7; });
    var art = p.view === 'face'
      ? [h('defs', { key: 1 }, h('clipPath', { id: id }, h('circle', { cx: 39, cy: 35, r: 28.75 }))),
        s === 'absent' ? h('circle', { key: 2, className: 'ac-halo', cx: 39, cy: 35, r: 33.5 }) : null,
        h('circle', { key: 3, className: 'ac-ring', cx: 39, cy: 35, r: 30.5 }),
        p.photo ? h('image', { key: 4, href: p.photo, x: 9, y: 5, width: 60, height: 60, clipPath: 'url(#' + id + ')', preserveAspectRatio: 'xMidYMid slice' })
          : h('text', { key: 4, className: 'ac-ink', x: 39, y: 42.5, textAnchor: 'middle', fontSize: 21, fontWeight: 800 }, initials(p.name)),
        h('circle', { key: 5, className: 'ac-num-disc', cx: 13, cy: 59, r: 12 }), h('text', { key: 6, className: 'ac-ink', x: 13, y: 64, textAnchor: 'middle', fontSize: 14, fontWeight: 800 }, p.number),
        s !== 'unrecorded' ? h('g', { key: 7 }, h('circle', { className: 'ac-badge-disc', cx: 65, cy: 59, r: 12 }), mark(s, 'translate(57.2 51.2) scale(.65)', 3.6)) : null]
      : shirt(s, p.number, id);
    return h('button', { type: 'button', className: 'ac-tile', 'data-status': s, onClick: p.onClick, 'aria-label': p.name + ', number ' + p.number + ', ' + words[s] + (p.hint ? '. ' + p.hint : '') },
      h('svg', { 'aria-hidden': true, viewBox: '0 0 78 74', width: p.compact ? 58 : 78, style: { fontFamily: 'var(--font-sans)' } }, art),
      h('span', { className: long ? 'type-player-long' : p.compact ? 'type-player-compact' : 'type-player' }, label),
      s === 'absent' || s === 'late' || s === 'justified' || p.showStatus ? h('span', { className: 'type-detail', style: { lineHeight: 1.15 } }, words[s]) : null);
  }
  function StatusLabel(p) { return h('span', { className: 'ac-status type-control' }, icons[p.status] ? icon(p.status, 22) : null, words[p.status]); }
  function PlayerRow(p) {
    return h('div', { className: 'ac-row' }, p.photo ? h('img', { className: 'ac-face', src: p.photo, alt: '' }) : h('span', { className: 'ac-face type-control', 'aria-hidden': true }, initials(p.name)),
      h('div', { className: 'ac-grow' }, h('div', { className: 'type-row-title' }, p.name), h('div', { className: 'type-detail' }, p.detail)), p.children);
  }
  function SyncBar(p) {
    var s = p.state || 'synced';
    return h('div', { className: 'ac-sync type-detail', role: 'status' }, icon(s, 20, 2), h('span', { className: 'ac-grow' }, sync[s]), s === 'failed' && p.onRetry ? h(Button, { variant: 'primary', onClick: p.onRetry }, 'Retry') : null);
  }
  function ScreenHeader(p) {
    return h('header', { className: 'ac-header' }, p.onBack ? h(IconButton, { icon: 'back', label: p.backLabel || 'Back', plain: true, onClick: p.onBack }) : null,
      h('div', { className: 'ac-grow' }, h('h1', { className: 'type-screen-title' }, p.title), h('div', { className: 'type-body' }, p.detail)), p.children);
  }
  function Choice(p) {
    return h('button', { type: 'button', className: 'ac-choice', 'aria-pressed': !!p.selected, onClick: p.onClick }, icon(p.status, 26, 2.8),
      h('span', { className: 'ac-grow' }, h('span', { className: 'type-choice' }, words[p.status]), h('span', { className: 'type-detail' }, p.selected ? 'Recorded now' : p.detail)));
  }
  function Panel(p) {
    var tone = p.tone || 'attention';
    return h('section', { className: 'ac-panel', 'data-tone': tone, 'aria-label': p.title }, h('div', { className: 'ac-panel-head' },
      h('div', { className: 'ac-grow' }, h('h2', { ref: p.titleRef, tabIndex: -1, className: tone === 'surface' ? 'type-sheet-title' : 'type-panel-title' }, p.title), p.summary ? h('div', { className: 'type-summary' }, p.summary) : null), p.action), p.children);
  }
  function UrgentAlert(p) {
    return h('section', { className: 'ac-alert', 'aria-label': 'Urgent alert' }, h('div', { className: 'ac-alert-head' }, icon('failed', 34),
      h('div', { className: 'ac-grow' }, h('h2', { ref: p.titleRef, tabIndex: -1, className: 'type-panel-title' }, 'Is ' + p.firstName + ' here?'),
        h('p', { className: 'type-message-text' }, p.name + "'s parent says " + p.firstName + ' should be at training.'), h('p', { className: 'type-detail' }, p.detail))),
      h('div', { className: 'ac-alert-actions' }, h(Button, { variant: 'plain', size: 'action', onClick: p.onNotHere }, 'Not here'), h(Button, { variant: 'urgent', size: 'action', onClick: p.onHere }, p.firstName + ' is here')));
  }
  function FindPlayer(p) {
    return h('div', { className: 'ac-find' }, h('div', { className: 'ac-alert-head' }, icon('failed', 28), h('div', { className: 'ac-grow' }, h('div', { className: 'type-row-title' }, 'Find ' + p.name), h('div', { className: 'type-detail' }, 'Parent expects ' + p.firstName + ' at training'))),
      h('div', { className: 'ac-alert-actions' }, h(Button, { variant: 'urgent', onClick: p.onCall }, p.calling ? 'Calling…' : 'Call the academy'), h(Button, { variant: 'plain', onClick: p.onHere }, p.firstName + ' is here')));
  }
  function ParentMessage(p) {
    var id = useId();
    return h('article', { className: 'ac-message' },
      h('div', { className: 'ac-message-top' }, h('svg', { 'aria-hidden': true, className: 'ac-badge', 'data-status': p.status, viewBox: '0 0 78 74', width: 104, style: { fontFamily: 'var(--font-sans)' } }, shirt(p.status, p.number, id)), h('h1', { ref: p.titleRef, tabIndex: -1, className: 'type-message-title' }, p.title)),
      h('div', { className: 'ac-message-body' }, h('div', { className: 'ac-notice type-detail' }, icon('bell', 18, 2.2), 'Automated notice'), h('p', { className: 'type-message-text' }, p.text),
        h('dl', null, (p.facts || []).map(function (f) { return h('div', { key: f[0], className: 'ac-fact' }, h('dt', { className: 'type-body' }, f[0]), h('dd', { className: 'type-control' }, f[1])); })),
        h('p', { className: 'ac-signature type-detail' }, 'Sent automatically by ' + p.academy)),
      p.children ? h('div', { className: 'ac-message-actions' }, p.question ? h('h2', { className: 'type-prompt' }, p.question) : null, p.children) : null);
  }
  function need(id, text) { return text ? h('p', { id: id, className: 'ac-need type-control' }, icon('failed', 22), h('span', null, text)) : null; }
  function FilterChips(p) {
    return h('div', { className: 'ac-chips', role: 'group', 'aria-label': p.label, 'data-scroll': p.scroll ? '' : undefined }, p.items.map(function (t) {
      var on = (p.selected || []).indexOf(t) >= 0;
      return h('button', { key: t, type: 'button', className: 'ac-button type-control', 'data-variant': 'outline', 'aria-pressed': on, onClick: function () { if (p.onPick) p.onPick(t); } }, h('span', null, t));
    }));
  }
  function field(p, id, control) {
    return h('div', { className: 'ac-field' }, h('label', { htmlFor: id, className: 'type-prompt' }, p.label), control, p.hint ? h('p', { id: id + 'h', className: 'type-detail' }, p.hint) : null, need(id + 'e', p.error));
  }
  function wiring(p, id) {
    var by = [p.error && id + 'e', p.hint && id + 'h'].filter(Boolean).join(' ');
    return { id: id, ref: p.inputRef, value: p.value, 'aria-invalid': !!p.error, 'aria-describedby': by || undefined, onChange: function (e) { p.onChange(e.target.value); } };
  }
  function TextField(p) {
    var id = useId(), a = wiring(p, id);
    a.placeholder = p.placeholder; a.className = 'ac-input ' + (p.multiline ? 'type-body' : 'type-choice');
    if (p.multiline) a.rows = p.rows || 4; else { a.type = 'text'; a.autoComplete = 'off'; }
    return field(p, id, h(p.multiline ? 'textarea' : 'input', a));
  }
  function SelectField(p) {
    var id = useId(), a = wiring(p, id); a.className = 'ac-input type-choice';
    return field(p, id, h('select', a, p.options.map(function (o) { return h('option', { key: o.value, value: o.value }, o.text); })));
  }
  function Stepper(p) {
    var id = useId();
    return h('div', { className: 'ac-stepper', role: 'group', 'aria-label': p.label, 'aria-describedby': p.error ? id : undefined }, h('div', { className: 'ac-grow' }, h('div', { className: 'type-prompt' }, p.label), need(id, p.error)),
      h(IconButton, { icon: 'minus', label: p.label + ': less', onClick: p.onLess }), h('output', { className: 'type-control' }, p.value), h(IconButton, { icon: 'plus', label: p.label + ': more', onClick: p.onMore }));
  }
  function FoldedSection(p) {
    return h('div', { className: 'ac-fold' }, icon('present', 22), h('div', { className: 'ac-grow' }, h('div', { className: 'type-control' }, p.name), h('div', { className: 'type-detail' }, p.summary)), h(Button, { label: 'Change ' + p.name.toLowerCase(), onClick: p.onOpen }, 'Change'));
  }
  function dot(kind, x, y, k) {
    var W = 'var(--drawing-white)', K = 'var(--drawing-black)';
    if (kind === 'cone') return h('path', { key: k, d: 'M' + (x - 3) + ' ' + (y + 3) + 'h6l-3-6z', fill: 'none', stroke: W, strokeWidth: 1.5, strokeLinejoin: 'round' });
    return h('circle', { key: k, cx: x, cy: y, r: kind === 'ball' ? 2.2 : 5, fill: kind === 'black' ? K : kind === 'joker' ? 'var(--drawing-ground)' : W, stroke: kind === 'ball' ? K : kind === 'white' ? 'none' : W, strokeWidth: kind === 'ball' ? 1 : kind === 'joker' ? 2 : 1.5, strokeDasharray: kind === 'joker' ? '3 2' : undefined });
  }
  var kinds = [['cones', 'cone'], ['white', 'white'], ['black', 'black'], ['jokers', 'joker']];
  function ExerciseDrawing(p) {
    var d = p.drawing, names = Object.assign({ white: 'With the ball', black: 'Defenders', joker: 'Joker', cone: 'Cone' }, p.names);
    var svg = h('svg', { className: 'ac-drawing', 'data-wide': p.small ? undefined : '', width: p.small ? 96 : undefined, viewBox: '0 0 120 90', role: p.small ? undefined : 'img', 'aria-hidden': p.small ? true : undefined, 'aria-label': p.small ? undefined : p.description },
      h('path', { d: 'M4 4H116V86H4ZM60 4V86', fill: 'none', stroke: 'var(--drawing-line)', strokeWidth: 1.5 }), h('path', { d: d.arrows || '', fill: 'none', stroke: 'var(--drawing-white)', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      kinds.map(function (k) { return (d[k[0]] || []).map(function (at, i) { return dot(k[1], at[0], at[1], k[1] + i); }); }), d.ball ? dot('ball', d.ball[0], d.ball[1], 'ball') : null);
    if (p.small) return svg;
    return h('div', null, h('div', { style: { background: 'var(--drawing-ground)' } }, svg), h('div', { className: 'ac-key type-detail' }, ['white', 'black', 'joker', 'cone'].filter(function (k) { return kinds.some(function (x) { return x[1] === k && (d[x[0]] || []).length; }); }).map(function (k) {
      return h('span', { key: k }, h('svg', { 'aria-hidden': true, width: 18, height: 18, viewBox: k === 'cone' ? '4 4 8 8' : '1 1 14 14' }, dot(k, 8, 8)), names[k]);
    })));
  }
  function ExerciseRow(p) {
    return h('button', { type: 'button', className: 'ac-exercise', onClick: p.onClick }, p.drawing ? h(ExerciseDrawing, { small: true, drawing: p.drawing }) : h('span', { className: 'ac-no-drawing type-detail', 'aria-hidden': true }, p.category),
      h('span', { className: 'ac-grow' }, h('span', { className: 'type-row-title' }, p.title), h('span', { className: 'type-detail' }, p.type + ', ' + p.minutes + ' min'), p.fit ? h('span', { className: 'type-detail' }, p.fit) : null, p.link ? h('span', { className: 'type-detail' }, p.link) : null));
  }
  window.Academy = { ${comps.map((n) => n + ': ' + n).join(', ')} };
})();
`);

put('components/index.d.ts', `import type { ReactNode, Ref } from 'react';
export type Status = 'unrecorded' | 'present' | 'absent' | 'late' | 'justified';
export type IconName = 'present' | 'absent' | 'late' | 'justified' | 'bell' | 'phone' | 'plus' | 'minus' | 'close' | 'search' | 'camera' | 'mic' | 'back' | 'undo' | 'sun' | 'offline' | 'syncing' | 'synced' | 'failed';
export interface ButtonProps { children: ReactNode; variant?: 'primary' | 'quiet' | 'outline' | 'strong' | 'urgent' | 'plain'; size?: 'control' | 'action'; icon?: IconName; /** Second line, such as what Undo will undo. */ detail?: string; /** Spoken name; must include the visible words. */ label?: string; /** Fill the row. */ grow?: boolean; onClick?: () => void }
export interface IconButtonProps { icon: IconName; label: string; /** Set for on/off buttons only. */ pressed?: boolean; plain?: boolean; onClick?: () => void }
export interface PlayerTileProps { name: string; number: number; status?: Status; /** Defaults to the first name. */ label?: string; view?: 'shirt' | 'face'; photo?: string; compact?: boolean; showStatus?: boolean; /** Spoken after the status. */ hint?: string; onClick?: () => void }
export interface PlayerRowProps { name: string; detail: string; photo?: string; /** One Button or StatusLabel. */ children?: ReactNode }
export interface StatusLabelProps { status: Status }
export interface SyncBarProps { state?: 'offline' | 'syncing' | 'synced' | 'failed'; onRetry?: () => void }
export interface ScreenHeaderProps { title: string; detail?: string; onBack?: () => void; backLabel?: string; /** Up to two controls. */ children?: ReactNode }
export interface ChoiceProps { status: 'justified' | 'present' | 'late' | 'absent'; selected?: boolean; /** What the parent will be told. */ detail?: string; onClick?: () => void }
export interface PanelProps { title: string; tone?: 'attention' | 'surface'; summary?: string; action?: ReactNode; titleRef?: Ref<HTMLHeadingElement>; children?: ReactNode }
export interface UrgentAlertProps { name: string; firstName: string; /** When it was sent, and who else can see it. */ detail: string; titleRef?: Ref<HTMLHeadingElement>; onHere: () => void; onNotHere: () => void }
export interface FindPlayerProps { name: string; firstName: string; calling?: boolean; onCall: () => void; onHere: () => void }
export interface ParentMessageProps { status: 'present' | 'absent' | 'late' | 'justified'; number: number; title: string; text: string; /** Label and value, in time order. */ facts?: [string, string][]; academy: string; question?: string; titleRef?: Ref<HTMLHeadingElement>; /** Up to two Buttons. */ children?: ReactNode }
export interface FilterChipsProps { /** Spoken name of the group. */ label: string; items: string[]; selected?: string[]; /** One sideways-scrolling row, inside 20px side padding. */ scroll?: boolean; onPick?: (item: string) => void }
export interface FieldProps { label: string; value: string; onChange: (value: string) => void; hint?: string; /** What to do, in words. Shown with an icon, never in red. */ error?: string }
export interface TextFieldProps extends FieldProps { multiline?: boolean; rows?: number; placeholder?: string; inputRef?: Ref<HTMLInputElement & HTMLTextAreaElement> }
export interface SelectFieldProps extends FieldProps { options: { value: string; text: string }[]; inputRef?: Ref<HTMLSelectElement> }
export interface StepperProps { label: string; /** With its unit, or "Not set". */ value: string; error?: string; onLess: () => void; onMore: () => void }
export interface FoldedSectionProps { name: string; summary: string; onOpen: () => void }
/** Points are [x, y] on a pitch 120 wide and 90 high. */
export interface Drawing { white?: [number, number][]; black?: [number, number][]; jokers?: [number, number][]; cones?: [number, number][]; ball?: [number, number]; /** SVG path for passes and runs. */ arrows?: string }
export type ExerciseDrawingProps = { drawing: Drawing; small: true } | { drawing: Drawing; small?: false; /** Read aloud in place of the drawing. */ description: string; names?: { white?: string; black?: string; joker?: string; cone?: string } }
export interface ExerciseRowProps { title: string; category: string; type: string; minutes: number; /** How it suits tonight's squad. */ fit?: string; /** "3 variants" or "Variant of ...". */ link?: string; drawing?: Drawing; onClick?: () => void }
`);

// Invented, drawn portraits: never real children.
const face = (skin, hair, cut) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><path fill="#d5eadd" d="M0 0h48v48H0z"/><path d="M6 48C7 37 16 35 24 35S41 37 42 48Z" fill="#0a5c36"/><path d="M20 29h8v8c-2 3-6 3-8 0Z" fill="${skin}"/><ellipse cx="24" cy="22" rx="10" ry="12" fill="${skin}"/><path d="${cut}" fill="${hair}"/></svg>`)}`;
const A = face('#f0c7a4', '#2b1d16', 'M13 21C12 9 36 9 35 21C31 15 18 15 13 21Z'), B = face('#7d4e35', '#15110f', 'M14 19C15 8 34 9 35 20C28 19 22 13 14 19Z');
const pre = (name, group, height, css, js, readme) => {
  put(`components/${name}/preview.html`, `<!-- @dsCard group="${group}" height=${height} -->
<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@400;600;700;800&display=swap">
<style>body{margin:0;font-family:var(--font-sans)}#root{box-sizing:border-box;width:100%;max-width:390px;${css}}</style></head><body><div id="root"></div>
<script>var h=React.createElement,A=window.Academy,no=function(){};ReactDOM.createRoot(document.getElementById('root')).render(h(React.Fragment,null,${js}));</script></body></html>
`);
  put(`components/${name}/README.md`, readme + '\n');
};
const onBar = 'background:var(--bar);color:var(--on-bar);padding:var(--space-12) var(--space-16);display:flex;flex-wrap:wrap;gap:var(--space-10);';
pre('Button', 'Actions', 238, onBar, `h(A.Button,{variant:'plain',size:'action',icon:'undo',detail:'Dani absent',label:'Undo: Dani absent'},'Undo'),h(A.Button,{variant:'primary',size:'action',grow:true},'Mark the other 14 present'),h('div',{style:{width:'100%',display:'flex'}},h(A.Button,{variant:'quiet',size:'action',grow:true},'Everyone is here')),h('div',{style:{width:'100%',display:'flex',gap:10}},h('div',{style:{background:'var(--surface)',padding:12}},h(A.Button,null,'Faces')),h('div',{style:{background:'var(--attention)',padding:12}},h(A.Button,{variant:'strong'},'Arrived')))`,
`Buttons start an action, and each ground has its own variant.

| Variant | Use on | For |
| --- | --- | --- |
| \`primary\` | \`bar\` | The main action, once the coach has done something |
| \`quiet\` | \`bar\` | The same action before anything is marked, so it is not pressed by accident |
| \`outline\` | \`surface\` | Header controls and Cancel |
| \`strong\` | \`attention\`, \`surface\` | The action on a waiting player; the main action for parents |
| \`urgent\` | \`urgent\` | The main answer to an urgent alert |
| \`plain\` | \`bar\`, \`attention\`, \`urgent\` | Undo; the second answer to an alert |

- Use \`size="action"\` (60px) for the main action and Undo. Everything else is 48px. Never go smaller.
- Say what will happen, with the real number: "Mark the other 14 present", not "Confirm".
- Undo always passes \`detail\` with what it will undo.
- If you set \`label\`, it must contain the visible words.
- When a press makes the button disappear, move focus to the panel title.`);
pre('IconButton', 'Actions', 72, 'background:var(--surface);padding:var(--space-12);display:flex;gap:var(--space-8);', `h(A.IconButton,{icon:'back',label:'Back to sessions',plain:true}),h(A.IconButton,{icon:'sun',label:'Outdoor mode',pressed:false}),h(A.IconButton,{icon:'sun',label:'Outdoor mode',pressed:true})`,
`An icon button is a 48px square for Back and for on/off settings in the header.

- Always give a \`label\`; screen readers have nothing else to read.
- Pass \`pressed\` only for on/off settings such as Outdoor mode. Keep the label the same in both states.
- Use \`plain\` for Back. If the meaning is not obvious from the icon alone, use a Button with words.`);
const tiles = [['Adrián Soler', 1, 'unrecorded', A], ['Bruno Vidal', 2, 'present', B], ['Dani Roca', 4, 'absent', A], ['Hugo Marín', 6, 'late', ''], ['Emma Riera', 11, 'justified', B]];
pre('PlayerTile', 'Players', 276, 'background:var(--pitch-ground);padding:var(--space-14) var(--space-12);display:grid;grid-template-columns:repeat(5,1fr);gap:var(--space-6);', ['shirt', 'face'].flatMap((view) => tiles.map(([n, num, s, p]) => `h(A.PlayerTile,${JSON.stringify({ name: n, number: num, status: s, view, compact: true, photo: p || undefined, showStatus: s === 'present' })})`)).join(','),
`A player tile is one player on the pitch: a shirt with their number, or their photo, plus their status.

| Status | Shirt | Mark |
| --- | --- | --- |
| Not recorded | Dashed outline, no fill | None |
| Present | White, or pale green outdoors | Tick |
| Absent | Black with a white outline | Cross |
| Late | Yellow | Clock |
| Justified | Grey with striped shoulders | Speech bubble |

- Lay tiles in a grid that fits as many 4.6rem columns as it can, so large text gets fewer columns. The grid scrolls, never the header or panel.
- \`compact\` is for an open panel or a squad over 16.
- Two players with the same first name: pass \`label\` as "Emma F.", then the full name if the initials match too.
- While the register is open, a tap switches Absent and Not recorded. Once complete, a tap opens a Panel of Choices.
- Pass \`hint\` with what a tap does, such as "Tap to mark absent".
- Shirts are the default. Photos are for coaches who don't know the squad yet, and are shown to staff only.`);
pre('PlayerRow', 'Players', 208, 'background:var(--attention);color:var(--on-attention);padding:var(--space-8) var(--space-16) var(--space-8) var(--space-20);', `h(A.PlayerRow,{name:'Dani Roca',detail:'Parent told at 17:45',photo:${JSON.stringify(A)}},h(A.Button,{variant:'strong',label:'Arrived: Dani Roca'},'Arrived')),h(A.PlayerRow,{name:'Hugo Marín',detail:'Arrived 17:48, parent told'},h(A.StatusLabel,{status:'late'})),h(A.PlayerRow,{name:'Iker Navarro',detail:'Message waiting for connection',photo:${JSON.stringify(B)}},h(A.Button,{variant:'strong',label:'Arrived: Iker Navarro'},'Arrived'))`,
`A player row shows a full name, what has happened, and one action or status.

- \`detail\` is one plain line. Say "Parent told at 17:45" only after the message was sent; before that, "Message waiting for connection".
- Give each row one Button or one StatusLabel, never both.
- Put the player's name in the button's \`label\`: "Arrived: Dani Roca".
- Order rows: a FindPlayer box first, then explained, absent, late, justified and corrected.
- Never show a parent's reason in a row. Write "Parent has explained" with a Review button.
- Rows grow with long names. Do not cut names off.`);
pre('StatusLabel', 'Players', 98, 'background:var(--surface);color:var(--ink);padding:var(--space-14) var(--space-16);display:flex;flex-wrap:wrap;gap:var(--space-20);', `['unrecorded','present','absent','late','justified'].map(function(s){return h(A.StatusLabel,{key:s,status:s})})`,
`A status label names an attendance status with its icon and word.

- Always show both. Colour alone never carries a status.
- It takes the text colour of its ground, so it works on \`surface\` and \`attention\`.
- Justified means the parent explained and the coach accepted. Write "Justified", not "Excused".
- Count Justified separately from missing players.`);
pre('SyncBar', 'Structure', 214, 'display:grid;gap:var(--space-8);', `h(A.SyncBar,{state:'offline'}),h(A.SyncBar,{state:'syncing'}),h(A.SyncBar,{state:'synced'}),h(A.SyncBar,{state:'failed',onRetry:no})`,
`The sync bar always tells the coach where their changes are.

- Keep it directly under the header on every screen that saves data. Never hide it when all is well.
- Every message reassures first: the work is safe on this phone.
- Only \`failed\` has a button. Pass \`onRetry\`.
- It announces changes to screen readers, so show only one per screen.`);
pre('ScreenHeader', 'Structure', 76, '', `h(A.ScreenHeader,{title:'Under-12 Blue',detail:'Training 17:30',onBack:no,backLabel:'Back to sessions'},h(A.IconButton,{icon:'sun',label:'Outdoor mode',pressed:false}),h(A.Button,null,'Faces'))`,
`The screen header names the team and session, with Back on the left and up to two controls on the right.

- It stays white in both themes, so the coach always knows where it is.
- Long names wrap. Do not cut them off.
- Outdoor mode belongs here on every screen used on the pitch.`);
pre('Choice', 'Actions', 212, 'background:var(--surface);padding:var(--space-8) var(--space-16);display:grid;gap:var(--space-8);', `h(A.Choice,{status:'present',detail:'Sends the parent a correction'}),h(A.Choice,{status:'late',detail:'Tells the parent they arrived at 17:48'}),h(A.Choice,{status:'absent',selected:true})`,
`A choice changes a completed record and says what the parent will be told.

- Always offer Present, Late and Absent, in that order, inside a \`surface\` Panel. When the parent has explained, put Justified first.
- \`detail\` states the consequence before the tap: "Sends the parent a correction" or "No message to the parent".
- The current status is \`selected\` and reads "Recorded now". Choosing it only closes the panel.`);
pre('Panel', 'Structure', 320, 'overflow:hidden;display:grid;gap:var(--space-16);', `h(A.Panel,{title:'1 player missing',summary:'15 present, 0 late, 1 absent',action:h(A.Button,{variant:'plain',size:'action',icon:'undo',detail:'15 present',label:'Undo: 15 present'},'Undo')},h(A.PlayerRow,{name:'Dani Roca',detail:'Parent message at 17:45',photo:${JSON.stringify(A)}},h(A.Button,{variant:'strong',label:'Arrived: Dani Roca'},'Arrived'))),h(A.Panel,{tone:'surface',title:'Dani Roca, number 4',action:h(A.Button,null,'Cancel')},h(A.Choice,{status:'absent',selected:true}))`,
`A panel rises from the bottom, within thumb reach, while the pitch stays visible above it.

- \`attention\` is for players still missing. \`surface\` is for correcting one player.
- Show one panel at a time.
- Start the title with the number: "2 players missing". When nobody is, say "Everyone is here".
- Lists scroll inside the panel at 14rem. Let the next row show a little, so the coach knows there is more.
- Move focus to the title through \`titleRef\` when it opens. Escape closes a correction, and focus returns to the player.`);

pre('UrgentAlert', 'Urgent', 250, '', `h(A.UrgentAlert,{name:'Dani Roca',firstName:'Dani',detail:'Sent 17:46. The academy has this alert too, and the parent can see that you opened it.',onHere:no,onNotHere:no})`,
`An urgent alert asks the coach one question: is this child here?

- Use it only when a parent says a child should be at training. Nothing else is urgent enough.
- Keep it at the bottom of every coach screen until it is answered. There is no close button.
- When it arrives, announce it, move focus to the title through \`titleRef\`, vibrate, and play a sound where the phone allows it.
- "Here" corrects the register and tells the parent at once, without the 30-second wait. "Not here" opens a FindPlayer box.
- Offer Undo after both answers. Undo brings the alert back.`);
pre('FindPlayer', 'Urgent', 220, 'background:var(--attention);color:var(--on-attention);padding:var(--space-8) var(--space-16) var(--space-8) var(--space-20);', `h(A.FindPlayer,{name:'Dani Roca',firstName:'Dani',onCall:no,onHere:no}),h(A.PlayerRow,{name:'Iker Navarro',detail:'Parent told at 17:45'},h(A.Button,{variant:'strong',label:'Arrived: Iker Navarro'},'Arrived'))`,
`A Find box keeps a missing child at the top of the coach's list until they are found.

- Show it after "Not here", above every other row in the \`attention\` Panel.
- It disappears only when the coach says the child is here, or the parent cancels the alert.
- Pass \`calling\` while the phone is calling, then clear it.`);
pre('ParentMessage', 'Parents', 642, '', `h(A.ParentMessage,{status:'absent',number:4,title:'Dani is marked absent',text:'The coach took the register and Dani was not there.',facts:[['Training','17:30 to 19:00'],['Marked absent','17:36'],['Sent to you','17:45']],academy:'Vallverd Academy',question:'Did you expect this?'},h(A.Button,{size:'action'},'Explain absence'),h(A.Button,{variant:'strong',size:'action'},'Dani should be there'))`,
`A parent message says what happened, when, and whether the parent needs to do anything.

| Message | \`status\` | Actions |
| --- | --- | --- |
| Absent | \`absent\` | Explain absence, Dani should be there |
| Arrived late | \`late\` | None |
| Correction | \`present\` | None |
| Absent, sent late | \`absent\` | Explain absence, Call the academy |

- The title is a full sentence with the child's first name. The text adds one or two more at most.
- "Automated notice" and the signature are built in and cannot be turned off. Never sign as the coach.
- List facts in time order. An arrival or correction includes the earlier message.
- Say so when nothing is needed: "You don't need to do anything."
- After the parent explains, remove \`question\`.
- On the lock screen, show only first name, team and time.`);

const white = 'background:var(--surface);color:var(--ink);padding:var(--space-16) var(--space-20);';
const D1 = `{white:[[60,16],[89,45],[60,74],[31,45]],black:[[52,41],[68,51]],cones:[[34,19],[86,19],[86,71],[34,71]],ball:[60,25],arrows:'M37 41L54 22'}`, D2 = `{white:[[60,16],[89,45],[60,74],[31,45]],black:[[48,36],[72,56]],jokers:[[60,45]],cones:[[34,19],[86,19],[86,71],[34,71]],ball:[60,28],arrows:'M60 24V37M67 45H81'}`;
pre('FilterChips', 'Library', 208, white + 'display:grid;gap:var(--space-10);', `h(A.FilterChips,{label:'Fits tonight',items:['U12','14 players'],selected:['U12','14 players']}),h(A.FilterChips,{label:'Category',scroll:true,items:['Technique','Team play','Physical','Goalkeepers','Mindset']}),h(A.FilterChips,{label:'Conditions',items:['Indoors','Wet weather','Tight space'],selected:['Indoors']})`,
`Filter chips narrow a list, or choose from a short fixed set such as tags.

- Dark means on. Tapping again turns it off.
- Start with the filters that match tonight's squad already on, and always show them.
- Use \`scroll\` for one row that is longer than the screen, on a list. The last visible chip should be cut off, so it is clear there is more. In a form, let chips wrap so every choice can be seen.
- Show the number of results under the chips, and announce it.
- When a filter leaves nothing, say which filter is the cause and how many results there are without it.
- For a decision that sends a message to a parent, use Choice.`);
pre('TextField', 'Forms', 372, white + 'display:grid;gap:var(--space-20);', `h(A.TextField,{label:'Title',value:'Basic 4v2 rondo',onChange:no,error:'This title is already in the library. Change yours to show what is different.'}),h(A.TextField,{label:'Set up',multiline:true,value:'Mark a square of 10 by 10 metres. Four players stand on the sides and two defenders start inside.',onChange:no,hint:'97 of 100 letters'})`,
`A text field takes a short title, or longer text with \`multiline\`.

- The label stays visible above the field. Never use the placeholder as the label.
- Show an error only after the coach tries to finish, except for a title that is already taken.
- An error says what to do: "Add a title". It has an icon and words, never red.
- Move focus to the first missing field through \`inputRef\`.
- Save the draft as the coach types. Never block leaving a form.`);
pre('SelectField', 'Forms', 116, white + 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-10);', `h(A.SelectField,{label:'Youngest',value:'10',onChange:no,options:[{value:'10',text:'U10'},{value:'12',text:'U12'}]}),h(A.SelectField,{label:'Oldest',value:'14',onChange:no,options:[{value:'14',text:'U14'},{value:'16',text:'U16'}]})`,
`A select field picks one value from a known list, such as an age.

- It opens the phone's own picker, so it works with one thumb.
- Use it for six or more options in a fixed order. For fewer, or for categories, use FilterChips.
- In a pair such as youngest and oldest, move the other value along instead of showing an error.`);
pre('Stepper', 'Forms', 176, white, `h(A.Stepper,{label:'Time',value:'15 min',onLess:no,onMore:no}),h(A.Stepper,{label:'Fewest players',value:'Not set',error:'Set this',onLess:no,onMore:no})`,
`A stepper changes a small number without opening the keyboard.

- Use it when most values are a few taps from the start. Time moves in steps of 5 minutes, players in steps of 1.
- Before the first tap, show "Not set". The first tap jumps to a common value, such as 10 minutes.
- Always show the unit.
- Stop at the limits, and never let the fewest pass the most.`);
pre('FoldedSection', 'Forms', 232, white, `h(A.FoldedSection,{name:'Title',summary:'4v2 basic rondo',onOpen:no}),h(A.FoldedSection,{name:'Category',summary:'Team play, Rondos',onOpen:no}),h(A.FoldedSection,{name:'Ages',summary:'U10 to U14',onOpen:no})`,
`A folded section is a finished part of a long form, reduced to one line.

- Fold only when the form opens. A section never closes while the coach is working in it.
- The summary shows the real answer, not "Complete".
- "Change" opens the section and moves focus to its first field.
- Above the form, list what is missing: "2 things left", with a button for each.`);
pre('ExerciseDrawing', 'Library', 312, '', `h(A.ExerciseDrawing,{drawing:${D2},description:'Four players stand around a square with two defenders and a joker inside. A pass goes into the joker and out the other side.'})`,
`An exercise drawing shows where players start and the first pass or run.

- White is the team with the ball, black the defenders. A joker has a dashed outline. Cones are triangles, so nothing depends on colour alone.
- The large drawing always has its key and a \`description\`, which is read aloud in its place.
- Rename the key when the usual words are wrong: \`names={{ white: 'Server', black: 'Goalkeeper' }}\`.
- The \`small\` drawing sits beside a title. It has no key and is not read aloud.
- Draw the start only, with three arrows at most.
- It stays green in the Outdoor theme. The tactical board, which players see from a metre away, needs its own outdoor drawing and is not designed yet.`);
pre('ExerciseRow', 'Library', 330, white, `h(A.ExerciseRow,{title:'Basic 4v2 rondo',category:'Team play',type:'Rondos',minutes:12,fit:'2 groups of 7',link:'3 variants',drawing:${D1}}),h(A.ExerciseRow,{title:'4v2 rondo with a joker',category:'Team play',type:'Rondos',minutes:12,fit:'2 groups of 7',link:'Variant of Basic 4v2 rondo',drawing:${D2}}),h(A.ExerciseRow,{title:'Silent possession',category:'Mindset',type:'Teamwork',minutes:12,fit:'All 14 together'})`,
`An exercise row is one exercise in a list. The whole row opens it.

- \`fit\` answers the coach's real question: does this work with who is here tonight? Write "2 groups of 7", not "6 to 8 players".
- With no drawing, the category fills the space. Never show an empty pitch.
- In a list, show an original once with its number of variants. Show variants on the original's own screen, or when a search finds them.`);

put('README.md', `The coach is standing on a pitch, phone in one hand, sun on the screen, with sixteen children waiting. Design for that moment first.

## Principles

1. **Tap the exceptions.** The usual case is one button. Only what is unusual needs a tap.
2. **Show, then say.** Every status has a shape, an icon and a word. Colour only helps.
3. **Never claim what has not happened.** Work is "saved on this phone" until it is sent. A parent is "told" only once the message has gone.
4. **Every mistake is reversible.** Undo is always there and names what it will undo.

## Writing

Use short, plain sentences in sentence case. Speak to the coach directly. No exclamation marks and no emoji.

| Write | Not |
| --- | --- |
| Tap anyone who isn't here | Select absent players |
| Mark the other 14 present | Confirm |
| Offline. Changes are saved on this phone | Error: no connection |
| Message waiting for connection | Pending |

- Put real numbers in buttons and titles.
- Say "parent" to coaches, not "legal guardian".
- Use 24-hour times: 17:45.

## Talking to parents

- Say what happened first, then what to do. If nothing is needed, say that.
- Use the child's first name, never "your child" or "the player".
- Say only what is known. "The coach has opened your alert" does not mean the coach is looking.
- Apologise plainly for our mistakes: "Dani was marked absent by mistake. We're sorry for the worry."
- Never ask for medical details.

## Forms

- Ask for as little as possible first. A title and a category are enough to save an idea.
- Save as the coach types, and say where: "Draft saved on this phone". Leaving never loses work.
- Mark what is missing with an icon and words, and list it at the top with buttons that jump there.
- Fold finished sections when a form opens again.
- Remind coaches to photograph notes or cones, not children.

## Colour

- Green is the ground. Put players on \`pitch-ground\`, with \`pitch-ink\` for text.
- White \`surface\` with \`ink\` is for the header and for corrections.
- Yellow \`attention\` means someone is still waiting for the coach. Do not decorate with it.
- Black \`absent-fill\` is only for absence. Black is also used for buttons on yellow or white, and for \`urgent\`.
- \`urgent\` is only for a child who may be missing. Never use it for a failed sync or a deadline.
- There is no red. An absent child is not an error, and neither is an empty field.
- The \`drawing-\` colours are only for exercise drawings, where black means defenders.
- \`pitch-line\` and \`pitch-stripe\` are decoration and must never carry meaning.

### Outdoor theme

Set \`data-theme="outdoor"\` on the screen. The pitch turns white with black text and thicker shirt outlines. The header, yellow panel and layout stay the same, so nothing moves. The coach turns it on, and the app remembers it.

## Type

Everything is Saira Semi Condensed, a narrow face that fits full names at large sizes. Load weights 400, 600, 700 and 800 from Google Fonts for design work. **The app must carry its own copy**, because it has to work offline.

- Use the \`type-\` styles. Sizes are in \`rem\`, so they follow the phone's text size.
- Never go below \`type-note\` (0.875rem).
- Use tabular numbers for counts and times.

## Layout and shape

- Text starts 20px from the left (\`space-20\`). The main action sits at the bottom, in thumb reach.
- Anything tappable is at least \`target-min\` (48px) high. Main actions are \`target-action\` (60px).
- Heights are minimums. Rows and buttons grow with their text, and nothing is cut off.
- Buttons use \`radius-control\`. Panels and bars are square and run edge to edge.
- No shadows and no gradients. Borders and solid colour separate things in sunlight.

## Icons

Simple outlines with round ends. In code, use the Lucide equivalents: \`Check\`, \`X\`, \`Clock\`, \`Undo2\`, \`ChevronLeft\`, \`Sun\`, \`MessageSquare\`, \`Bell\`, \`Phone\`, \`Plus\`, \`Minus\`, \`Search\`, \`Camera\`, \`Mic\`, \`CloudOff\`, \`RefreshCw\` and \`TriangleAlert\`. The shirt and the exercise drawings are the only custom ones.

## Motion

Motion does two jobs: it confirms a tap, and it shows what changed. It stays inside the phone screens, and uses the four \`motion-\` values in \`front/src/styles/tokens.css\`. The case study page has a copy of them.

- **A tap** shrinks the control at once, then eases back in \`motion-change\` (240ms).
- **Changed text** fades in over \`motion-change\`. It is readable at once and never waits for another animation.
- **Panels and alerts** are revealed from the bottom in \`motion-enter\` (320ms). A parent's notification drops in from the top.
- **Shirts** change colour. "Mark the other 14 present" crosses the pitch as one short wave.
- **Toasts** drop in at the top of the phone for four seconds. They repeat what the screen already says, never take a tap, and are hidden from screen readers, which get the same words from the status region.
- An urgent alert stays in view until it is answered. A toast never replaces it.
- With reduced motion on, things fade and nothing moves.

CSS is enough for all of this. GSAP is kept for the tactical board.

## Access

- Focus is a \`focus\` ring with a white ring inside it.
- When a pressed button disappears, move focus to the new title. Announce each change once.
- Check every screen at 200% text and at 320px wide.

## Children's privacy

- Show photos to staff only. Use initials when there is no photo.
- Never use real children in designs, tests or examples.
- Never put a child's name or details in a link.

## Not decided yet

There is no product name or logo, so set the name in plain type. There is no Outdoor version of the exercise library yet. It is not decided whether two guardians both get messages. The interface language is not chosen; allow longer words than English.
`);

put('components/Cover/preview.html', `<!-- @dsCard height=288 -->
<!doctype html><html lang="en"><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@400;600;700;800&display=swap">
<style>body{margin:0}.cover{position:relative;width:960px;height:288px;overflow:hidden;background:var(--surface);color:var(--ink);font-family:var(--font-sans)}
.cover svg{position:absolute;inset:0}.name{position:absolute;left:20px;bottom:20px;width:440px}.name b{display:block;font-size:96px;line-height:.95;font-weight:800;letter-spacing:-.02em}.name span{display:block;margin-top:16px;font-size:14px;line-height:1.35;font-weight:600}
.g{fill:var(--pitch-green)}.y{fill:var(--attention)}.k{fill:var(--absent-fill)}.d{fill:var(--ink)}.w{fill:none;stroke:var(--surface);stroke-width:var(--border-sheet)}</style></head><body>
<!-- blocks: pitch-green 300x288, attention 180x168, absent-fill 90x120, ink 90x120
     arrangement: one pitch slab, with a yellow panel and two dark tiles flush beside it
     pattern: literal motif. "Design for the pitch": its markings, a centre circle and penalty box, run across the blocks
     scales: edges in multiples of space-12 and space-20; square corners, as panels are; line = border-sheet -->
<div class="cover"><svg aria-hidden="true" width="960" height="288" viewBox="0 0 960 288"><path class="g" d="M480 0h300v288H480z"/><path class="y" d="M780 0h180v168H780z"/><path class="k" d="M780 168h90v120h-90z"/><path class="d" d="M870 168h90v120h-90z"/><path class="w" d="M480 60h84v168h-84M780 0v288"/><circle class="w" cx="780" cy="144" r="84"/><path class="w" d="M564 108a48 48 0 0 1 0 72"/></svg>
<div class="name"><b>Football academy</b><span>Built for the pitch, not the office.</span></div></div></body></html>
`);
put('design-system.json', JSON.stringify({ v: 3, layout: 'files', createdOnFiles: { v: 1, at: '2026-12-29T21:40:00Z' }, title: 'Football academy design system', namespace: 'Academy', libraries: [{ name: 'react', version: '18' }, { name: 'react-dom', version: '18' }], sections: {}, groups: [], assetGroups: {}, blobs: {}, docs: { readme: 'project/README.md', sections: [] }, lastChange: { by: 'Claude', at: new Date().toISOString(), via: 'Claude Code', note: 'Added the exercise library parts: filters, form fields, drawings, rows and folded sections' } }, null, 1));
