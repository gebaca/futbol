import { useState, type ReactNode } from 'react';
import { Button, Choice, ExerciseDrawing, ExerciseRow, FilterChips, FindPlayer, FoldedSection, IconButton, Panel, ParentMessage, PlayerRow, PlayerTile, ScreenHeader, SelectField, StatusLabel, Stepper, SyncBar, TextField, UrgentAlert } from '../components';
import type { Drawing, Status } from '../components/types';
import { colours, textStyles } from './tokens';

const statuses: Status[] = ['unrecorded', 'present', 'absent', 'late', 'justified'];
const names = ['Adrián Soler', 'Bruno Vidal', 'Carla Pons', 'Dani Roca', 'Emma Ferrer'];
const rondo: Drawing = { white: [[30, 20], [90, 20], [30, 70], [90, 70]], black: [[52, 42], [68, 50]], ball: [37, 23], arrows: 'M40 20H78M74 17l4 3-4 3' };
const nothing = () => undefined;

function Example({ name, ground = 'bg-surface', children }: { name: string; ground?: string; children: ReactNode }) {
  return (
    <section aria-label={name} className="min-w-0">
      <h3 className="type-row-title mb-2">{name}</h3>
      <div className={`${ground} overflow-hidden`}>{children}</div>
    </section>
  );
}

