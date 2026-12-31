import { tr } from '../../lang';
import type { Status } from '../../components/types';
import type { Alert, Mark, Marks, Player, Register, RegisterUpdate } from '../../api/schemas';

/** What a step did. Kept as facts, not words, so it reads right after changing language. */
export interface StepLabel {
  action: Status | 'notHere' | 'fill';
  /** A first name, or how many players were filled in. */
  who: string;
}

interface Step {
  marks: Marks;
  alert: RegisterUpdate['alert'];
  label: StepLabel;
}

/** What the coach's phone holds. It is saved here first, then sent. */
export interface LocalRegister extends RegisterUpdate {
  history: Step[];
  online: boolean;
}

export const verbs: Record<Status, string> = {
  unrecorded: tr('cleared', 'sin registrar'),
  present: tr('present', 'presente'),
  absent: tr('absent', 'ausente'),
  late: tr('late', 'tarde'),
  justified: tr('justified', 'con falta justificada'),
};

/** Saved in English, shown in the language being read. */
export const reasonWords: Record<string, string> = { Ill: tr('Ill', 'Enfermedad'), Family: tr('Family', 'Familia'), School: tr('School', 'Colegio'), Other: tr('Other', 'Otro') };

export const presentCount = (count: number) => tr(`${count} present`, `${count} ${count === 1 ? 'presente' : 'presentes'}`);
export const absentCount = (count: number) => tr(`${count} absent`, `${count} ${count === 1 ? 'ausente' : 'ausentes'}`);

export function labelText({ action, who }: StepLabel): string {
  if (action === 'fill') return presentCount(Number(who));
  return `${who} ${action === 'notHere' ? tr('not here', 'no está') : verbs[action]}`;
}

export const firstName = (name: string) => name.split(' ')[0];

function change(local: LocalRegister, label: StepLabel, marks: Marks, alert = local.alert): LocalRegister {
  return { ...local, rev: local.rev + 1, marks, alert, history: [...local.history, { marks: local.marks, alert: local.alert, label }] };
}

export function setStatus(local: LocalRegister, player: Player, status: Status, at: string, alert: Alert | null): LocalRegister {
  const marks = { ...local.marks, [player.id]: { status, at } };
  const answers = alert?.playerId === player.id && alert.step !== 'here' && (status === 'present' || status === 'late');
  return change(local, { action: status, who: firstName(player.name) }, marks, answers ? { id: alert.id, step: 'here' } : local.alert);
}

export function fillPresent(local: LocalRegister, at: string): LocalRegister {
  const left = Object.values(local.marks).filter((mark) => mark.status === 'unrecorded').length;
  const marks = Object.fromEntries(Object.entries(local.marks).map(([id, mark]): [string, Mark] => [id, mark.status === 'unrecorded' ? { status: 'present', at } : mark]));
  return change(local, { action: 'fill', who: String(left) }, marks);
}

export function answerNotHere(local: LocalRegister, player: Player, alert: Alert): LocalRegister {
  return change(local, { action: 'notHere', who: firstName(player.name) }, local.marks, { id: alert.id, step: 'missing' });
}

/** Opening an alert can't be undone: the parent has already been told. */
export function openAlert(local: LocalRegister, alert: Alert): LocalRegister {
  return { ...local, rev: local.rev + 1, alert: { id: alert.id, step: 'opened' } };
}

export function undo(local: LocalRegister): LocalRegister {
  const last = local.history.at(-1);
  if (!last) return local;
  return { ...local, rev: local.rev + 1, marks: last.marks, alert: last.alert, history: local.history.slice(0, -1) };
}

/** The alert as this phone knows it, including an answer not sent yet. */
export function currentAlert(local: LocalRegister, server: Alert | null): Alert | null {
  if (!server) return null;
  return local.alert?.id === server.id ? { ...server, step: local.alert.step } : server;
}

/** First name, plus an initial or the surname when two players share it. */
export function shortName(player: Player, squad: Player[]): string {
  const [first, last] = player.name.split(' ');
  const same = squad.filter((other) => firstName(other.name) === first);
  if (same.length === 1) return first;
  return same.filter((other) => other.name.split(' ')[1][0] === last[0]).length > 1 ? player.name : `${first} ${last[0]}.`;
}

/** What has happened with the parent, in one line. It never says "told" before the message has gone. */
export function parentStatus(player: Player, mark: Mark, server: Register, clock: string, online: boolean): string {
  const notice = server.notices[player.id];
  const told = notice?.kind === mark.status;
  const waiting = server.pending[player.id]?.kind === mark.status;
  switch (mark.status) {
    case 'absent':
      if (server.explanations[player.id]) return tr('Parent has explained', 'La familia lo ha explicado');
      if (told) return tr(`Parent told${notice.previous ? ' again' : ''} at ${notice.sentAt}`, `Familia avisada${notice.previous ? ' de nuevo' : ''} a las ${notice.sentAt}`);
      if (clock < server.session.noticeAt) return tr(`Parent message at ${server.session.noticeAt}`, `Aviso a la familia a las ${server.session.noticeAt}`);
      return online ? tr('Sending message…', 'Enviando mensaje…') : tr('Message waiting for connection', 'Mensaje pendiente de conexión');
    case 'late': {
      const arrived = tr(`Arrived ${mark.at}`, `Llegada a las ${mark.at}`);
      if (!notice) return `${arrived}, ${tr('no message needed', 'no hace falta avisar')}`;
      if (told) return `${arrived}, ${tr('parent told', 'familia avisada')}`;
      return `${arrived}, ${!online ? tr('message waiting', 'mensaje pendiente') : waiting ? tr('parent told in 30 seconds', 'aviso en 30 segundos') : tr('sending message…', 'enviando mensaje…')}`;
    }
    case 'present':
      if (told) return tr('Marked present, correction sent', 'Presente, corrección enviada');
      return `${tr('Marked present', 'Presente')}, ${!online ? tr('correction waiting', 'corrección pendiente') : waiting ? tr('correction in 30 seconds', 'corrección en 30 segundos') : tr('sending correction…', 'enviando corrección…')}`;
    case 'justified':
      return tr('Explained by parent', 'Explicada por la familia');
    default:
      return tr('Not recorded', 'Sin registrar');
  }
}

/** What each choice will tell the parent, shown before the coach picks it. */
export function choiceDetail(status: Status, current: Status, told: boolean, answering: boolean, clock: string, noticeAt: string, online: boolean): string {
  if (status === 'justified' || (status === 'absent' && current === 'justified')) return tr('No new message to the parent', 'Sin mensaje nuevo a la familia');
  if (status === 'absent') {
    if (clock < noticeAt) return tr(`Parent message at ${noticeAt}`, `Aviso a la familia a las ${noticeAt}`);
    return online ? tr('Tells the parent now', 'Avisa a la familia ahora') : tr('Tells the parent once online', 'Avisa a la familia al recuperar la conexión');
  }
  if (!told) return tr('No message to the parent', 'Sin mensaje a la familia');
  const when = !online ? tr(' once online', ' al recuperar la conexión') : answering ? tr(' now', ' ahora') : '';
  return status === 'late' ? tr(`Tells the parent${when} they arrived at ${clock}`, `Avisa a la familia${when} de la llegada a las ${clock}`) : tr(`Sends the parent a correction${when}`, `Envía una corrección a la familia${when}`);
}
