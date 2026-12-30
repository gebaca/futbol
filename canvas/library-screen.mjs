// Builds the exercise library screens. Styles come from the design system files.
import { readFileSync, writeFileSync } from 'node:fs';
const out = new URL('./project/', import.meta.url), ds = new URL('../design-system/project/', import.meta.url);
const T = JSON.parse(readFileSync(new URL('tokens.json', ds), 'utf8'));
const val = (x) => x.replace(/^\{(.+)\}$/, 'var(--$1)');
const css = `:root{${T.color.tokens.map((c) => `--${c.name}:${val(c.value.pitch)}`).join(';')};--font-sans:${T.type.families.sans};${['spacing', 'radius', 'size', 'stroke'].flatMap((k) => T[k].tokens).map((x) => `--${x.name}:${x.value}`).join(';')}}
${T.type.groups.flatMap((g) => g.styles).map((s) => `.${s.name}{font-family:var(--font-sans);font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight}}`).join('\n')}
${readFileSync(new URL('components/bundle.css', ds), 'utf8')}
body{margin:0}h1,h2,h3,p{margin:0}h1:focus,h2:focus,p:focus{outline:none}
.chip{padding-inline:var(--space-14)}.chip[aria-pressed=true]{background:var(--ink);color:var(--surface)}
.chips{display:flex;flex-wrap:wrap;gap:var(--space-8)}
.field{margin-top:22px}.field h2,.field label.type-prompt{display:block;margin-bottom:var(--space-8)}
.input{display:block;width:100%;min-height:var(--target-min);box-sizing:border-box;padding:var(--space-10) var(--space-14);border:var(--border-control) solid var(--ink);border-radius:var(--radius-control);background:var(--surface);color:var(--ink)}
.input:focus-visible,.row:focus-visible{outline:3px solid var(--focus);outline-offset:2px}
.row{display:flex;align-items:center;gap:var(--space-14);width:100%;padding:var(--space-12) 0;border:0;border-top:1px solid var(--surface-selected);background:transparent;color:var(--ink);text-align:left;cursor:pointer}
.row span span{display:block}.pic{flex:none;display:block;background:var(--pitch-green)}.blank,.row span .blank,.row .blank{flex:none;display:flex;align-items:center;justify-content:center;box-sizing:border-box;padding:var(--space-4);background:var(--pitch-green);color:#ffffff;text-align:center;overflow-wrap:anywhere}
.scroll{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--space-20));padding:var(--space-4) var(--space-20)}.scroll .chip{flex:none}
.legend{display:flex;flex-wrap:wrap;gap:var(--space-6) var(--space-16);padding:var(--space-10) var(--space-20);background:var(--bar);color:var(--on-bar)}.legend span{display:flex;align-items:center;gap:var(--space-6)}
.fold{display:flex;align-items:center;gap:var(--space-10);margin:var(--space-10) 0 0;padding-top:var(--space-10);border-top:1px solid var(--surface-selected)}
.foot{position:sticky;bottom:0;flex:none;display:flex;gap:var(--space-10);padding:var(--space-12) var(--space-16) var(--space-20);background:var(--bar)}.foot .ac-button{flex:1}
.pad{flex:1 0 auto;padding:var(--space-16) var(--space-20) 28px}
.need{display:flex;align-items:center;gap:var(--space-6);margin-top:var(--space-8)}`;

