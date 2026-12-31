import { useState, type ReactNode } from 'react';
import { Button, Choice, ExerciseDrawing, ExerciseRow, FilterChips, FindPlayer, FoldedSection, Icon, IconButton, Panel, ParentMessage, PlayerRow, PlayerTile, ScreenHeader, SelectField, StatusLabel, Stepper, SyncBar, TextField, UrgentAlert } from '../components';
import type { Drawing, Status } from '../components/types';
import { tr } from '../lang';
import { colours, motions, sizes, spaces, textStyles, tokenValue } from './tokens';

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

function TokenList({ items }: { items: { name: string; usage: string }[] }) {
  return (
    <ul className="mt-7 grid gap-x-8 gap-y-4 md:grid-cols-2">
      {items.map(({ name, usage }) => (
        <li key={name}><span className="type-control block">{name} <code className="font-normal">{tokenValue(name)}</code></span><span className="block text-base">{usage}</span></li>
      ))}
    </ul>
  );
}

const sections = [
  { id: 'components', name: tr('Components', 'Componentes') },
  { id: 'colours', name: tr('Colours', 'Colores') },
  { id: 'text-styles', name: tr('Text styles', 'Estilos de texto') },
  { id: 'spacing', name: tr('Spacing and sizes', 'Espacios y tamaños') },
  { id: 'motion', name: tr('Motion', 'Movimiento') },
];

/** Open when the page loads. The browser handles the keyboard and screen readers. */
function Section({ id, name, children }: { id: string; name: string; children: ReactNode }) {
  return (
    <details open id={id} className="group mt-8 border-t-2 border-ink">
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <h2 className="text-3xl font-extrabold">{name}</h2>
        <span className="flex-none transition-[rotate] duration-(--motion-change) ease-(--motion-ease) group-open:rotate-180 motion-reduce:transition-none"><Icon name="expand" size={30} /></span>
      </summary>
      <div className="ac-page pt-3 pb-6">{children}</div>
    </details>
  );
}

/** A link to a closed section opens it first. */
const openSection = (id: string) => {
  const section = document.getElementById(id);
  if (section instanceof HTMLDetailsElement) section.open = true;
};