export function DesignSystemPage() {
  const [outdoor, setOutdoor] = useState(false);
  const [tags, setTags] = useState(['Rondos']);
  const [title, setTitle] = useState('');
  const [age, setAge] = useState('U10');
  const [minutes, setMinutes] = useState(15);

  return (
    <main className="mx-auto max-w-6xl px-5 pt-6 pb-16 lg:px-6">
      <h1 className="text-4xl leading-none font-extrabold">Design system</h1>
      <p className="mt-3 max-w-[60ch] text-lg">The same styles and components the demo uses. Change a value in <code>src/styles/tokens.css</code> and both pages follow.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <IconButton icon="sun" label="Outdoor theme" pressed={outdoor} onClick={() => setOutdoor(!outdoor)} />
        <span className="type-control">{outdoor ? 'Outdoor theme, for direct sunlight' : 'Pitch theme'}</span>
      </div>

      <div data-theme={outdoor ? 'outdoor' : undefined}>
        <h2 className="mt-12 mb-5 text-3xl font-extrabold">Components</h2>
        <div className="grid items-start gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <Example name="Player tile, shirts" ground="bg-pitch-ground p-3">
            <div className="grid grid-cols-3 gap-2">{statuses.map((status, i) => <PlayerTile key={status} name={names[i]} number={i + 1} status={status} showStatus />)}</div>
          </Example>
          <Example name="Player tile, faces" ground="bg-pitch-ground p-3">
            <div className="grid grid-cols-3 gap-2">{statuses.map((status, i) => <PlayerTile key={status} view="face" name={names[i]} number={i + 1} status={status} showStatus />)}</div>
          </Example>
          <Example name="Button and icon button" ground="bg-surface p-4">
            <div className="flex flex-wrap gap-2.5">
              <Button>Cancel</Button>
              <Button variant="strong">Arrived</Button>
              <Button variant="urgent">Dani is here</Button>
              <Button variant="plain" size="action" icon="undo" detail="Dani absent" label="Undo: Dani absent">Undo</Button>
              <IconButton icon="search" label="Search" />
            </div>
            <div className="mt-3 flex gap-2.5 bg-bar p-3"><Button variant="quiet">Undo</Button><Button variant="primary" grow>Mark the other 14 present</Button></div>
          </Example>
          <Example name="Screen header"><ScreenHeader title="Under-12 Blue" detail="Training 17:30" onBack={nothing}><Button>Faces</Button></ScreenHeader></Example>
          <Example name="Connection bar"><div className="flex flex-col gap-1"><SyncBar state="offline" /><SyncBar state="syncing" /><SyncBar state="synced" /><SyncBar state="failed" onRetry={nothing} /></div></Example>
          <Example name="Status label" ground="bg-surface p-4"><div className="flex flex-wrap gap-4">{statuses.map((status) => <StatusLabel key={status} status={status} />)}</div></Example>
          <Example name="Panel and player row">
            <Panel title="1 player missing" summary="14 present, 1 late, 1 absent">
              <PlayerRow name="Dani Roca" detail="Parent told at 17:45"><Button variant="strong">Arrived</Button></PlayerRow>
              <PlayerRow name="Iker Navarro" detail="Arrived 17:48, parent told"><StatusLabel status="late" /></PlayerRow>
            </Panel>
          </Example>
          <Example name="Choice"><Panel tone="surface" title="Dani Roca, number 4"><div className="flex flex-col gap-2"><Choice status="present" detail="Sends the parent a correction" /><Choice status="late" detail="Tells the parent they arrived at 17:48" /><Choice status="absent" selected /></div></Panel></Example>
          <Example name="Urgent alert"><UrgentAlert name="Dani Roca" firstName="Dani" detail="Sent 17:48. The academy has this alert too." onHere={nothing} onNotHere={nothing} /></Example>
          <Example name="Find player" ground="bg-attention px-4 py-2"><FindPlayer name="Dani Roca" firstName="Dani" onCall={nothing} onHere={nothing} /></Example>
          <Example name="Parent message">
            <ParentMessage status="absent" number={4} title="Dani is marked absent" text="The coach took the register and Dani was not there." facts={[['Marked absent', '17:36'], ['Sent to you', '17:45']]} academy="Vallverd Academy" question="Did you expect this?">
              <Button size="action">Explain absence</Button>
              <Button variant="strong" size="action">Dani should be there</Button>
            </ParentMessage>
          </Example>
          <Example name="Filter chips" ground="bg-surface p-4"><FilterChips label="Type" items={['Rondos', 'Possession', 'Pressing']} selected={tags} onPick={(tag) => setTags(tags.includes(tag) ? tags.filter((one) => one !== tag) : [...tags, tag])} /></Example>
          <Example name="Text field, select and stepper" ground="bg-surface p-4">
            <div className="flex flex-col gap-4">
              <TextField label="Title" value={title} onChange={setTitle} error={title ? undefined : 'Add a title to save this'} />
              <SelectField label="Youngest age" value={age} onChange={setAge} options={['U8', 'U10', 'U12'].map((value) => ({ value, text: value }))} />
              <Stepper label="Time" value={`${minutes} min`} onLess={() => setMinutes(Math.max(5, minutes - 5))} onMore={() => setMinutes(minutes + 5)} />
            </div>
          </Example>
          <Example name="Folded section" ground="bg-surface px-4"><FoldedSection name="Players" summary="8 to 14 players, U10 to U14" onOpen={nothing} /></Example>
          <Example name="Exercise drawing"><ExerciseDrawing drawing={rondo} description="Four players around a square pass the ball past two defenders in the middle." /></Example>
          <Example name="Exercise row" ground="bg-surface px-4"><ExerciseRow title="Basic 4v2 rondo" category="Team play" type="Rondos" minutes={15} fit="Fits 14 players" drawing={rondo} /><ExerciseRow title="Quick feet ladder" category="Physical" type="Agility" minutes={10} /></Example>
        </div>

        <h2 className="mt-14 mb-5 text-3xl font-extrabold">Colours</h2>
        <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {colours.map(({ name, usage }) => (
            <li key={name} className="flex gap-4">
              <span className="size-14 flex-none border border-ink/40" style={{ background: `var(--${name})` }} />
              <span className="min-w-0"><span className="type-control block">{name}</span><span className="block text-base">{usage}</span></span>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 mb-5 text-3xl font-extrabold">Text styles</h2>
        <ul className="flex flex-col gap-5">
          {textStyles.map(({ name, usage, sample }) => (
            <li key={name}><span className={`${name} block`}>{sample}</span><span className="block text-base"><b>{name}</b>: {usage}</span></li>
          ))}
        </ul>
      </div>
    </main>
  );
}