const logic = (d) => `class Component extends DCLogic {
  state = { screen: null, q: ${JSON.stringify(d.q ?? '')}, age: true, squad: true, cat: null, sub: null, open: 1, added: [], form: ${JSON.stringify(d.form ?? null)}, drafts: ${JSON.stringify(d.own ? [d.form] : [])}, tried: false, done: false, proposing: false, proposed: '', say: '', edits: {}, ret: null, secs: null, gone: null, playing: false };
  cats = { Technique: ['Control', 'Dribbling', 'Passing', 'Finishing'], 'Team play': ['Rondos', 'Possession', 'Pressing', 'Transitions', 'Set pieces'], Physical: ['Speed', 'Agility', 'Strength', 'Endurance'], Goalkeepers: ['Shot stopping', 'Crosses', 'Footwork', 'Distribution'], Mindset: ['Concentration', 'Decisions', 'Teamwork'] };
  tagGroups = [['Conditions', ['Indoors', 'Wet weather', 'Tight space']], ['Style', ['Small-sided', 'Game-based', 'Competitive', 'No ball']], ['Effort', ['Low intensity', 'Medium intensity', 'High intensity']], ['Use', ['Warm-up', 'Cool-down', 'Integration']]];
  library() {
    const e = (id, title, cat, sub, from, to, min, pmin, pmax, tags, uses, pic, setup, how, parent) => ({ id, title, cat, sub, from, to, min, pmin, pmax, tags, uses, pic, setup, how, parent });
    const rondo = 'Mark a square of 10 by 10 metres. Four players stand on the sides and two defenders start inside.';
    return [
      e(1, 'Basic 4v2 rondo', 'Team play', 'Rondos', 8, 14, 12, 6, 8, ['Small-sided', 'Medium intensity', 'Warm-up'], 23, 'rondo', rondo, 'The outside players keep the ball with two touches at most. A defender who wins it swaps with the player who lost it.'),
      e(2, '4v2 rondo with a joker', 'Team play', 'Rondos', 10, 16, 12, 7, 9, ['Small-sided', 'Medium intensity'], 11, 'joker', rondo + ' A joker stands in the middle.', 'The joker always plays with the team in possession. Look for the pass through the middle before going round.', 1),
      e(3, '4v2 rondo in motion', 'Team play', 'Rondos', 12, 18, 15, 6, 8, ['Small-sided', 'High intensity'], 6, 'motion', 'Mark two squares of 10 by 10 metres side by side. Start in the first one.', 'After six passes, play into the second square. Everyone moves across together and the rondo carries on.', 1),
      e(4, '4v2 rondo with pressing trigger', 'Team play', 'Rondos', 12, 18, 15, 6, 8, ['High intensity', 'Competitive'], 8, 'rondo', rondo, 'Defenders wait until a player receives facing away. That is the signal to press together for five seconds.', 1),
      e(5, 'Third-man passing square', 'Technique', 'Passing', 10, 16, 15, 8, 12, ['Medium intensity'], 14, 'square', 'Place four cones 12 metres apart with two or three players at each one.', 'Pass, set the ball back, then play to the third player. Follow your pass to the next cone.'),
      e(6, 'First touch gates', 'Technique', 'Control', 6, 12, 10, 4, 16, ['Low intensity', 'Warm-up'], 19, 'gates', 'Set out six small gates with cones across half a pitch. Players work in pairs.', 'Pass through a gate to your partner. The first touch must take the ball towards the next gate.'),
      e(7, '1v1 to mini goals', 'Technique', 'Dribbling', 8, 14, 15, 2, 4, ['Small-sided', 'Competitive'], 17, 'duel', 'Set two mini goals 15 metres apart, with one attacker and one defender.', 'The defender passes to start. The attacker can score in either goal, so a change of direction wins.'),
      e(8, 'Press on the bad touch', 'Team play', 'Pressing', 12, 18, 20, 10, 14, ['Game-based', 'High intensity'], 9, 'press', 'Play 7v7 on half a pitch with two goals. Agree what counts as a bad touch.', 'When the bad touch comes, the nearest player presses and the rest close the passes. Win it within five seconds.'),
      e(9, 'Three-zone counter attack', 'Team play', 'Transitions', 14, 19, 25, 12, 16, ['Game-based', 'High intensity'], 5, 'zones', 'Split the pitch into three zones. Six defend, six attack and the middle zone stays empty.', 'After winning the ball, reach the last zone in under eight seconds. Two runners must cross the middle zone.'),
      e(10, 'Reaction sprints', 'Physical', 'Speed', 10, 19, 8, 2, 20, ['No ball', 'High intensity'], 12, 'sprint', 'Mark a start line and a finish line 15 metres away. Work in pairs.', 'Start lying, kneeling or facing back. Sprint on the whistle and walk back to recover.'),
      e(11, 'Low shots, quick recovery', 'Goalkeepers', 'Shot stopping', 10, 16, 15, 1, 3, ['High intensity'], 7, 'keeper', 'One goal, one server at 12 metres and six balls.', 'Save a low shot to one side, get up and set for the next one. Three shots, then rest.'),
      e(12, 'Silent possession', 'Mindset', 'Teamwork', 12, 19, 12, 10, 16, ['Game-based', 'Integration'], 4, 'none', 'Two teams of equal size in a 30 by 20 metre area.', 'Nobody may speak. Players use eye contact, open bodies and early movement to help each other.'),
      ...this.state.added].map((e) => this.state.edits[e.id] ?? ({ author: [1, 5, 8].includes(e.id) ? 'you' : ['Marta Vidal', 'Joan Serra'][e.id % 2], adapt: { 1: 'For U8, make the square 12 metres wide, use one defender and allow as many touches as they need.', 6: 'For U6 and U8, make the gates 3 metres wide and let players stop the ball before passing.', 7: 'For U8, bring the goals to 10 metres apart and let the defender start two steps further back.' }[e.id], ...e }));
  }
  pics() {
    const o = (l, r = 5) => l.map(([x, y]) => 'M' + (x - r) + ' ' + y + 'a' + r + ' ' + r + ' 0 1 0 ' + 2 * r + ' 0a' + r + ' ' + r + ' 0 1 0 ' + -2 * r + ' 0').join('');
    const k = (l) => l.map(([x, y]) => 'M' + (x - 3) + ' ' + (y + 3) + 'h6l-3-6z').join('');
    const q = [[34, 19], [86, 19], [86, 71], [34, 71]], sides = [[60, 16], [89, 45], [60, 74], [31, 45]];
    const p = (a, b, j, c, line, ball) => ({ a: o(a), b: o(b), j: o(j), c: k(c), line, ball: o([ball], 2.2) });
    return { rondo: p(sides, [[52, 41], [68, 51]], [], q, 'M37 41L54 22', [60, 25]), joker: p(sides, [[48, 36], [72, 56]], [[60, 45]], q, 'M60 24V37M67 45H81', [60, 28]),
      motion: p([[35, 21], [55, 45], [35, 69], [15, 45]], [[31, 41], [40, 51]], [], [[14, 20], [58, 20], [102, 20], [14, 70], [58, 70], [102, 70]], 'M64 45H92M86 40l6 5-6 5', [62, 40]), square: p([[30, 20], [90, 20], [90, 70], [30, 70]], [], [], [[22, 14], [98, 14], [98, 78], [22, 78]], 'M38 20H80M75 16l5 4-5 4M90 28V60M86 55l4 5 4-5M82 70H40M45 66l-5 4 5 4', [36, 26]),
      gates: p([[20, 45], [100, 45]], [], [], [[45, 20], [45, 34], [75, 20], [75, 34], [45, 58], [45, 72], [75, 58], [75, 72]], 'M27 42L68 27M62 25l6 2-3 5', [28, 38]), duel: p([[60, 62]], [[60, 28]], [], [], 'M12 32v26M108 32v26M66 58L98 46M92 44l6 2-3 5', [68, 66]),
      press: p([[30, 25], [40, 48], [30, 68]], [[68, 30], [64, 50], [74, 66], [92, 46]], [], [], 'M58 50H48M52 46l-4 4 4 4M62 32L38 28', [46, 42]), zones: p([[24, 30], [20, 58], [32, 45]], [[90, 32], [94, 60]], [], [], 'M43 8V82M77 8V82M38 42L70 24M64 23l6 1-3 5M38 50L70 66', [38, 38]),
      sprint: p([[22, 26], [22, 46], [22, 66]], [], [], [[100, 16], [100, 76]], 'M32 26H88M83 22l5 4-5 4M32 46H88M83 42l5 4-5 4M32 66H88M83 62l5 4-5 4', [-9, -9]), keeper: p([[60, 66]], [[60, 22]], [], [], 'M38 14H82M66 60L78 24M73 27l5-3 2 6', [66, 60]), none: p([], [], [], [], '', [-9, -9]) };
  }
  ageName(a) { return a === 19 ? 'senior' : 'U' + a; }
  ages(e) { return e.from === e.to ? this.ageName(e.from) : this.ageName(e.from) + ' to ' + this.ageName(e.to); }
  groups(e) { if (e.cat === 'Goalkeepers') return 1; for (let g = 1; g <= 14; g++) if (Math.ceil(14 / g) <= e.pmax && Math.floor(14 / g) >= e.pmin) return g; return 0; }
  fit(e) { const g = this.groups(e); return e.cat === 'Goalkeepers' ? 'Goalkeepers only' : g === 0 ? e.pmin + ' to ' + e.pmax + ' players' : g === 1 ? 'All 14 together' : 14 % g ? g + ' groups of ' + Math.floor(14 / g) + ' or ' + Math.ceil(14 / g) : g + ' groups of ' + 14 / g; }
  tri(s) { const t = new Set(); s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).forEach((w) => { const x = '  ' + w + ' '; for (let i = 0; i < x.length - 2; i++) t.add(x.slice(i, i + 3)); }); return t; }
  alike(a, b) { const x = this.tri(a), y = this.tri(b), n = [...x].filter((g) => y.has(g)).length; return n / (x.size + y.size - n || 1); }
  words(t) { return t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
  near(a, b) { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)); }
  hit(e, w) {
    const main = this.words([e.title, e.cat, e.sub, ...e.tags].join(' '));
    return main.some((h) => h.includes(w)) || this.words(e.setup + ' ' + e.how).some((h) => h.startsWith(w)) || (w.length > 3 && main.some((h) => this.near(w, h) || this.near(w, h.slice(0, w.length))));
  }
  similar(title, min) { return this.library().map((e) => ({ e, s: this.alike(title, e.title) })).filter((x) => x.s >= min).sort((p, q) => q.s - p.s).map((x) => x.e); }
  related(title) {
    const plain = ['with', 'from', 'idea', 'game', 'drill', 'exercise', 'training', 'basic', 'player', 'ball', 'into', 'that', 'this'], key = (t) => this.words(t).map((w) => w.replace(/s$/, '')).filter((w) => (w.length > 3 || /[0-9]/.test(w)) && !plain.includes(w)), mine = key(title);
    return this.library().map((e) => ({ e, s: this.alike(title, e.title) + key(e.title + ' ' + e.sub).filter((w, i, l) => l.indexOf(w) === i && mine.includes(w)).length })).filter((x) => x.s >= .3).sort((p, q) => q.s - p.s).map((x) => x.e);
  }
  sameTitle(f) { const t = this.words(f.title).join(' '); return t ? this.library().find((e) => e.id !== f.editing && this.words(e.title).join(' ') === t) : null; }
  search(o) {
    const s = { ...this.state, ...o }, q = this.words(s.q), all = this.library();
    const ok = (e) => (!s.age || (e.from <= 12 && e.to >= 12)) && (!s.squad || this.groups(e) > 0) && (!s.cat || e.cat === s.cat) && (!s.sub || e.sub === s.sub);
    const pool = all.filter(ok);
    if (q.length) { const full = pool.filter((e) => q.every((w) => this.hit(e, w))); if (full.length || q.length < 2) return full; const part = pool.filter((e) => q.some((w) => w.length > 2 && this.hit(e, w))); part.close = part.length > 0; return part; }
    return pool.filter((e) => !e.parent || !pool.some((h) => h.id === e.parent));
  }
  missing(f) {
    const text = (f.setup + f.how).trim().length;
    return [(!f.title.trim() || this.sameTitle(f)) && ['title', 'Title'], !f.sub && ['sub', 'Category'], !(f.from && f.to) && ['ages', 'Ages'], f.from && f.from <= 8 && f.adapt.trim().length < 50 && ['adapt', 'Younger players'], !f.min && ['time', 'Time'], !(f.pmin && f.pmax) && ['players', 'Players'], text < 100 && ['text', 'Description'], !f.tags.length && ['tags', 'Tags']].filter(Boolean);
  }
  blank(o) { return { key: Date.now(), title: '', cat: null, sub: null, from: 0, to: 0, min: 0, pmin: 0, pmax: 0, setup: '', how: '', adapt: '', tags: [], parent: null, photo: false, voice: false, share: false, subs: {}, editing: null, ...o }; }
  sec(k) { return { time: 'nums', players: 'nums', adapt: 'ages' }[k] ?? k; }
  secsFor(f) { return this.missing(f).map((m) => this.sec(m[0])); }
  componentDidUpdate(prev) {
    if (prev.screen !== this.props.screen) { this.setState({ screen: null, tried: false, ret: null, secs: null, gone: null }); return; }
    if (this.focus) { const el = document.querySelector('[data-f="' + this.focus + '"]'); if (this.focus === 'title-page') { const m = document.querySelector('main'); if (m) m.scrollTop = 0; } if (el) { const m = document.querySelector('main'); el.focus({ preventScroll: true }); if (m && this.focus !== 'title-page') m.scrollTop += el.getBoundingClientRect().top - m.getBoundingClientRect().top - m.clientHeight / 3; } this.focus = null; }
  }
  go(screen, o) { this.focus = 'title-page'; this.setState({ screen, tried: false, proposing: false, done: false, say: '', secs: null, ret: null, gone: null, playing: false, ...o }); }
  edit(o) { const old = this.state.form ?? this.blank(), form = { ...old, ...o }; this.setState({ form, drafts: this.keep(form), secs: this.state.secs ?? this.secsFor(old) }); }
  show(k) { this.focus = k === 'nums' ? 'time' : k; this.setState({ secs: [...(this.state.secs ?? this.secsFor(this.state.form)), this.sec(k)] }); }
  keep(f) { return [...this.state.drafts.filter((d) => d.key !== f.key), f]; }
  publish(f, before = f) {
    const st = this.state, old = f.editing && this.library().find((e) => e.id === f.editing), id = old ? old.id : 100 + st.added.length;
    const item = { ...(old || { uses: 0, pic: 'none', author: 'you' }), ...f, id, photo: f.photo && f.share, voice: false, editing: null };
    this.back = { drafts: this.keep(before), form: before, added: st.added, edits: st.edits };
    this.go('Exercise', { ...(old ? { edits: { ...st.edits, [id]: item } } : { added: [...st.added, item] }), drafts: st.drafts.filter((d) => d.key !== f.key), open: id, done: old ? 'edit' : 'new', say: old ? 'Changes saved for every coach' : 'Published to the library' });
  }
  renderVals() {
    const s = this.state, screen = s.screen ?? this.props.screen ?? '${d.screen}', lib = this.library(), pics = this.pics(), f = s.form ?? this.blank(), kids = (id) => lib.filter((e) => e.parent === id);
    const card = (e) => { const n = kids(e.id).length, up = e.parent && lib.find((x) => x.id === e.parent); return { ...e, d: pics[e.pic], hasPic: e.pic !== 'none', noPic: e.pic === 'none', line: e.sub + ', ' + e.min + ' min', fit: this.fit(e), more: n ? n + (n === 1 ? ' variant' : ' variants') : up ? 'Variant of ' + up.title : '', hasMore: !!(n || up), open: () => this.go('Exercise', { open: e.id, ret: screen === 'Exercise' ? s.ret : screen === 'Library' ? null : screen }) }; };
    const found = this.search({}), n = (k) => (k === 1 ? '1 exercise' : k + ' exercises');
    const chip = (t, on, pick, f = '') => ({ t, on, pick, f });
    const pickCat = (o) => () => { const el = document.querySelector('[data-scroll]'); if (el) el.scrollLeft = 0; this.focus = 'cat-first'; this.setState(o); };
    const x = lib.find((e) => e.id === s.open) ?? lib[0], root = x.parent ? lib.find((e) => e.id === x.parent) : null;
    const miss = this.missing(f), lacks = (k) => s.tried && miss.some((m) => m[0] === k), twin = this.similar(f.title, .8).filter((e) => e.id !== f.parent && e.id !== f.editing)[0];
    const hints = f.title.trim().length > 2 ? this.related(f.title).filter((e) => e.id !== f.editing).slice(0, 3) : [], text = (f.setup + f.how).trim().length;
    const step = (k, by, lo, hi, first) => () => this.edit({ [k]: f[k] ? Math.min(hi, Math.max(lo, f[k] + by)) : first });
    const loosen = [s.age && ['Any age', { age: false }], s.squad && ['Any number of players', { squad: false }], s.sub && ['All of ' + s.cat, { sub: null }], s.cat && ['All categories', { cat: null, sub: null }]].filter(Boolean).map(([t, o]) => ({ t, k: this.search(o).length, go: () => { this.focus = 'title-page'; this.setState({ ...o, screen: 'Library' }); } })).filter((l) => l.k > 0).map((l) => ({ ...l, note: n(l.k) }));
    const free = { age: false, squad: false, cat: null, sub: null }, place = s.sub || s.cat;
    if (!found.length && !loosen.length && this.search(free).length) loosen.push({ t: 'Remove all filters', note: n(this.search(free).length), go: () => { this.focus = 'title-page'; this.setState({ ...free, screen: 'Library' }); } });
    const secs = s.secs ?? this.secsFor(f), same = this.sameTitle(f), kept = s.drafts.some((d) => d.key === f.key), mineNow = x.author === 'you' || this.props.role === 'Admin';
    const parts = { title: f.title, sub: f.cat + ', ' + f.sub, ages: f.from ? this.ages(f) : '', nums: f.min + ' min, ' + f.pmin + ' to ' + f.pmax + ' players', text: (f.setup || f.how).slice(0, 56) + '…', tags: f.tags.join(', ') }, folds = {};
    Object.keys(parts).forEach((k) => { folds['open' + k] = secs.includes(k); folds['shut' + k] = !secs.includes(k); folds['sum' + k] = parts[k]; folds['show' + k] = () => this.show(k); });
    const noneText = this.search({ age: false, squad: false }).length ? "There are matches, but none for tonight's squad. Try a wider search:" : place && !s.q ? 'Nothing in ' + place + ' yet. Look nearby, or add the first one.' : loosen.length ? 'Nothing in ' + place + ' matches. Try a wider search:' : 'Nobody has added this yet. Save the idea now and finish it later.';
    const look = { rondo: 'Four players stand around a square of cones with two defenders inside. One plays a pass to another.', joker: 'Four players stand around a square with two defenders and a joker inside. A pass goes into the joker and out the other side.', motion: 'Two squares side by side. Four players and two defenders are in the first, and an arrow shows the move into the second.', square: 'One player at each corner of a square. Arrows show the ball going round it.', gates: 'Two players pass to each other through small gates made of cones.', duel: 'One attacker faces one defender between two mini goals. An arrow shows the attacker going for one goal.', press: 'Three players press towards four opponents. Arrows show them closing the ball and the nearest passes.', zones: 'A pitch in three zones. Arrows show two runners crossing the empty middle zone.', sprint: 'Three players on a start line. Arrows show them sprinting to a finish line.', keeper: 'A goalkeeper in goal and a server in front. An arrow shows a low shot to one side.' };
    const names = { sprint: ['Players'], square: ['Players'], gates: ['Players'], keeper: ['Server', 'Goalkeeper'], press: ['Pressing team', 'Opponents'] }[x.pic] ?? ['With the ball', 'Defenders'], art = pics[x.pic];
    const legend = [[art.a, names[0], 'a'], [art.b, names[1], 'b'], [art.j, 'Joker', 'j'], [art.c, 'Cone', 'c']].filter((l) => l[0]).map(([, t, k]) => ({ t, a: k === 'a', b: k === 'b', j: k === 'j', c: k === 'c' }));
    const row = (k, a, b) => ({ k, a, b });
    return { say: s.say, isList: screen === 'Library', isOne: screen === 'Exercise', isQuick: screen === 'Quick save', isForm: screen === 'Publish', isTwin: screen === 'Duplicate',
      q: s.q, setQ: (ev) => this.setState({ q: ev.target.value }), hasQ: !!s.q, clearQ: () => { this.focus = 'search'; this.setState({ q: '' }); },
      ageOn: s.age, squadOn: s.squad, flipAge: () => this.setState({ age: !s.age }), flipSquad: () => this.setState({ squad: !s.squad }),
      catChips: s.cat ? [chip(s.cat, true, pickCat({ cat: null, sub: null }), 'cat-first'), ...this.cats[s.cat].map((t) => chip(t, s.sub === t, () => this.setState({ sub: s.sub === t ? null : t })))] : Object.keys(this.cats).map((t, i) => chip(t, false, pickCat({ cat: t, sub: null }), i ? '' : 'cat-first')),
      results: found.map(card), some: found.length > 0, none: found.length === 0, count: found.close ? 'No exact match, ' + found.length + ' close' : found.length ? n(found.length) : 'No exercise matches', loosen, canLoosen: loosen.length > 0, noneText, ...folds,
      drafts: s.drafts.map((d) => ({ t: d.title || 'Untitled', left: d.editing ? 'Changes not shared yet' : this.missing(d).length ? this.missing(d).length + ' to finish' : 'Ready to publish', go: () => this.go('Publish', { form: d }) })), hasDrafts: s.drafts.length > 0,
      create: () => this.go('Quick save', { form: this.blank({ title: found.length && !found.close ? '' : s.q }) }), createText: found.length || !s.q ? 'New exercise' : 'Create "' + s.q + '"', home: () => { const form = screen === 'Quick save' || screen === 'Publish'; if (s.ret && screen === 'Exercise') this.go(s.ret); else this.go('Library', { say: form && kept ? 'Draft saved. Only you can see it.' : '' }); }, homeText: s.ret && screen === 'Exercise' ? 'Back to your exercise' : 'Back to exercises', returning: !!s.ret, notReturning: !s.ret,
      x: { ...card(x), ages: this.ages(x), by: x.uses ? 'Used ' + x.uses + ' times' : 'Not used yet', size: x.cat === 'Goalkeepers' ? x.pmin + ' to ' + x.pmax + ' goalkeepers' : x.pmin + ' to ' + x.pmax + ' players', adapt: x.adapt, hasAdapt: !!x.adapt, drawn: x.pic !== 'none', shared: !!x.photo, look: look[x.pic] ?? '', author: 'Added by ' + x.author }, legend, canEdit: mineNow && !s.ret && !s.done, editIt: () => this.go('Publish', { form: s.drafts.find((d) => d.editing === x.id) ?? this.blank({ ...x, adapt: x.adapt ?? '', tags: [...x.tags], editing: x.id, share: !!x.photo }) }), facts: [['Ages', this.ages(x)], ['Time', x.min + ' minutes'], ['Players', x.cat === 'Goalkeepers' ? x.pmin + ' to ' + x.pmax + ' goalkeepers' : x.pmin + ' to ' + x.pmax], ['For your 14', this.fit(x)]].map(([k, v]) => ({ k, v })), tagText: x.tags.join(', '),
      isKid: !!root, rootText: root ? 'Variant of ' + root.title : '', openRoot: () => this.go('Exercise', { open: root.id, ret: s.ret }), kids: kids(x.id).map(card), hasKids: kids(x.id).length > 0, done: !!s.done, doneTitle: s.done === 'edit' ? 'Changes saved' : 'Published', doneText: s.done === 'edit' ? 'Every coach sees the new version.' : 'Every coach in the academy can use it.',
      undo: () => { const b = this.back; this.go('Publish', { ...b, say: 'Moved back to your drafts' }); },
      vary: () => { const r = root ?? x; this.go('Publish', { form: this.blank({ title: '', cat: x.cat, sub: x.sub, from: x.from, to: x.to, min: x.min, pmin: x.pmin, pmax: x.pmax, setup: x.setup, how: x.how, adapt: x.adapt ?? '', tags: [...x.tags], parent: r.id }) }); },
      f, setTitle: (ev) => this.edit({ title: ev.target.value }), hints: hints.map(card), hasHints: hints.length > 0 && !f.parent,
      quickCats: Object.keys(this.cats).map((t) => chip(t, f.cat === t, () => { const subs = { ...f.subs, ...(f.cat ? { [f.cat]: f.sub } : {}) }; this.edit({ cat: t, subs, sub: f.cat === t ? f.sub : subs[t] ?? null }); })), subs: (f.cat ? this.cats[f.cat] : []).map((t) => chip(t, f.sub === t, () => this.edit({ sub: t }))), hasCat: !!f.cat,
      photo: () => this.edit({ photo: !f.photo }), hasNotes: f.photo || f.voice, hasPhoto: f.photo, hasVoice: f.voice, play: () => this.setState({ playing: !s.playing }), playText: s.playing ? 'Stop voice note' : 'Play voice note', flipShare: () => this.edit({ share: !f.share }), share: !!f.share, noteText: f.voice ? 'Only you can see these. The voice note is never published.' : 'Only you can see this unless you publish the photo.',
      saved: kept ? 'Draft saved on this phone' : f.editing ? 'Shared with every coach' : 'Your draft saves as you type', formTitle: f.editing ? 'Edit exercise' : 'Finish and publish', sendText: f.editing ? 'Save changes' : 'Publish', readyText: f.editing ? 'Ready to save' : 'Ready to publish', kept, dropText: f.editing ? 'Discard changes' : 'Delete draft', drop: () => this.go('Library', { drafts: s.drafts.filter((d) => d.key !== f.key), gone: s.drafts, say: 'Draft deleted' }), wasGone: !!s.gone, unGone: () => { this.focus = 'title-page'; this.setState({ drafts: s.gone, gone: null, say: 'Draft is back' }); }, later: () => this.go('Library', { say: kept ? 'Draft saved. Only you can see it.' : '' }),
      photoText: f.photo ? 'Remove photo' : 'Add a photo', voice: () => this.edit({ voice: !f.voice }), voiceText: f.voice ? 'Remove voice note' : 'Voice note',
      noTitle: s.tried && !f.title.trim(), noCat: s.tried && !f.cat,
      quick: () => { if (!f.title.trim() || !f.cat) { this.focus = f.title.trim() ? 'need-cat' : 'title'; this.setState({ tried: true }); } else this.go('Library', { drafts: this.keep(f), q: '', say: 'Draft saved. Only you can see it.' }); },
      left: miss.map(([k, t]) => ({ t, go: () => { this.show(k); this.focus = k; } })), hasLeft: miss.length > 0, ready: !miss.length, leftText: miss.length === 1 ? '1 thing left' : miss.length + ' things left',
      variantOf: f.parent ? 'Variant of ' + (lib.find((e) => e.id === f.parent) || {}).title : '', isVariant: !!f.parent,
      ageList: [[0, 'Choose'], [6, 'U6'], [8, 'U8'], [10, 'U10'], [12, 'U12'], [14, 'U14'], [16, 'U16'], [18, 'U18'], [19, 'Senior']].map(([v, t]) => ({ v: String(v), t })), from: String(f.from), to: String(f.to),
      setFrom: (ev) => { const v = Number(ev.target.value); this.edit({ from: v, to: f.to && f.to < v ? v : f.to }); }, setTo: (ev) => { const v = Number(ev.target.value); this.edit({ to: v, from: f.from > v && v ? v : f.from }); },
      young: !!f.from && f.from <= 8, setAdapt: (ev) => this.edit({ adapt: ev.target.value }), adaptCount: f.adapt.trim().length < 50 ? f.adapt.trim().length + ' of 50 letters' : 'Long enough',
      steps: [['time', 'Time', 'min', f.min ? f.min + ' min' : 'Not set', 5, 5, 90, 10], ['players', 'Fewest players', 'pmin', f.pmin || 'Not set', 1, 1, f.pmax || 30, 6], ['most', 'Most players', 'pmax', f.pmax || 'Not set', 1, f.pmin || 1, 30, 8]].map(([k, t, key, v, by, lo, hi, first]) => ({ k, t, v: String(v), lessName: t + ': less', moreName: t + ': more', less: step(key, -by, lo, hi, first), more: step(key, by, lo, hi, first), id: 'lack-' + k, lack: lacks(k) || (k === 'most' && s.tried && !f.pmax) })),
      setSetup: (ev) => this.edit({ setup: ev.target.value }), setHow: (ev) => this.edit({ how: ev.target.value }), textCount: text < 100 ? text + ' of 100 letters' : 'Long enough',
      tagGroups: this.tagGroups.map(([t, l]) => ({ t, tags: l.map((g) => chip(g, f.tags.includes(g), () => { if (f.tags.includes(g)) this.edit({ tags: f.tags.filter((y) => y !== g) }); else if (f.tags.length < 5) this.edit({ tags: [...f.tags, g] }); else this.setState({ say: 'Five tags is the most. Remove one first.' }); })) })), tagCount: f.tags.length + ' of 5 chosen' + (f.tags.length === 5 ? '. Remove one to change' : ''),
      proposing: s.proposing, notProposing: !s.proposing && !s.sentTag, propose: () => { this.focus = 'propose'; this.setState({ proposing: true }); }, proposed: s.proposed, setProposed: (ev) => this.setState({ proposed: ev.target.value }), sendTag: () => { if (s.proposed.trim()) { this.focus = 'tag-sent'; this.setState({ proposing: false, sentTag: s.proposed.trim() }); } }, sentTag: !!s.sentTag, sentText: 'Sent "' + (s.sentTag || '') + '" to the academy. You can use it once approved.',
      needTitle: lacks('title') && !same, sameTitle: !!same, sameText: same ? '"' + same.title + '" is already in the library. Change your title to show what is different.' : '', badTitle: String(lacks('title') || !!same), badAges: String(lacks('ages')), badAdapt: String(lacks('adapt')), badText: String(lacks('text')), canVary: !(f.editing && kids(f.editing).length), needSub: lacks('sub'), needAges: lacks('ages'), needAdapt: lacks('adapt'), needText: lacks('text'), needTags: lacks('tags'),
      send: () => { if (miss.length) { this.focus = 'left'; const m = document.querySelector('main'); if (m) m.scrollTop = 0; this.setState({ tried: true }); } else if (twin) this.go('Duplicate'); else this.publish(f); },
      twin: twin ? card(twin) : card(lib[0]), twinRows: twin ? [row('Ages', this.ages(f), this.ages(twin)), row('Time', f.min + ' min', twin.min + ' min'), row('Players', f.pmin + ' to ' + f.pmax, twin.pmin + ' to ' + twin.pmax), row('Type', f.sub, twin.sub)] : [], linkText: 'Linked to ' + (twin ? twin.title : ''), twinUses: twin ? 'Used ' + twin.uses + ' times' : '',
      seeTwin: () => this.go('Exercise', { open: twin.id, drafts: this.keep(f), ret: 'Duplicate', say: 'Your version is still in your drafts' }), asVariant: () => this.publish({ ...f, parent: twin.parent || twin.id }, f), anyway: () => this.publish(f), toForm: () => this.go('Publish') };
  }
}`;