export function DesignSystemPage() {
  const [outdoor, setOutdoor] = useState(false);
  const [tags, setTags] = useState(['Rondos']);
  const [title, setTitle] = useState('');
  const [age, setAge] = useState('U10');
  const [minutes, setMinutes] = useState(15);

  return (
    <main className="ac-page mx-auto max-w-6xl px-5 pt-6 pb-16 lg:px-6">
      <h1 tabIndex={-1} className="text-4xl leading-none font-extrabold">{tr('Design system', 'Sistema de diseño')}</h1>
      <p className="mt-3 max-w-[60ch] text-lg">{tr('The same styles and components the demo uses. Change a value in', 'Los mismos estilos y componentes que usa la demo. Cambia un valor en')} <code>src/styles/tokens.css</code> {tr('and both pages follow.', 'y cambian las dos páginas.')}</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <IconButton icon="sun" label={tr('Outdoor theme', 'Tema exterior')} pressed={outdoor} onClick={() => setOutdoor(!outdoor)} />
        <span className="type-control">{outdoor ? tr('Outdoor theme, for direct sunlight', 'Tema exterior, para sol directo') : tr('Pitch theme', 'Tema de campo')}</span>
      </div>

      <nav aria-label={tr('Sections', 'Secciones')} className="mt-5 flex flex-wrap gap-x-6">
        {sections.map(({ id, name }) => <a key={id} href={`#${id}`} onClick={() => openSection(id)} className="type-control flex min-h-12 items-center underline underline-offset-4">{name}</a>)}
      </nav>

      <div data-theme={outdoor ? 'outdoor' : undefined}>
        <Section {...sections[0]}>
        <div className="grid items-start gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          <Example name={tr('Player tile, shirts', 'Ficha de jugador, camisetas')} ground="bg-pitch-ground p-3">
            <div className="grid grid-cols-3 gap-2">{statuses.map((status, i) => <PlayerTile key={status} name={names[i]} number={i + 1} status={status} showStatus />)}</div>
          </Example>
          <Example name={tr('Player tile, faces', 'Ficha de jugador, caras')} ground="bg-pitch-ground p-3">
            <div className="grid grid-cols-3 gap-2">{statuses.map((status, i) => <PlayerTile key={status} view="face" name={names[i]} number={i + 1} status={status} showStatus />)}</div>
          </Example>
          <Example name={tr('Button and icon button', 'Botón y botón de icono')} ground="bg-surface p-4">
            <div className="flex flex-wrap gap-2.5">
              <Button>{tr('Cancel', 'Cancelar')}</Button>
              <Button variant="strong">{tr('Arrived', 'Ha llegado')}</Button>
              <Button variant="urgent">{tr('Dani is here', 'Dani está aquí')}</Button>
              <Button variant="plain" size="action" icon="undo" detail={tr('Dani absent', 'Dani ausente')} label={tr('Undo: Dani absent', 'Deshacer: Dani ausente')}>{tr('Undo', 'Deshacer')}</Button>
              <IconButton icon="search" label={tr('Search', 'Buscar')} />
            </div>
            <div className="mt-3 flex gap-2.5 bg-bar p-3"><Button variant="quiet">{tr('Undo', 'Deshacer')}</Button><Button variant="primary" grow>{tr('Mark the other 14 present', 'Marcar presentes a los otros 14')}</Button></div>
          </Example>
          <Example name={tr('Screen header', 'Cabecera de pantalla')}><ScreenHeader title={tr('Under-12 Blue', 'Sub-12 Azul')} detail={tr('Training 17:30', 'Entrenamiento 17:30')} onBack={nothing}><Button>{tr('Faces', 'Caras')}</Button></ScreenHeader></Example>
          <Example name={tr('Connection bar', 'Barra de conexión')}><div className="flex flex-col gap-1"><SyncBar state="offline" /><SyncBar state="syncing" /><SyncBar state="synced" /><SyncBar state="failed" onRetry={nothing} /></div></Example>
          <Example name={tr('Status label', 'Etiqueta de estado')} ground="bg-surface p-4"><div className="flex flex-wrap gap-4">{statuses.map((status) => <StatusLabel key={status} status={status} />)}</div></Example>
          <Example name={tr('Panel and player row', 'Panel y fila de jugador')}>
            <Panel title={tr('1 player missing', 'Falta 1 jugador')} summary={tr('14 present, 1 late, 1 absent', '14 presentes, 1 tarde, 1 ausente')}>
              <PlayerRow name="Dani Roca" detail={tr('Parent told at 17:45', 'Familia avisada a las 17:45')}><Button variant="strong">{tr('Arrived', 'Ha llegado')}</Button></PlayerRow>
              <PlayerRow name="Iker Navarro" detail={tr('Arrived 17:48, parent told', 'Llegada a las 17:48, familia avisada')}><StatusLabel status="late" /></PlayerRow>
            </Panel>
          </Example>
          <Example name={tr('Choice', 'Opción')}><Panel tone="surface" title={tr('Dani Roca, number 4', 'Dani Roca, número 4')}><div className="flex flex-col gap-2"><Choice status="present" detail={tr('Sends the parent a correction', 'Envía una corrección a la familia')} /><Choice status="late" detail={tr('Tells the parent they arrived at 17:48', 'Avisa a la familia de la llegada a las 17:48')} /><Choice status="absent" selected /></div></Panel></Example>
          <Example name={tr('Urgent alert', 'Alerta urgente')}><UrgentAlert name="Dani Roca" firstName="Dani" detail={tr('Sent 17:48. The academy has this alert too.', 'Enviada a las 17:48. La academia también la tiene.')} onHere={nothing} onNotHere={nothing} /></Example>
          <Example name={tr('Find player', 'Buscar a un jugador')} ground="bg-attention px-4 py-2"><FindPlayer name="Dani Roca" firstName="Dani" onCall={nothing} onHere={nothing} /></Example>
          <Example name={tr('Parent message', 'Mensaje a la familia')}>
            <ParentMessage status="absent" number={4} title={tr('Dani is marked absent', 'Dani consta como ausente')} text={tr('The coach took the register and Dani was not there.', 'El entrenador ha pasado lista y Dani no estaba.')} facts={[[tr('Marked absent', 'Ausencia marcada'), '17:36'], [tr('Sent to you', 'Enviado'), '17:45']]} academy={tr('Vallverd Academy', 'Academia Vallverd')} question={tr('Did you expect this?', '¿Lo esperabas?')}>
              <Button size="action">{tr('Explain absence', 'Explicar la ausencia')}</Button>
              <Button variant="strong" size="action">{tr('Dani should be there', 'Dani tendría que estar ahí')}</Button>
            </ParentMessage>
          </Example>
          <Example name={tr('Filter chips', 'Filtros')} ground="bg-surface p-4"><FilterChips label={tr('Type', 'Tipo')} items={['Rondos', tr('Possession', 'Posesión'), tr('Pressing', 'Presión')]} selected={tags} onPick={(tag) => setTags(tags.includes(tag) ? tags.filter((one) => one !== tag) : [...tags, tag])} /></Example>
          <Example name={tr('Text field, select and stepper', 'Campo de texto, selector y contador')} ground="bg-surface p-4">
            <div className="flex flex-col gap-4">
              <TextField label={tr('Title', 'Título')} value={title} onChange={setTitle} error={title ? undefined : tr('Add a title to save this', 'Añade un título para guardarlo')} />
              <SelectField label={tr('Youngest age', 'Edad mínima')} value={age} onChange={setAge} options={['U8', 'U10', 'U12'].map((value) => ({ value, text: tr(value, value.replace('U', 'Sub-')) }))} />
              <Stepper label={tr('Time', 'Tiempo')} value={`${minutes} min`} onLess={() => setMinutes(Math.max(5, minutes - 5))} onMore={() => setMinutes(minutes + 5)} />
            </div>
          </Example>
          <Example name={tr('Folded section', 'Sección plegada')} ground="bg-surface px-4"><FoldedSection name={tr('Players', 'Jugadores')} summary={tr('8 to 14 players, U10 to U14', 'De 8 a 14 jugadores, de sub-10 a sub-14')} onOpen={nothing} /></Example>
          <Example name={tr('Exercise drawing', 'Dibujo de ejercicio')}><ExerciseDrawing drawing={rondo} description={tr('Four players around a square pass the ball past two defenders in the middle.', 'Cuatro jugadores en un cuadrado se pasan el balón evitando a dos defensas en el centro.')} /></Example>
          <Example name={tr('Exercise row', 'Fila de ejercicio')} ground="bg-surface px-4"><ExerciseRow title={tr('Basic 4v2 rondo', 'Rondo básico 4 contra 2')} category={tr('Team play', 'Juego colectivo')} type="Rondos" minutes={15} fit={tr('Fits 14 players', 'Encaja con 14 jugadores')} drawing={rondo} /><ExerciseRow title={tr('Quick feet ladder', 'Escalera de pies rápidos')} category={tr('Physical', 'Físico')} type={tr('Agility', 'Agilidad')} minutes={10} /></Example>
        </div>
        </Section>

        <Section {...sections[1]}>
        <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
          {colours.map(({ name, usage }) => (
            <li key={name} className="flex gap-4">
              <span className="size-14 flex-none border border-ink/40" style={{ background: `var(--${name})` }} />
              <span className="min-w-0"><span className="type-control block">{name} <code className="font-normal">{tokenValue(name, outdoor)}</code></span><span className="block text-base">{usage}</span></span>
            </li>
          ))}
        </ul>
        </Section>

        <Section {...sections[2]}>
        <ul className="flex flex-col gap-5">
          {textStyles.map(({ name, usage, sample }) => (
            <li key={name}><span className={`${name} block`}>{sample}</span><span className="block text-base"><b>{name}</b>: {usage}</span></li>
          ))}
        </ul>
        </Section>

        <Section {...sections[3]}>
        <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {spaces.map((name) => (
            <li key={name} className="flex items-center gap-4">
              <span className="w-5 flex-none"><span className="block h-5 bg-ink" style={{ width: `var(--${name})` }} /></span>
              <span className="type-control">{name} <code className="font-normal">{tokenValue(name)}</code></span>
            </li>
          ))}
        </ul>
        <TokenList items={sizes} />
        </Section>

        <Section {...sections[4]}>
        <p className="max-w-[60ch] text-lg">{tr('Motion confirms a tap or shows what changed. It never delays a second tap. With reduced motion on, things fade and nothing moves.', 'El movimiento confirma un toque o muestra qué ha cambiado. Nunca retrasa un segundo toque. Con el movimiento reducido activado, todo se funde y nada se desplaza.')}</p>
        <TokenList items={motions} />
        </Section>
      </div>
    </main>
  );
}
