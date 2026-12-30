/* @ds-bundle: {"format":4,"namespace":"Academy","components":[{"name":"Button"},{"name":"IconButton"},{"name":"PlayerTile"},{"name":"PlayerRow"},{"name":"StatusLabel"},{"name":"SyncBar"},{"name":"ScreenHeader"},{"name":"Choice"},{"name":"Panel"},{"name":"UrgentAlert"},{"name":"FindPlayer"},{"name":"ParentMessage"},{"name":"FilterChips"},{"name":"TextField"},{"name":"SelectField"},{"name":"Stepper"},{"name":"FoldedSection"},{"name":"ExerciseDrawing"},{"name":"ExerciseRow"}]} */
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
  window.Academy = { Button: Button, IconButton: IconButton, PlayerTile: PlayerTile, PlayerRow: PlayerRow, StatusLabel: StatusLabel, SyncBar: SyncBar, ScreenHeader: ScreenHeader, Choice: Choice, Panel: Panel, UrgentAlert: UrgentAlert, FindPlayer: FindPlayer, ParentMessage: ParentMessage, FilterChips: FilterChips, TextField: TextField, SelectField: SelectField, Stepper: Stepper, FoldedSection: FoldedSection, ExerciseDrawing: ExerciseDrawing, ExerciseRow: ExerciseRow };
})();
