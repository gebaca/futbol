import { useEffect, useState } from 'react';
import { z } from 'zod';
import { Button, Choice, Fade, FindPlayer, IconButton, Panel, PlayerRow, PlayerTile, ScreenHeader, StatusLabel, SyncBar, Toast, UrgentAlert } from '../../components';
import { tr } from '../../lang';
import type { ToastMessage } from '../../components/Toast';
import type { Status } from '../../components/types';
import type { Player, Register } from '../../api/schemas';
import { absentCount, answerNotHere, choiceDetail, currentAlert, fillPresent, firstName, labelText, openAlert, parentStatus, presentCount, reasonWords, setStatus, shortName, undo, verbs, type LocalRegister } from './register';
import { readStored, writeStored } from './storage';
import type { CoachRegister } from './useCoachRegister';
import { useFocusAfter } from './useFocusAfter';

const viewKey = 'academy-demo-view';
const viewSchema = z.object({ faces: z.boolean(), outdoor: z.boolean() });

const callOutForAlert = () => {
  // Browsers allow vibration and sound only after someone has used the page.
  if (!navigator.userActivation?.hasBeenActive) return;
  navigator.vibrate?.([200, 100, 200]);
  try {
    const audio = new AudioContext();
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = 880;
    volume.gain.value = 0.08;
    tone.connect(volume).connect(audio.destination);
    tone.onended = () => void audio.close();
    tone.start();
    tone.stop(audio.currentTime + 0.3);
  } catch {
    // No sound available: the alert is still on the screen.
  }
};

/** "Sending changes…" stays up long enough to read, instead of flashing after every tap. */
function useReadableSync(sync: Props['sync']): Props['sync'] {
  const [shown, setShown] = useState(sync);
  useEffect(() => {
    const timer = setTimeout(() => setShown(sync), sync === 'synced' ? 700 : 0);
    return () => clearTimeout(timer);
  }, [sync]);
  return sync === 'synced' && shown === 'syncing' ? 'syncing' : sync;
}

interface Props {
  local: LocalRegister;
  server: Register;
  sync: CoachRegister['sync'];
  clock: string;
  update: (next: LocalRegister) => void;
  onRetry: () => void;
}

