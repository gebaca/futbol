// Builds the three attendance directions from one shared behaviour and three layouts.
import { mkdirSync, writeFileSync } from 'node:fs';
const out = new URL('./project/', import.meta.url);
mkdirSync(out, { recursive: true });

const logic = (look) => `class Component extends DCLogic {
  state = { m: null, h: [], conn: null };
  squad() {
    const all = [[1,'Adrián Soler'],[2,'Bruno Vidal'],[3,'Carla Pons'],[4,'Dani Roca'],[5,'Emma Ferrer'],[6,'Hugo Marín'],[7,'Iker Navarro'],[8,'Jana Costa'],[9,'Leo Serra'],[10,'Lucas Prat'],[11,'Marc Riera'],[12,'Nil Torres'],[14,'Nora Gil'],[15,'Omar Haddad'],[16,'Pol Casals'],[17,'Sara Lozano'],[18,'Teo Blanco'],[19,'Unai Rey'],[20,'Vera Campos'],[21,'Xavi Molina'],[22,'Yago Prieto'],[23,'Zoe Martí'],[24,'Alma Cruz'],[25,'Biel Sala'],[26,'Clara Nieto']];
    return all.slice(0, Number(this.props.squad ?? '16'));
  }
  start() {
    const stage = this.props.stage ?? 'In progress';
    return this.squad().map((p, i) => stage === 'Not started' ? 'n' : i === 3 ? 'a' : i === 6 ? (stage === 'Complete' ? 'l' : 'a') : stage === 'Complete' ? 'p' : 'n');
  }
  componentDidUpdate(prev) {
    const k = (p) => [p.stage, p.squad, p.connection].join();
    if (k(prev) !== k(this.props)) { clearTimeout(this.t); this.setState({ m: null, h: [], conn: null }); }
  }
  componentWillUnmount() { clearTimeout(this.t); }
  change(next) {
    const m = this.state.m ?? this.start();
    this.setState({ m: next, h: [...this.state.h, m] });
  }
  tap(i) {
    const m = [...(this.state.m ?? this.start())];
    m[i] = { n: 'a', a: 'l', l: 'p', p: 'a' }[m[i]];
    this.change(m);
  }
  renderVals() {
    const m = this.state.m ?? this.start();
    const count = (s) => m.filter((x) => x === s).length;
    const total = m.length, left = count('n'), absent = count('a'), late = count('l'), present = count('p');
    const icons = { n: '', p: 'M5 12.5l4.5 4.5L19 7.5', a: 'M6 6l12 12M18 6L6 18', l: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2' };
    const words = { n: 'Not recorded', p: 'Present', a: 'Absent', l: 'Late' };
    const details = { n: 'Not yet recorded', p: 'Here', a: 'Parent message at 17:45', l: 'Arrived 17:48, parent told' };
    const skin = ['#f0c7a4', '#d9a07a', '#a86f4b', '#f4d3b8', '#7d4e35'], hair = ['#2b1d16', '#6b4226', '#15110f', '#b9803f'];
    const cuts = ['M13 21C12 9 36 9 35 21C31 15 18 15 13 21Z', 'M12 27C9 6 39 6 36 27C35 18 30 15 24 15S13 18 12 27Z', 'M14 19C15 8 34 9 35 20C28 19 22 13 14 19Z'];
    const look = ${look};
    const players = this.squad().map(([num, name], i) => {
      const s = m[i], [first, last] = name.split(' '), photo = i % 7 !== 5;
      return { num, name, first, short: first + ' ' + last[0] + '.', initials: first[0] + last[0], photo, noPhoto: !photo,
        skin: skin[i % 5], hair: hair[i % 4], cut: cuts[i % 3], word: words[s], detail: details[s], icon: icons[s], s,
        isAbsent: s === 'a', isLate: s === 'l', aria: name + ', number ' + num + ', ' + words[s] + '. Tap to change',
        lateAria: name + ' has arrived late', tap: () => this.tap(i), ...look[s] };
    });
    const conn = this.state.conn ?? this.props.connection ?? 'Offline';
    const connText = { Offline: 'Offline. Changes are saved on this phone', Syncing: 'Sending changes…', Synced: 'All changes saved', Failed: 'Not sent yet. Changes are safe on this phone' }[conn];
    const connIcon = { Offline: 'M4 4l16 16M7 18h10M8 9a5 5 0 0 0-1 9M11 7a5 5 0 0 1 6 5a3 3 0 0 1 2 5', Syncing: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5', Synced: icons.p, Failed: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5' }[conn];
    const missing = players.filter((p) => p.isAbsent || p.isLate);
    return { players, missing, noneMissing: missing.length === 0, connText, connIcon, failed: conn === 'Failed',
      retry: () => { this.setState({ conn: 'Syncing' }); clearTimeout(this.t); this.t = setTimeout(() => this.setState({ conn: 'Synced' }), 1400); },
      recorded: total - left, total, absent, late, present, open: left > 0, done: left === 0,
      fillText: left === total ? 'Mark all ' + total + ' present' : left === 1 ? 'Mark the last player present' : 'Mark the other ' + left + ' present',
      fill: () => this.change(m.map((x) => x === 'n' ? 'p' : x)),
      summary: present + ' present, ' + late + ' late, ' + absent + ' absent',
      canUndo: this.state.h.length > 0,
      undo: () => { const h = [...this.state.h]; const last = h.pop(); if (last) this.setState({ m: last, h }); } };
  }
}`;

