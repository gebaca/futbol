import { tr } from '../../lang';
import type { Player, Session } from '../schemas';

// Every name and face here is invented.
export const session: Session = { id: 1, team: tr('Under-12 Blue', 'Sub-12 Azul'), academy: tr('Vallverd Academy', 'Academia Vallverd'), start: '17:30', end: '19:00', noticeAt: '17:45' };

const skin = ['#f0c7a4', '#d9a07a', '#a86f4b', '#f4d3b8', '#7d4e35'];
const hair = ['#2b1d16', '#6b4226', '#15110f', '#b9803f'];
const cuts = ['M13 21C12 9 36 9 35 21C31 15 18 15 13 21Z', 'M12 27C9 6 39 6 36 27C35 18 30 15 24 15S13 18 12 27Z', 'M14 19C15 8 34 9 35 20C28 19 22 13 14 19Z'];

const squad: [number, string][] = [
  [1, 'Adrián Soler'], [2, 'Bruno Vidal'], [3, 'Carla Pons'], [4, 'Dani Roca'],
  [5, 'Emma Ferrer'], [6, 'Hugo Marín'], [7, 'Iker Navarro'], [8, 'Jana Costa'],
  [9, 'Leo Serra'], [10, 'Lucas Prat'], [11, 'Emma Riera'], [12, 'Nil Torres'],
  [14, 'Nora Gil'], [15, 'Omar Haddad'], [16, 'Pol Casals'], [17, 'Sara Lozano'],
];

export const players: Player[] = squad.map(([number, name], i) => ({
  id: number,
  number,
  name,
  // Some families give no photo, so the design has to work with initials too.
  portrait: i % 7 === 5 ? undefined : { skin: skin[i % 5], hair: hair[i % 4], cut: cuts[i % 3] },
}));

export const clockTimes = { before: '17:36', after: '17:48' };