const icon = (d, size = 22, w = 2.4) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none"><path d="${d}"></path></svg>`;
const I = { warn: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5', back: 'M15 5l-7 7 7 7', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', close: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5', find: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l5 5', undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', camera: 'M4 7h4l2-3h4l2 3h4v13H4ZM12 10a3.500 3.500 0 1 0 0 7a3.500 3.500 0 1 0 0-7', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3' };
const when = (k, on, html) => `<sc-if value="{{${k}}}" hint-placeholder-val="{{${on}}}">${html}</sc-if>`;
const each = (list, as, html, n = 3) => `<sc-for list="{{${list}}}" as="${as}" hint-placeholder-count="${n}">${html}</sc-for>`;
const art = (p, w, extra = 'aria-hidden="true"') => `<svg class="pic" viewBox="0 0 120 90" width="${w}" ${extra}><path d="M4 4H116V86H4ZM60 4V86" fill="none" stroke="var(--pitch-line)" stroke-width="1.500"></path><path d="{{${p}.d.line}}" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path><path d="{{${p}.d.c}}" fill="none" stroke="#ffffff" stroke-width="1.500" stroke-linejoin="round"></path><path d="{{${p}.d.a}}" fill="#ffffff"></path><path d="{{${p}.d.b}}" fill="var(--absent-fill)" stroke="#ffffff" stroke-width="1.500"></path><path d="{{${p}.d.j}}" fill="var(--pitch-green)" stroke="#ffffff" stroke-width="2" stroke-dasharray="3 2"></path><path d="{{${p}.d.ball}}" fill="#ffffff" stroke="var(--absent-fill)" stroke-width="1"></path></svg>`;
const pic = (p, w) => when(p + '.hasPic', true, art(p, w)) + when(p + '.noPic', false, `<span class="blank type-detail" style="width: ${w}px; min-height: ${w * .75}px" aria-hidden="true">{{${p}.cat}}</span>`);
const btn = (variant, on, text, o = {}) => `<button type="button" class="ac-button type-${o.size || 'control'}${o.cls || ''}" data-variant="${variant}" data-size="${o.size || 'control'}" onClick="{{${on}}}"${o.attr || ''}>${o.icon ? icon(o.icon) : ''}<span>${text}</span></button>`;
const chips = (list, label, attr = '') => `<div class="chips" role="group" aria-label="${label}"${attr}>${each(list, 'c', btn('outline', 'c.pick', '{{c.t}}', { cls: ' chip', attr: ' aria-pressed="{{c.on}}" data-f="{{c.f}}"' }), 5)}</div>`;
const rows = (list, n) => each(list, 'e', `<button type="button" class="row" onClick="{{e.open}}">${pic('e', 96)}<span class="ac-grow"><span class="type-row-title">{{e.title}}</span><span class="type-detail">{{e.line}}</span><span class="type-detail">{{e.fit}}</span>${when('e.hasMore', false, '<span class="type-detail">{{e.more}}</span>')}</span></button>`, n);
const need = (k, text) => when(k, false, `<p class="need type-control" id="${k}">${icon(I.warn)}${text}</p>`);
const sec = (k, name, html) => when('open' + k, true, html) + when('shut' + k, false, `<div class="fold">${icon(I.check, 22)}<div class="ac-grow"><div class="type-control">${name}</div><div class="type-detail" style="overflow-wrap: anywhere">{{sum${k}}}</div></div>${btn('outline', 'show' + k, 'Change', { attr: ` aria-label="Change ${name.toLowerCase()}"` })}</div>`);
const header = (on, label, title, detail, extra = '') => `<div class="ac-header" style="flex: none; border-bottom: var(--border-control) solid var(--surface-selected)"><button type="button" class="ac-icon-button" data-plain="" aria-label="${label}"${on ? ` onClick="{{${on}}}"` : ''}>${icon(I.back, 26)}</button><div class="ac-grow"><h1 data-f="title-page" tabindex="-1" class="type-screen-title">${title}</h1>${detail ? `<div class="type-body">${detail}</div>` : ''}</div>${extra}</div>`;
const input = (id, value, on, extra = '') => `<input id="${id}" class="input type-choice" style="font-weight: 600" type="text" value="{{${value}}}" onChange="{{${on}}}" autocomplete="off"${extra}>`;
const area = (id, value, on, extra = '') => `<textarea id="${id}" class="input type-body" rows="4" style="resize: vertical" value="{{${value}}}" onChange="{{${on}}}"${extra}></textarea>`;
const similar = when('hasHints', false, `<div style="margin-top: var(--space-14); padding: var(--space-12) var(--space-14) var(--space-4); background: var(--surface-selected)"><p class="type-control" style="margin-bottom: var(--space-8)">Already in the library</p>${rows('hints', 2)}</div>`);
const select = (id, label, value, on) => `<div style="flex: 1 1 8rem"><label for="${id}" class="type-detail" style="display: block; margin-bottom: var(--space-4)">${label}</label><select id="${id}" ${id === 'from' ? 'data-f="ages" ' : ''}class="input type-choice" aria-invalid="{{badAges}}" aria-describedby="needAges" value="{{${value}}}" onChange="{{${on}}}">${each('ageList', 'a', '<option value="{{a.v}}">{{a.t}}</option>', 9)}</select></div>`;