const icon = (d, size, w = 2.4) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" style="flex: none"><path d="${d}"></path></svg>`;
const undoIcon = icon('M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3', 22);
const back = (color) => `<button type="button" aria-label="Back to sessions" style="width: 48px; height: 48px; margin-left: -12px; border: 0; background: transparent; color: ${color}; display: flex; align-items: center; justify-content: center; flex: none">${icon('M15 5l-7 7 7 7', 26)}</button>`;
const avatar = (size, bg, shirt, ink) => `<span aria-hidden="true" style="width: ${size}px; height: ${size}px; border-radius: 50%; overflow: hidden; flex: none; background: ${bg}; color: ${ink}; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 17px">
<sc-if value="{{p.photo}}" hint-placeholder-val="{{true}}"><svg width="${size}" height="${size}" viewBox="0 0 48 48"><path d="M6 48C7 37 16 35 24 35S41 37 42 48Z" fill="${shirt}"></path><path d="M20 29h8v8c-2 3-6 3-8 0Z" fill="{{p.skin}}"></path><ellipse cx="24" cy="22" rx="10" ry="12" fill="{{p.skin}}"></ellipse><path d="{{p.cut}}" fill="{{p.hair}}"></path></svg></sc-if>
<sc-if value="{{p.noPhoto}}" hint-placeholder-val="{{false}}"><span>{{p.initials}}</span></sc-if>
</span>`;
const sync = (css, btn) => `<div role="status" style="display: flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 20px; box-sizing: border-box; font-size: 15px; font-weight: 600; flex: none; ${css}">
${icon('{{connIcon}}', 20, 2)}<span style="flex: 1">{{connText}}</span>
<sc-if value="{{failed}}" hint-placeholder-val="{{false}}"><button type="button" onClick="{{retry}}" style="height: 44px; padding: 0 14px; border-radius: 8px; font: inherit; ${btn}">Retry</button></sc-if>
</div>`;
const footer = ({ wrap, main, undo, done, radius }) => `<div style="display: flex; gap: 10px; padding: 12px 16px 20px; flex: none; ${wrap}">
<sc-if value="{{canUndo}}" hint-placeholder-val="{{false}}"><button type="button" onClick="{{undo}}" style="height: 60px; padding: 0 16px; border-radius: ${radius}px; font: inherit; font-size: 17px; font-weight: 700; display: flex; align-items: center; gap: 8px; flex: none; ${undo}">${undoIcon}Undo</button></sc-if>
<sc-if value="{{open}}" hint-placeholder-val="{{true}}"><button type="button" onClick="{{fill}}" style="height: 60px; flex: 1; border: 0; border-radius: ${radius}px; font: inherit; font-size: 18px; line-height: 1.15; font-weight: 700; ${main}">{{fillText}}</button></sc-if>
<sc-if value="{{done}}" hint-placeholder-val="{{false}}"><div role="status" style="min-height: 60px; flex: 1; display: flex; flex-direction: column; justify-content: center; ${done}"><strong style="font-size: 18px; line-height: 1.25">Register complete</strong><span style="font-size: 15px; line-height: 1.3">{{summary}}</span></div></sc-if>
</div>`;