export function CoachPhone({ local, server, sync, clock, update, onRetry }: Props) {
  const [view, setView] = useState(() => readStored(viewKey, viewSchema) ?? { faces: false, outdoor: false });
  const [picked, setPicked] = useState<number | null>(null);
  const [calling, setCalling] = useState(false);
  const [spoken, setSpoken] = useState('');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const showToast = (text: string, icon: ToastMessage['icon'], tone?: ToastMessage['tone']) =>
    setToast((last) => ({ id: (last?.id ?? 0) + 1, text, icon, tone }));
  /** Says it to everyone: on the screen and to screen readers. */
  const say = (text: string, icon: ToastMessage['icon']) => {
    setSpoken(text);
    showToast(text, icon);
  };
  const shownSync = useReadableSync(sync);
  const { container, focusNext } = useFocusAfter<HTMLDivElement>();

  const { players, session } = server;
  const online = local.online;
  const statusOf = (player: Player) => local.marks[player.id].status;
  const count = (status: Status) => players.filter((player) => statusOf(player) === status).length;
  const left = count('unrecorded');
  const absent = count('absent');
  const late = count('late');
  const justified = count('justified');
  const done = left === 0;

  const alert = currentAlert(local, server.alert);
  const alertPlayer = alert ? players.find((player) => player.id === alert.playerId) : undefined;
  const alertOpen = alertPlayer && !['present', 'late'].includes(statusOf(alertPlayer));
  const asked = alert && alertOpen && (alert.step === 'sent' || alert.step === 'opened') ? alertPlayer : undefined;
  const lost = alert && alertOpen && alert.step === 'missing' ? alertPlayer : undefined;
  const chosen = done && !asked ? players.find((player) => player.id === picked) : undefined;

  const newAlertId = alert?.step === 'sent' ? alert.id : null;
  useEffect(() => {
    if (newAlertId !== null) callOutForAlert();
  }, [newAlertId]);

  // The bar and the alert panel announce these two themselves, so the toast is only for the eyes.
  const [seenSync, setSeenSync] = useState(sync);
  if (seenSync !== sync) {
    setSeenSync(sync);
    if (sync === 'offline') showToast(tr('Offline. Changes are saved on this phone', 'Sin conexión. Los cambios se guardan en este móvil'), 'offline');
    else if (sync === 'failed') showToast(tr('Not sent yet, but safe on this phone', 'Sin enviar, pero guardado en este móvil'), 'failed');
    else if (seenSync === 'offline') showToast(sync === 'syncing' ? tr('Back online. Sending changes', 'Con conexión. Enviando cambios') : tr('Back online. All changes saved', 'Con conexión. Todo guardado'), sync);
  }
  const [seenAlertId, setSeenAlertId] = useState<number | null>(null);
  if (newAlertId !== null && newAlertId !== seenAlertId && alertPlayer) {
    setSeenAlertId(newAlertId);
    const who = firstName(alertPlayer.name);
    showToast(tr(`Urgent: ${who}'s parent says ${who} should be here`, `Urgente: la familia de ${who} dice que tendría que estar aquí`), 'failed', 'urgent');
  }

  const changeView = (next: Partial<typeof view>) => {
    const merged = { ...view, ...next };
    setView(merged);
    writeStored(viewKey, merged);
  };

  const record = (player: Player, status: Status, focus: string) => {
    const next = setStatus(local, player, status, clock, alert);
    const missing = Object.values(next.marks).filter((mark) => mark.status === 'absent').length;
    focusNext(focus);
    setPicked(null);
    const words = `${player.name} ${verbs[status]}. ${absentCount(missing)}.`;
    // While the register is open, the shirt itself shows the change.
    if (done && status !== 'unrecorded') say(words, status);
    else setSpoken(words);
    update(next);
  };

  const tap = (player: Player) => {
    if (asked) {
      focusNext('alert');
      say(tr(`Answer the alert about ${firstName(asked.name)} first`, `Responde primero a la alerta sobre ${firstName(asked.name)}`), 'failed');
    } else if (done) {
      focusNext('sheet');
      setPicked(player.id);
    } else record(player, statusOf(player) === 'unrecorded' ? 'absent' : 'unrecorded', `tile-${player.id}`);
  };

  const closeSheet = () => {
    if (picked !== null) focusNext(`tile-${picked}`);
    setPicked(null);
  };

  const call = () => {
    setCalling(true);
    say(tr('Calling the academy. This demo calls nobody.', 'Llamando a la academia. Esta demo no llama a nadie.'), 'phone');
    setTimeout(() => setCalling(false), 4000);
  };

  const last = local.history.at(-1);
  const undoButton = (variant: 'quiet' | 'plain') =>
    last && (
      <Button variant={variant} size="action" icon="undo" detail={labelText(last.label)} label={`${tr('Undo', 'Deshacer')}: ${labelText(last.label)}`} onClick={() => {
        const next = undo(local);
        const reopened = next.alert?.step === 'opened' && next.alert.id === server.alert?.id;
        focusNext(reopened ? 'alert' : 'title');
        setPicked(null);
        say(`${tr('Undone', 'Deshecho')}: ${labelText(last.label)}`, 'undo');
        update(next);
      }}>{tr('Undo', 'Deshacer')}</Button>
    );

  const findBox = lost && <FindPlayer name={lost.name} firstName={firstName(lost.name)} calling={calling} onCall={call} onHere={() => record(lost, 'present', 'title')} />;

  const order: Status[] = ['absent', 'late', 'justified', 'present'];
  const listed = players
    .filter((player) => player !== lost && (['absent', 'late', 'justified'].includes(statusOf(player)) || (statusOf(player) === 'present' && server.notices[player.id])))
    .sort((a, b) => Number(Boolean(server.explanations[b.id])) - Number(Boolean(server.explanations[a.id])) || order.indexOf(statusOf(a)) - order.indexOf(statusOf(b)));

  const gone = absent + late + justified;
  const size = !done || (gone === 0 && !chosen && !asked) ? 'large' : gone <= 2 && !chosen && !asked && !lost ? 'medium' : 'small';
  const rowHeight = { large: 134, medium: 106, small: 98 }[size];

  const title = absent > 0 ? (absent === 1 ? tr('1 player missing', 'Falta 1 jugador') : tr(`${absent} players missing`, `Faltan ${absent} jugadores`)) : justified ? tr('Everyone else is here', 'El resto está aquí') : late ? tr('Everyone has arrived', 'Ya han llegado todos') : tr('Everyone is here', 'Están todos');
  const explanation = chosen && server.explanations[chosen.id];
  const choices: ('justified' | 'present' | 'late' | 'absent')[] = [...(chosen && (explanation || statusOf(chosen) === 'justified') ? ['justified' as const] : []), 'present', 'late', 'absent'];

  return (
    <div ref={container} data-theme={view.outdoor ? 'outdoor' : undefined} className="flex h-full flex-col overflow-y-auto bg-pitch-ground text-pitch-ink">
      <div role="status" className="sr-only">{spoken}</div>
      {asked && <div role="alert" className="sr-only">{tr(`Urgent. ${asked.name}'s parent says ${firstName(asked.name)} should be at training.`, `Urgente. La familia de ${asked.name} dice que ${firstName(asked.name)} tendría que estar en el entrenamiento.`)}</div>}
      <ScreenHeader title={session.team} detail={`${tr('Training', 'Entrenamiento')} ${session.start}`}>
        <IconButton icon="sun" label={tr('Outdoor mode', 'Modo exterior')} pressed={view.outdoor} onClick={() => changeView({ outdoor: !view.outdoor })} />
        <Button label={view.faces ? tr('Shirts: show numbers instead of faces', 'Camisetas: mostrar números en vez de caras') : tr('Faces: show faces instead of numbers', 'Caras: mostrar caras en vez de números')} onClick={() => changeView({ faces: !view.faces })}>{view.faces ? tr('Shirts', 'Camisetas') : tr('Faces', 'Caras')}</Button>
      </ScreenHeader>
      <Toast message={toast} />
      <SyncBar state={shownSync} onRetry={onRetry} />

      <div className="type-prompt flex flex-none items-center gap-3 px-5 pt-2.5 pb-0.5">
        <span tabIndex={-1} data-focus={done ? undefined : 'title'} className="flex-1 outline-none"><Fade>{done ? tr('Tap to correct a player', 'Toca para corregir') : tr("Tap anyone who isn't here", 'Toca a quien no esté')}</Fade></span>
        <span role="img" aria-label={tr(`${players.length - left} of ${players.length} recorded`, `${players.length - left} de ${players.length} registrados`)}><Fade>{`${players.length - left}/${players.length}`}</Fade></span>
      </div>

      <div className="relative min-h-40 flex-1">
        <svg aria-hidden="true" viewBox="0 0 390 590" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d="M0 0h390v74H0ZM0 148h390v74H0ZM0 296h390v74H0ZM0 444h390v74H0Z" fill="var(--pitch-stripe)" />
          <g fill="none" stroke="var(--pitch-line)" strokeWidth="2">
            <path d="M8 8H382V582H8ZM8 295H382M110 8V70H280V8M110 582V520H280V582" />
            <circle cx="195" cy="295" r="56" />
          </g>
        </svg>
        <div className="absolute inset-0 grid content-start gap-1.5 overflow-y-auto px-3 py-3.5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(4.6rem, 1fr))', gridAutoRows: `minmax(${rowHeight}px, auto)` }}>
          {players.map((player, i) => (
            <PlayerTile
              key={player.id}
              name={player.name}
              number={player.number}
              status={statusOf(player)}
              label={shortName(player, players)}
              view={view.faces ? 'face' : 'shirt'}
              portrait={player.portrait}
              size={size}
              showStatus={!done && statusOf(player) === 'present'}
              hint={done ? tr('Tap to change', 'Toca para cambiar') : statusOf(player) === 'unrecorded' ? tr('Tap to mark absent', 'Toca para marcar ausencia') : tr('Tap to clear', 'Toca para borrar')}
              focusKey={`tile-${player.id}`}
              wave={i * 12}
              onClick={() => tap(player)}
            />
          ))}
        </div>
      </div>

      {asked && alert ? (
        <UrgentAlert
          name={asked.name}
          firstName={firstName(asked.name)}
          focusKey="alert"
          detail={alert.step === 'sent' ? tr(`Sent ${alert.sentAt}. The academy has this alert too.`, `Enviada a las ${alert.sentAt}. La academia también la tiene.`) : tr(`Sent ${alert.sentAt}. The academy has this alert too, and the parent can see that you opened it.`, `Enviada a las ${alert.sentAt}. La academia también la tiene, y la familia ve que la has abierto.`)}
          onOpen={alert.step === 'sent' ? () => { focusNext('alert'); update(openAlert(local, alert)); } : undefined}
          onHere={() => record(asked, 'present', 'title')}
          onNotHere={() => {
            focusNext('title');
            say(tr(`${asked.name} is still missing. The parent and academy can see this.`, `${asked.name} sigue sin aparecer. La familia y la academia lo ven.`), 'absent');
            update(answerNotHere(local, asked, alert));
          }}
        />
      ) : chosen ? (
        <div role="group" aria-label={tr('Correct this player', 'Corregir a este jugador')} onKeyDown={(event) => { if (event.key === 'Escape') closeSheet(); }}>
          <Panel tone="surface" focusKey="sheet" title={`${chosen.name}, ${tr('number', 'número')} ${chosen.number}`} action={<Button onClick={closeSheet}>{tr('Cancel', 'Cancelar')}</Button>}>
            {explanation && (
              <div className="mb-2.5 bg-attention px-3.5 py-2.5 text-on-attention">
                <div className="type-control">{tr('Parent says', 'La familia dice')}: {reasonWords[explanation.reason] ?? explanation.reason}</div>
                {explanation.note && <div className="type-body wrap-anywhere">{explanation.note}</div>}
              </div>
            )}
            <div className="flex flex-col gap-2">
              {choices.map((status) => (
                <Choice
                  key={status}
                  status={status}
                  selected={statusOf(chosen) === status}
                  detail={choiceDetail(status, statusOf(chosen), Boolean(server.notices[chosen.id]), chosen === lost, clock, session.noticeAt, online)}
                  onClick={() => (statusOf(chosen) === status ? closeSheet() : record(chosen, status, `tile-${chosen.id}`))}
                />
              ))}
            </div>
          </Panel>
        </div>
      ) : done ? (
        <Panel title={title} focusKey="title" summary={`${presentCount(count('present'))}, ${late} ${tr('late', 'tarde')}, ${absentCount(absent)}${justified ? `, ${justified} ${tr('justified', justified === 1 ? 'justificada' : 'justificadas')}` : ''}`} action={undoButton('plain')}>
          {(lost || listed.length > 0) && (
            <div className="max-h-56 overflow-y-auto">
              {findBox}
              {listed.map((player) => {
                const status = statusOf(player);
                return (
                  <PlayerRow key={player.id} name={player.name} portrait={player.portrait} detail={parentStatus(player, local.marks[player.id], server, clock, online)}>
                    {status !== 'absent' ? <StatusLabel status={status} />
                      : server.explanations[player.id] ? <Button variant="strong" label={`${tr('Review', 'Revisar')}: ${player.name}`} onClick={() => { focusNext('sheet'); setPicked(player.id); }}>{tr('Review', 'Revisar')}</Button>
                      : <Button variant="strong" label={`${tr('Arrived', 'Ha llegado')}: ${player.name}`} onClick={() => record(player, 'late', 'title')}>{tr('Arrived', 'Ha llegado')}</Button>}
                  </PlayerRow>
                );
              })}
            </div>
          )}
        </Panel>
      ) : (
        <>
          {findBox}
          <div className="flex flex-none gap-2.5 bg-bar px-4 pt-3 pb-5">
            {undoButton('quiet')}
            <Button grow size="action" variant={absent ? 'primary' : 'quiet'} onClick={() => {
              focusNext('title');
              say(`${tr('Register complete', 'Lista completa')}. ${absentCount(absent)}.`, 'present');
              update(fillPresent(local, clock));
            }}>{left === players.length ? tr('Everyone is here', 'Están todos') : left === 1 ? tr('Mark the last player present', 'Marcar presente a quien queda') : tr(`Mark the other ${left} present`, `Marcar presentes a los otros ${left}`)}</Button>
          </div>
        </>
      )}
    </div>
  );
}