const page = (title, d) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Saira+Semi+Condensed:wght@400;600;700;800&amp;display=swap">
<style>
${css}
</style>
</helmet>
<main style="width: 390px; height: 844px; box-sizing: border-box; overflow-x: hidden; overflow-y: auto; scrollbar-width: thin; position: relative; display: flex; flex-direction: column; font-family: var(--font-sans); font-variant-numeric: tabular-nums; background: var(--surface); color: var(--ink)">
<div role="status" style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap">{{say}}</div>
${when('isList', d.screen === 'Library', `${header('', 'Back to sessions', 'Exercises', 'For Under-12 Blue, tonight')}
${when('wasGone', false, `<div style="display: flex; align-items: center; gap: var(--space-12); padding: var(--space-12) var(--space-16) var(--space-12) var(--space-20); background: var(--surface-selected)"><div class="ac-grow type-control">Draft deleted</div>${btn('outline', 'unGone', 'Undo', { icon: I.undo })}</div>`)}
<div class="pad" style="padding-top: var(--space-14)">
<div style="position: relative"><label for="search" style="position: absolute; left: 14px; top: 13px">${icon(I.find, 24)}<span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">Search exercises</span></label>${input('search', 'q', 'setQ', ' data-f="search" placeholder="Search" enterkeyhint="search"').replace('style="font-weight: 600"', 'style="font-weight: 600; padding-left: 48px; padding-right: 52px"')}${when('hasQ', false, `<button type="button" class="ac-icon-button" data-plain="" aria-label="Clear search" onClick="{{clearQ}}" style="position: absolute; right: 2px; top: 1px">${icon(I.close, 22)}</button>`)}</div>
<div class="chips" role="group" aria-label="Fits tonight" style="margin-top: var(--space-10)">${btn('outline', 'flipAge', 'U12', { cls: ' chip', attr: ' aria-pressed="{{ageOn}}"' })}${btn('outline', 'flipSquad', '14 players', { cls: ' chip', attr: ' aria-pressed="{{squadOn}}"' })}</div>
<div style="margin-top: var(--space-8); padding-top: var(--space-8); border-top: 1px solid var(--surface-selected)">${chips('catChips', 'Category', ' data-scroll=""').replace('class="chips"', 'class="chips scroll"')}</div>
${when('hasDrafts', false, `<div style="margin: var(--space-16) calc(-1 * var(--space-20)) 0; padding: var(--space-12) var(--space-16) var(--space-12) var(--space-20); background: var(--attention); color: var(--on-attention)"><h2 class="type-prompt">Your drafts</h2>${each('drafts', 'g', `<div class="ac-row"><div class="ac-grow"><div class="type-row-title">{{g.t}}</div><div class="type-detail">{{g.left}}. Only you can see it</div></div>${btn('strong', 'g.go', 'Finish')}</div>`, 1)}</div>`)}
<h2 class="type-prompt" role="status" style="margin: var(--space-16) 0 var(--space-10)">{{count}}</h2>
${when('some', !d.q, rows('results', 6))}
${when('none', !!d.q, `<div><p class="type-message-text" style="margin-bottom: var(--space-14)">{{noneText}}</p>${when('canLoosen', true, each('loosen', 'l', `<button type="button" class="ac-choice" onClick="{{l.go}}" style="margin-bottom: var(--space-8)"><span class="ac-grow"><span class="type-choice">{{l.t}}</span><span class="type-detail">{{l.note}}</span></span></button>`, 1))}</div>`)}
</div><div class="foot">${btn('primary', 'create', '{{createText}}', { size: 'action', icon: I.plus })}</div>`)}
${when('isOne', d.screen === 'Exercise', `${header('home', '{{homeText}}', '{{x.title}}', '{{x.cat}}, {{x.sub}}', when('canEdit', true, btn('outline', 'editIt', 'Edit')))}
<div style="flex: 1 0 auto">
${when('done', false, `<div style="display: flex; align-items: center; gap: var(--space-12); padding: var(--space-12) var(--space-16) var(--space-12) var(--space-20); background: var(--surface-selected)"><div class="ac-grow"><div class="type-control">{{doneTitle}}</div><div class="type-detail">{{doneText}}</div></div>${btn('plain', 'undo', 'Undo', { icon: I.undo })}</div>`)}
${when('x.drawn', true, `<div style="background: var(--pitch-green)">${art('x', '100%', 'style="max-height: 270px" role="img" aria-label="{{x.look}}"')}</div><div class="legend type-detail">${each('legend', 'l', `<span><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">${when('l.a', true, '<circle cx="9" cy="9" r="7" fill="#ffffff"></circle>')}${when('l.b', false, '<circle cx="9" cy="9" r="6.500" fill="#17110c" stroke="#ffffff" stroke-width="2"></circle>')}${when('l.j', false, '<circle cx="9" cy="9" r="6.500" fill="none" stroke="#ffffff" stroke-width="2.500" stroke-dasharray="4 2.500"></circle>')}${when('l.c', false, '<path d="M3 15h12L9 3z" fill="none" stroke="#ffffff" stroke-width="2" stroke-linejoin="round"></path>')}</svg>{{l.t}}</span>`, 3)}</div>`)}
${when('x.shared', false, `<div style="display: flex; align-items: center; justify-content: center; gap: var(--space-10); min-height: 150px; padding: var(--space-16); background: var(--surface-selected)">${icon(I.camera, 34)}<span class="type-control">Photo of the exercise</span></div>`)}
<div style="padding: var(--space-14) var(--space-20) 28px">
${when('isKid', false, `<div style="margin-bottom: var(--space-12)">${btn('outline', 'openRoot', '{{rootText}}')}</div>`)}
<dl style="margin: 0">${each('facts', 'k', '<div class="ac-fact"><dt class="type-body">{{k.k}}</dt><dd class="type-control" style="margin: 0">{{k.v}}</dd></div>', 4)}</dl>
<h2 class="type-prompt" style="margin: var(--space-16) 0 var(--space-4)">Set up</h2><p class="type-body">{{x.setup}}</p>
<h2 class="type-prompt" style="margin: var(--space-16) 0 var(--space-4)">How it works</h2><p class="type-body">{{x.how}}</p>
${when('x.hasAdapt', false, '<h2 class="type-prompt" style="margin: var(--space-16) 0 var(--space-4)">For younger players</h2><p class="type-body">{{x.adapt}}</p>')}
<p class="type-detail" style="margin-top: var(--space-16)">{{tagText}}</p><p class="type-detail" style="margin-top: var(--space-4)">{{x.author}}. {{x.by}}</p>
${when('hasKids', true, `<h2 class="type-sheet-title" style="margin: 26px 0 var(--space-10)">Variants</h2>${rows('kids', 3)}`)}
</div></div><div class="foot">${when('notReturning', true, btn('primary', 'vary', 'Make a variant', { size: 'action', icon: I.plus }))}${when('returning', false, btn('primary', 'home', 'Back to your exercise', { size: 'action' }))}</div>`)}
${when('isQuick', d.screen === 'Quick save', `${header('home', 'Back to exercises', 'New exercise', '{{saved}}')}
<div class="pad">
<label for="quick-title" class="type-prompt" style="display: block; margin-bottom: var(--space-8)">Title</label>${input('quick-title', 'f.title', 'setTitle', ' data-f="title" aria-describedby="noTitle"')}${need('noTitle', 'Add a title')}
${similar}
<div class="field"><h2 class="type-prompt" data-f="need-cat" tabindex="-1">Category</h2>${chips('quickCats', 'Category', ' aria-describedby="noCat"')}${need('noCat', 'Choose a category')}</div>
<div class="field"><h2 class="type-prompt">Add more (optional)</h2><div class="chips">${btn('outline', 'photo', '{{photoText}}', { icon: I.camera })}${btn('outline', 'voice', '{{voiceText}}', { icon: I.mic })}</div><p class="type-detail" style="margin-top: var(--space-10)">Photograph your notes or the cones, not children. Don't say players' names.</p></div>
${when('kept', false, `<div style="margin-top: 26px">${btn('outline', 'drop', '{{dropText}}')}</div>`)}
</div><div class="foot">${btn('primary', 'quick', 'Save draft', { size: 'action' })}</div>`)}
${when('isForm', d.screen === 'Publish', `${header('home', 'Back to exercises', '{{formTitle}}', '{{saved}}')}
<div class="pad" style="padding-top: 0">
<div style="margin: 0 calc(-1 * var(--space-20)); padding: var(--space-12) var(--space-20) var(--space-14); background: var(--surface-selected)">${when('hasLeft', true, `<p class="type-prompt" data-f="left" tabindex="-1" style="margin-bottom: var(--space-8)">{{leftText}}</p><div class="chips">${each('left', 'm', btn('outline', 'm.go', '{{m.t}}'), 2)}</div>`)}${when('ready', false, `<p class="type-prompt" style="display: flex; gap: var(--space-8)">${icon(I.check, 24)}{{readyText}}</p>`)}</div>
${when('isVariant', false, '<p class="type-control" style="margin-top: var(--space-16)">{{variantOf}}</p><p class="type-body">Its details are copied. Give it a title and change what is different.</p>')}
${when('hasNotes', false, `<div class="field"><h2 class="type-prompt">Your notes</h2>
${when('hasPhoto', false, `<div style="display: flex; align-items: center; justify-content: center; gap: var(--space-10); min-height: 72px; padding: var(--space-16); background: var(--surface-selected)">${icon(I.camera, 30)}<span class="type-control">Photo of your notes</span></div>`)}
<div class="chips" style="margin-top: var(--space-10)">${when('hasVoice', false, btn('outline', 'play', '{{playText}}', { icon: I.mic }))}${when('hasPhoto', false, btn('outline', 'flipShare', 'Also publish photo', { cls: ' chip', attr: ' aria-pressed="{{share}}"' }) + btn('outline', 'photo', 'Remove photo'))}${when('hasVoice', false, btn('outline', 'voice', 'Remove voice note'))}</div>
<p class="type-detail" style="margin-top: var(--space-8)">{{noteText}}</p></div>`)}
${sec('title', 'Title', `<div class="field"><label for="form-title" class="type-prompt">Title</label>${input('form-title', 'f.title', 'setTitle', ' data-f="title" aria-invalid="{{badTitle}}" aria-describedby="needTitle sameTitle"')}${need('needTitle', 'Add a title')}${need('sameTitle', '<span>{{sameText}}</span>')}${similar}</div>`)}
${sec('sub', 'Category', `<div class="field"><h2 class="type-prompt" data-f="sub" tabindex="-1" aria-describedby="needSub">Category</h2>${chips('quickCats', 'Category', ' aria-describedby="needSub"')}${when('hasCat', true, `<div style="margin-top: var(--space-10); padding-top: var(--space-10); border-top: 1px solid var(--surface-selected)">${chips('subs', 'Type', ' aria-describedby="needSub"')}</div>`)}${need('needSub', 'Choose a category and a type')}</div>`)}
${sec('ages', 'Ages', `<div class="field"><h2 class="type-prompt">Ages</h2><div style="display: flex; flex-wrap: wrap; gap: var(--space-10)">${select('from', 'Youngest', 'from', 'setFrom')}${select('to', 'Oldest', 'to', 'setTo')}</div>${need('needAges', 'Choose the youngest and oldest age')}
${when('young', false, `<div style="margin-top: var(--space-16)"><label for="adapt" class="type-prompt">How do you change it for U6 and U8?</label>${area('adapt', 'f.adapt', 'setAdapt', ' data-f="adapt" aria-invalid="{{badAdapt}}" aria-describedby="needAdapt adaptCount"')}<p id="adaptCount" class="type-detail" style="margin-top: var(--space-6)">{{adaptCount}}</p>${need('needAdapt', 'Explain the change for younger players')}</div>`)}</div>`)}
${sec('nums', 'Time and players', `<div class="field">${each('steps', 't', `<div style="display: flex; align-items: center; gap: var(--space-10); min-height: 60px; border-top: 1px solid var(--surface-selected)"><div class="ac-grow"><h2 class="type-prompt" data-f="{{t.k}}" tabindex="-1" aria-describedby="{{t.id}}" style="margin: 0">{{t.t}}</h2>${when('t.lack', false, `<p id="{{t.id}}" class="need type-detail" style="margin-top: 0">${icon(I.warn, 18)}Set this</p>`)}</div><button type="button" class="ac-icon-button" aria-label="{{t.lessName}}" onClick="{{t.less}}">${icon(I.minus, 24)}</button><span class="type-control" role="status" style="min-width: 4.2rem; text-align: center">{{t.v}}</span><button type="button" class="ac-icon-button" aria-label="{{t.moreName}}" onClick="{{t.more}}">${icon(I.plus, 24)}</button></div>`, 3)}</div>`)}
${sec('text', 'Description', `<div class="field"><label for="setup" class="type-prompt">Set up</label>${area('setup', 'f.setup', 'setSetup', ' data-f="text" aria-invalid="{{badText}}" aria-describedby="needText textCount" placeholder="Space, equipment and where players start"')}</div>
<div class="field"><label for="how" class="type-prompt">How it works</label>${area('how', 'f.how', 'setHow', ' aria-invalid="{{badText}}" aria-describedby="needText textCount" placeholder="What players do, and what to look for"')}<p id="textCount" class="type-detail" style="margin-top: var(--space-6)">{{textCount}}</p>${need('needText', 'Write a little more, so another coach can run it')}</div>`)}
${sec('tags', 'Tags', `<div class="field"><h2 class="type-prompt" data-f="tags" tabindex="-1" aria-describedby="needTags" style="margin-bottom: 0">Tags</h2><p class="type-detail" role="status">{{tagCount}}</p>${need('needTags', 'Choose at least one tag')}
${each('tagGroups', 'g', `<h3 class="type-detail" style="margin: var(--space-14) 0 var(--space-6)">{{g.t}}</h3><div class="chips" role="group" aria-label="{{g.t}}">${each('g.tags', 'c', btn('outline', 'c.pick', '{{c.t}}', { cls: ' chip', attr: ' aria-pressed="{{c.on}}"' }), 3)}</div>`, 4)}
<div style="margin-top: var(--space-16)">${when('notProposing', true, btn('outline', 'propose', 'Propose a new tag', { icon: I.plus }))}${when('proposing', false, `<label for="new-tag" class="type-control" style="display: block; margin-bottom: var(--space-6)">New tag</label>${input('new-tag', 'proposed', 'setProposed', ' data-f="propose"')}<div style="margin-top: var(--space-8)">${btn('outline', 'sendTag', 'Send to the academy')}</div>`)}${when('sentTag', false, '<p class="type-detail" data-f="tag-sent" tabindex="-1">{{sentText}}</p>')}</div></div>`)}
${when('kept', false, `<div style="margin-top: 26px">${btn('outline', 'drop', '{{dropText}}')}</div>`)}
</div><div class="foot">${btn('quiet', 'later', 'Finish later', { size: 'action' })}${btn('primary', 'send', '{{sendText}}', { size: 'action' })}</div>`)}
${when('isTwin', d.screen === 'Duplicate', `${header('toForm', 'Back to your exercise', 'Is this the same exercise?', '')}
<div class="pad"><p class="type-message-text">The library already has one with almost the same title.</p>
<table style="width: 100%; margin-top: var(--space-16); border-collapse: collapse; text-align: left; table-layout: fixed"><thead><tr><th style="width: 24%"><span style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">Detail</span></th><th scope="col" class="type-detail" style="padding: 0 8px 4px 0">Yours</th><th scope="col" class="type-detail" style="padding: 0 0 4px">In the library</th></tr></thead><tbody>
<tr><th scope="row" class="type-body" style="padding: 10px 8px 10px 0; border-top: 1px solid var(--surface-selected); vertical-align: top">Title</th><td class="type-control" style="padding: 10px 8px 10px 0; border-top: 1px solid var(--surface-selected); vertical-align: top; overflow-wrap: anywhere">{{f.title}}</td><td class="type-control" style="padding: 10px 0; border-top: 1px solid var(--surface-selected); vertical-align: top; overflow-wrap: anywhere">{{twin.title}}</td></tr>
${each('twinRows', 'w', '<tr><th scope="row" class="type-body" style="padding: 10px 8px 10px 0; border-top: 1px solid var(--surface-selected)">{{w.k}}</th><td class="type-control" style="padding: 10px 8px 10px 0; border-top: 1px solid var(--surface-selected)">{{w.a}}</td><td class="type-control" style="padding: 10px 0; border-top: 1px solid var(--surface-selected)">{{w.b}}</td></tr>', 4)}</tbody></table>
<div style="display: flex; align-items: center; gap: var(--space-14); margin-top: var(--space-16)">${pic('twin', 132)}<div class="ac-grow"><div class="type-control">In the library</div><div class="type-detail">{{twinUses}}</div><div class="type-detail">{{twin.more}}</div></div></div></div>
<div style="flex: none; display: flex; flex-direction: column; gap: var(--space-8); padding: var(--space-14) var(--space-16) var(--space-20); background: var(--surface); border-top: var(--border-sheet) solid var(--ink)">
<button type="button" class="ac-choice" onClick="{{seeTwin}}"><span class="ac-grow"><span class="type-choice">Look at the existing one</span><span class="type-detail">Yours stays in your drafts</span></span></button>
${when('canVary', true, `<button type="button" class="ac-choice" onClick="{{asVariant}}"><span class="ac-grow"><span class="type-choice">Publish as a variant</span><span class="type-detail">{{linkText}}</span></span></button>`)}
<button type="button" class="ac-choice" onClick="{{anyway}}"><span class="ac-grow"><span class="type-choice">Publish as a new exercise</span><span class="type-detail">They are different</span></span></button></div>`)}
</main>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"screen":{"editor":"enum","options":["Library","Exercise","Quick save","Publish","Duplicate"],"default":"${d.screen}"},"role":{"editor":"enum","options":["Coach","Admin"],"default":"Coach"},"$preview":{"width":390,"height":844}}'>
${logic(d)}
</script>
</body>
</html>
`;
const full = { key: 1, title: '4v2 basic rondo', cat: 'Team play', sub: 'Rondos', from: 10, to: 14, min: 15, pmin: 6, pmax: 8, setup: 'A square of 12 by 12 metres. Four players outside, two defenders in the middle.', how: 'Keep the ball with two touches. Count ten passes for a point, then change the defenders.', adapt: '', tags: ['Small-sided', 'Warm-up'], parent: null, photo: false, voice: false };
const boards = {
  LibraryList: ['Library, start here', { screen: 'Library' }],
  LibraryEmpty: ['No results', { screen: 'Library', q: 'counter' }],
  LibraryExercise: ['Exercise with its variants', { screen: 'Exercise' }],
  LibraryQuick: ['Quick save', { screen: 'Quick save', form: { ...full, title: 'Rondo', cat: null, sub: null, from: 0, to: 0, min: 0, pmin: 0, pmax: 0, setup: '', how: '', tags: [] }, own: true }],
  LibraryPublish: ['Finish and publish', { screen: 'Publish', form: { ...full, min: 0, tags: [], photo: true, voice: true }, own: true }],
  LibraryDuplicate: ['Possible duplicate', { screen: 'Duplicate', form: full, own: true }],
};
const index = JSON.parse(readFileSync(new URL('canvas.json', out), 'utf8'));
Object.entries(boards).forEach(([n, [title, d]], i) => { const f = n + '.dc.html'; writeFileSync(new URL(f, out), page(title, d)); index.boards[f] ??= { x: i * 470, y: 0, w: 390, h: 844, title, page: 'library', is_interactive: true }; if (!index.order.includes(f)) index.order.push(f); });
if (!index.pages.some((p) => p.id === 'library')) index.pages.push({ id: 'library', name: 'Exercise library' });
index.notes.library ??= { kind: 'title1', maxW: 2740, page: 'library', text: 'Exercise library', w: 240, x: 0, y: -260 };
index.launch = { page: 'library', view: 'canvas' };
writeFileSync(new URL('canvas.json', out), JSON.stringify(index, null, 2) + '\n');