const page = ({ title, font, family, focus, root, body, look }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${font}&amp;display=swap">
<style>
body{margin:0}
button{cursor:pointer;touch-action:manipulation}
button:focus-visible{outline:3px solid ${focus};outline-offset:-3px}
</style>
</helmet>
<div style="width: 390px; height: 844px; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; font-family: ${family}; font-variant-numeric: tabular-nums; ${root}">
${body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"stage":{"editor":"enum","options":["Not started","In progress","Complete"],"default":"In progress"},"connection":{"editor":"enum","options":["Offline","Syncing","Synced","Failed"],"default":"Offline"},"squad":{"editor":"enum","options":["8","16","25"],"default":"16"},"$preview":{"width":390,"height":844}}'>
${logic(look)}
</script>
</body>
</html>
`;

// A. Team sheet: one full-width row per player
const A = page({
  title: 'Team sheet', font: 'Archivo:wght@500;600;700;800', family: "Archivo, 'Helvetica Neue', Arial, sans-serif", focus: '#0b5fa8',
  root: 'background: #ffffff; color: #2a0a16',
  look: `{ n: { bg: '#ffffff', chipBg: '#ffffff', chipInk: '#6a4351', chipLine: '#a98895' }, p: { bg: '#e3f1fc', chipBg: '#bfe0f8', chipInk: '#0a3558', chipLine: '#bfe0f8' }, a: { bg: '#ffffff', chipBg: '#7a1232', chipInk: '#ffffff', chipLine: '#7a1232' }, l: { bg: '#ffffff', chipBg: '#ffd84a', chipInk: '#2a0a16', chipLine: '#ffd84a' } }`,
  body: `<div style="background: #7a1232; color: #ffffff; padding: 14px 20px 16px; display: flex; align-items: center; gap: 4px; flex: none">
${back('#ffffff')}
<div style="flex: 1"><h1 style="margin: 0; font-size: 25px; line-height: 1.15; font-weight: 800">Under-12 Blue</h1><div style="font-size: 15px; line-height: 1.4; color: #f6d5df">Tuesday training, 17:30</div></div>
<div style="text-align: right"><div style="font-size: 25px; line-height: 1.15; font-weight: 800">{{recorded}}/{{total}}</div><div style="font-size: 15px; line-height: 1.4; color: #f6d5df">recorded</div></div>
</div>
${sync('background: #bfe0f8; color: #0a3558', 'border: 0; background: #0a3558; color: #ffffff')}
<div style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin">
<sc-for list="{{players}}" as="p" hint-placeholder-count="8">
<button type="button" onClick="{{p.tap}}" aria-label="{{p.aria}}" style="width: 100%; height: 70px; padding: 0 16px 0 12px; border: 0; border-bottom: 1px solid #e6d8dd; background: {{p.bg}}; color: #2a0a16; font: inherit; text-align: left; display: flex; align-items: center; gap: 10px">
<span style="width: 28px; text-align: right; font-size: 20px; font-weight: 800; color: #7a1232; flex: none">{{p.num}}</span>
${avatar(46, '#d9ebf8', '#7a1232', '#7a1232')}
<span style="flex: 1; min-width: 0; display: flex; flex-direction: column"><span style="font-size: 18px; line-height: 1.25; font-weight: 700">{{p.name}}</span><span style="font-size: 13px; line-height: 1.3; font-weight: 500; color: #6a4351">{{p.detail}}</span></span>
<sc-if value="{{p.icon}}" hint-placeholder-val="{{true}}"><span style="height: 36px; padding: 0 10px 0 8px; border-radius: 8px; background: {{p.chipBg}}; color: {{p.chipInk}}; display: flex; align-items: center; gap: 5px; font-size: 15px; font-weight: 700; flex: none">${icon('{{p.icon}}', 18, 2.8)}{{p.word}}</span></sc-if>
</button>
</sc-for>
</div>
${footer({ wrap: 'background: #ffffff; border-top: 1px solid #e6d8dd', main: 'background: #7a1232; color: #ffffff', undo: 'border: 2px solid #7a1232; background: #ffffff; color: #7a1232', done: 'color: #2a0a16', radius: 12 })}`,
});

// B. Squad on the pitch: the whole squad on one screen as shirts
const B = page({
  title: 'Squad on the pitch', font: 'Saira+Semi+Condensed:wght@500;600;700;800', family: "'Saira Semi Condensed', 'Arial Narrow', Arial, sans-serif", focus: '#ffffff',
  root: 'background: #0a5c36; color: #ffffff',
  look: `{ n: { fill: '#0a5c36', line: '#ffffff', ink: '#ffffff', dash: '5 4' }, p: { fill: '#ffffff', line: '#ffffff', ink: '#0a4a2c', dash: '0' }, a: { fill: '#17110c', line: '#17110c', ink: '#ffffff', dash: '0' }, l: { fill: '#ffd21f', line: '#ffd21f', ink: '#17110c', dash: '0' } }`,
  body: `<div style="background: #ffffff; color: #0a3d25; padding: 12px 20px; display: flex; align-items: center; gap: 4px; flex: none">
${back('#0a3d25')}
<div style="flex: 1"><h1 style="margin: 0; font-size: 26px; line-height: 1.1; font-weight: 800">Under-12 Blue</h1><div style="font-size: 16px; line-height: 1.35">Tuesday training, 17:30</div></div>
<div style="text-align: right"><div style="font-size: 26px; line-height: 1.1; font-weight: 800">{{recorded}}/{{total}}</div><div style="font-size: 16px; line-height: 1.35">recorded</div></div>
</div>
${sync('background: #073f25; color: #ffffff', 'border: 0; background: #ffffff; color: #073f25')}
<div style="flex: 1; min-height: 0; position: relative">
<svg aria-hidden="true" viewBox="0 0 390 590" preserveAspectRatio="none" style="position: absolute; inset: 0; width: 100%; height: 100%"><path d="M0 0h390v74H0ZM0 148h390v74H0ZM0 296h390v74H0ZM0 444h390v74H0Z" fill="#0c653c"></path><g fill="none" stroke="#3f8a63" stroke-width="2"><path d="M8 8H382V582H8ZM8 295H382M110 8V70H280V8M110 582V520H280V582"></path><circle cx="195" cy="295" r="56"></circle></g></svg>
<div style="position: absolute; inset: 0; overflow-y: auto; scrollbar-width: thin; padding: 14px 12px; box-sizing: border-box; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); grid-auto-rows: 144px; gap: 6px; align-content: start">
<sc-for list="{{players}}" as="p" hint-placeholder-count="16">
<button type="button" onClick="{{p.tap}}" aria-label="{{p.aria}}" style="border: 0; padding: 0; background: transparent; color: #ffffff; font: inherit; display: flex; flex-direction: column; align-items: center; justify-content: center">
<svg aria-hidden="true" width="78" height="74" viewBox="0 0 78 74"><path d="M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z" fill="{{p.fill}}" stroke="{{p.line}}" stroke-width="2.5" stroke-linejoin="round" stroke-dasharray="{{p.dash}}"></path><text x="39" y="44" text-anchor="middle" font-size="25" font-weight="800" fill="{{p.ink}}">{{p.num}}</text><g transform="translate(30.500 48) scale(.7)"><path d="{{p.icon}}" fill="none" stroke="{{p.ink}}" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"></path></g></svg>
<span style="font-size: 18px; line-height: 1.2; font-weight: 700">{{p.first}}</span><span style="font-size: 14px; line-height: 1.25; font-weight: 600">{{p.word}}</span>
</button>
</sc-for>
</div>
</div>
${footer({ wrap: 'background: #073f25; color: #ffffff', main: 'background: #ffffff; color: #073f25', undo: 'border: 2px solid #ffffff; background: transparent; color: #ffffff', done: 'color: #ffffff', radius: 12 })}`,
});

// C. Missing first: absent players lead, the squad is a compact name pad below
const C = page({
  title: 'Missing first', font: 'Sofia+Sans+Semi+Condensed:wght@500;600;700;800', family: "'Sofia Sans Semi Condensed', 'Arial Narrow', Arial, sans-serif", focus: '#1557ff',
  root: 'background: #ffffff; color: #14130d',
  look: `{ n: { bg: '#ffffff', ink: '#14130d', line: '#77745f' }, p: { bg: '#e7e5d8', ink: '#14130d', line: '#e7e5d8' }, a: { bg: '#14130d', ink: '#ffffff', line: '#14130d' }, l: { bg: '#ffdf2b', ink: '#14130d', line: '#14130d' } }`,
  body: `<div style="background: #ffdf2b; flex: none; padding: 10px 20px 16px">
<div style="display: flex; align-items: center; gap: 4px">
${back('#14130d')}
<div style="flex: 1; font-size: 17px; line-height: 1.25"><strong style="font-weight: 800">Under-12 Blue</strong><br>Tuesday training, 17:30</div>
<div style="font-size: 17px; line-height: 1.25; text-align: right"><strong style="font-weight: 800">{{recorded}}/{{total}}</strong><br>recorded</div>
</div>
<h1 style="margin: 8px 0 6px; font-size: 34px; line-height: 1.05; font-weight: 800">Who's missing?</h1>
<sc-if value="{{noneMissing}}" hint-placeholder-val="{{false}}"><p style="margin: 0; font-size: 18px; line-height: 1.35; min-height: 64px">Nobody so far. Tap the name of anyone who isn't here.</p></sc-if>
<div style="max-height: 204px; overflow-y: auto; scrollbar-width: thin">
<sc-for list="{{missing}}" as="p" hint-placeholder-count="2">
<div style="min-height: 68px; display: flex; align-items: center; gap: 12px">
${avatar(50, '#ffffff', '#14130d', '#14130d')}
<div style="flex: 1; min-width: 0"><div style="font-size: 22px; line-height: 1.15; font-weight: 800">{{p.name}}</div><div style="font-size: 15px; line-height: 1.3; font-weight: 600">{{p.detail}}</div></div>
<sc-if value="{{p.isAbsent}}" hint-placeholder-val="{{true}}"><button type="button" onClick="{{p.tap}}" aria-label="{{p.lateAria}}" style="height: 48px; padding: 0 14px; border: 0; border-radius: 24px; background: #14130d; color: #ffffff; font: inherit; font-size: 17px; font-weight: 700; flex: none">Arrived</button></sc-if>
<sc-if value="{{p.isLate}}" hint-placeholder-val="{{false}}"><span style="display: flex; align-items: center; gap: 6px; font-size: 17px; font-weight: 800; flex: none">${icon('{{p.icon}}', 22)}Late</span></sc-if>
</div>
</sc-for>
</div>
</div>
${sync('background: #14130d; color: #ffffff', 'border: 0; background: #ffdf2b; color: #14130d')}
<div style="flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 12px 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-auto-rows: 52px; gap: 8px; align-content: start">
<sc-for list="{{players}}" as="p" hint-placeholder-count="16">
<button type="button" onClick="{{p.tap}}" aria-label="{{p.aria}}" style="border: 2px solid {{p.line}}; border-radius: 26px; background: {{p.bg}}; color: {{p.ink}}; padding: 0 14px; font: inherit; font-size: 19px; font-weight: 700; text-align: left; display: flex; align-items: center; gap: 8px"><span style="width: 22px; font-weight: 500; flex: none">{{p.num}}</span><span style="flex: 1; min-width: 0">{{p.short}}</span>${icon('{{p.icon}}', 20, 3)}</button>
</sc-for>
</div>
${footer({ wrap: 'background: #ffffff; border-top: 2px solid #14130d', main: 'background: #14130d; color: #ffffff', undo: 'border: 2px solid #14130d; background: #ffffff; color: #14130d', done: 'color: #14130d', radius: 30 })}`,
});

const files = { 'Main.dc.html': [A, 'A. Team sheet'], 'Pitch.dc.html': [B, 'B. Squad on the pitch'], 'Missing.dc.html': [C, 'C. Missing first'] };
const boards = {};
Object.entries(files).forEach(([f, [html, title]], i) => {
  writeFileSync(new URL(f, out), html);
  boards[f] = { x: i * 470, y: 0, w: 390, h: 844, title, is_interactive: true };
});
writeFileSync(new URL('canvas.json', out), JSON.stringify({
  v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Football academy register screens',
  launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(files),
  notes: { heading: { x: 0, y: -260, text: 'Attendance: three directions', kind: 'title1', maxW: 1330 } }, designSystems: [],
}, null, 1));
