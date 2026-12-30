import { useState } from 'react';
import { Button } from '../../components';
import type { DemoStatus, GuardianView, Register } from '../../api/schemas';
import { CoachPhone } from './CoachPhone';
import { ParentPhone } from './ParentPhone';
import { useDemoActions, useDemoQuery, useGuardianQuery } from './queries';
import { currentAlert, type LocalRegister } from './register';
import { useCoachRegister } from './useCoachRegister';

const sessionId = 1;
/** The parent's phone belongs to Dani's parent. */
const childId = 4;

function nextStep(local: LocalRegister, server: Register, guardian: GuardianView, demo: DemoStatus): string {
  const status = local.marks[childId].status;
  const done = Object.values(local.marks).every((mark) => mark.status !== 'unrecorded');
  const alert = currentAlert(local, server.alert);
  if (!done) return status === 'absent' ? 'Now mark everyone else present, with one button.' : "You're the coach, and Dani isn't here. Tap Dani.";
  if (alert?.step === 'sent') return "Dani's parent disagrees. Open the alert on the coach's phone.";
  if (alert?.step === 'opened') return 'The parent can see that the alert was opened, and nothing more. Is Dani here?';
  if (alert?.step === 'missing' && status === 'absent') return "Dani stays at the top of the coach's list, and both people can call the academy.";
  if (alert?.step === 'here' && guardian.notice?.kind !== 'absent') return 'The parent knew straight away. If it was a mistake, Undo reopens the alert.';
  if (!local.online) return "The coach has no signal, so nobody else knows yet. The app says so, and doesn't claim the parent was told.";
  if (demo.waiting) return 'The parent hears in 30 seconds, unless the coach presses Undo first.';
  if (status === 'absent' && demo.clock < server.session.noticeAt) return `Parents are told at ${server.session.noticeAt}. Move the clock forward.`;
  if (status === 'absent' && guardian.explanation) return "The parent has explained. Press Review on the coach's phone.";
  if (guardian.notice?.kind === 'absent' && status === 'absent') return "Open the message on the parent's phone, then press “Dani should be there”.";
  if (guardian.notice) return "The parent's latest message matches the register.";
  return "Dani was never reported absent, so the parent hears nothing. Tap Dani on the coach's phone to change that.";
}

export function DemoPage() {
  const coach = useCoachRegister(sessionId);
  const guardian = useGuardianQuery(childId);
  const demo = useDemoQuery();
  const actions = useDemoActions();
  const [side, setSide] = useState<'coach' | 'parent'>('coach');
  const [round, setRound] = useState(0);

  const { local, server } = coach;
  const ready = local && server && guardian.data && demo.data;
  const phone = 'h-[max(640px,calc(100dvh-1rem))] mx-auto max-w-[430px] overflow-hidden bg-surface xl:mx-0 xl:h-[844px] xl:w-[390px] xl:outline-3 xl:outline-on-attention';

  return (
    <main className="mx-auto max-w-7xl pb-10 xl:px-6">
      <div className="px-5 pt-6 xl:px-0">
        <h1 className="text-4xl leading-none font-extrabold">“Dani should be there”</h1>
        <p className="mt-3 max-w-[60ch] text-lg">A coach takes the register. A parent disagrees with it. Both phones below work, with invented players and no real messages.</p>
      </div>

      {!ready ? (
        <p role="status" className="px-5 py-10 text-lg xl:px-0">{guardian.isError || demo.isError ? 'The demo could not load. Reload the page to try again.' : 'Loading the demo…'}</p>
      ) : (
        <div className="mt-5 flex flex-col gap-5 xl:flex-row xl:items-start xl:gap-10">
          <section aria-label="Demo guide" className="flex flex-col gap-4 px-5 xl:sticky xl:top-6 xl:w-72 xl:flex-none xl:px-0">
            <p role="status" className="type-row-title min-h-[4.6rem] xl:min-h-32">{nextStep(local, server, guardian.data, demo.data)}</p>
            <div className="flex flex-wrap gap-2.5 xl:flex-col">
              {demo.data.clock < server.session.noticeAt && <Button variant={Object.values(local.marks).some((mark) => mark.status === 'unrecorded') ? 'outline' : 'strong'} onClick={() => actions.moveClock.mutate()}>Move the clock to 17:48</Button>}
              {demo.data.waiting && <Button variant="strong" onClick={() => actions.skipWait.mutate()}>Skip the 30 seconds</Button>}
              <Button onClick={() => coach.setOnline(!local.online)}>{local.online ? "Cut the coach's signal" : "Restore the coach's signal"}</Button>
              <Button onClick={() => actions.reset.mutate(undefined, { onSuccess: () => { coach.clear(); setRound(round + 1); setSide('coach'); } })}>Start again</Button>
            </div>
            <p className="text-base">It's {demo.data.clock} in the demo.</p>
          </section>

          <div role="group" aria-label="Phone to show" className="ac-chips px-5 xl:hidden">
            {(['coach', 'parent'] as const).map((one) => (
              <button key={one} type="button" aria-pressed={side === one} data-variant="outline" onClick={() => setSide(one)} className="ac-button type-control flex-1"><span>{one === 'coach' ? "Coach's phone" : "Parent's phone"}</span></button>
            ))}
          </div>

          <section aria-label="The coach's phone" className={side === 'coach' ? '' : 'max-xl:hidden'}>
            <h2 className="mb-2 text-xl font-bold max-xl:sr-only">The coach's phone</h2>
            <div className={phone}><CoachPhone key={round} local={local} server={server} sync={coach.sync} clock={demo.data.clock} update={coach.update} onRetry={coach.retry} /></div>
          </section>
          <section aria-label="The parent's phone" className={side === 'parent' ? '' : 'max-xl:hidden'}>
            <h2 className="mb-2 text-xl font-bold max-xl:sr-only">The parent's phone</h2>
            <div className={phone}><ParentPhone key={round} view={guardian.data} clock={demo.data.clock} /></div>
          </section>
        </div>
      )}
    </main>
  );
}
