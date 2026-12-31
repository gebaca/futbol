import { tr } from '../lang';
import type { Drawing } from './types';

type Kind = 'white' | 'black' | 'joker' | 'cone' | 'ball';

function Mark({ kind, x, y }: { kind: Kind; x: number; y: number }) {
  const white = 'var(--drawing-white)';
  const black = 'var(--drawing-black)';
  if (kind === 'cone') return <path d={`M${x - 3} ${y + 3}h6l-3-6z`} fill="none" stroke={white} strokeWidth="1.5" strokeLinejoin="round" />;
  if (kind === 'ball') return <circle cx={x} cy={y} r="2.2" fill={white} stroke={black} strokeWidth="1" />;
  if (kind === 'joker') return <circle cx={x} cy={y} r="5" fill="var(--drawing-ground)" stroke={white} strokeWidth="2" strokeDasharray="3 2" />;
  return <circle cx={x} cy={y} r="5" fill={kind === 'black' ? black : white} stroke={kind === 'black' ? white : 'none'} strokeWidth="1.5" />;
}

const points = (drawing: Drawing): [Exclude<Kind, 'ball'>, [number, number][]][] => [
  ['cone', drawing.cones ?? []],
  ['white', drawing.white ?? []],
  ['black', drawing.black ?? []],
  ['joker', drawing.jokers ?? []],
];

const defaultNames = { white: tr('With the ball', 'Con balón'), black: tr('Defenders', 'Defensas'), joker: tr('Joker', 'Comodín'), cone: tr('Cone', 'Cono') };

export type ExerciseDrawingProps =
  | { drawing: Drawing; small: true }
  | { drawing: Drawing; small?: false; /** Read aloud in place of the drawing. */ description: string; names?: Partial<typeof defaultNames> };

export function ExerciseDrawing(props: ExerciseDrawingProps) {
  const { drawing } = props;
  const art = (
    <>
      <path d="M4 4H116V86H4ZM60 4V86" fill="none" stroke="var(--drawing-line)" strokeWidth="1.5" />
      <path d={drawing.arrows ?? ''} fill="none" stroke="var(--drawing-white)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {points(drawing).flatMap(([kind, list]) => list.map(([x, y]) => <Mark key={`${kind}${x}-${y}`} kind={kind} x={x} y={y} />))}
      {drawing.ball && <Mark kind="ball" x={drawing.ball[0]} y={drawing.ball[1]} />}
    </>
  );
  if (props.small) return <svg className="ac-drawing" width="96" viewBox="0 0 120 90" aria-hidden="true">{art}</svg>;
  const names = { ...defaultNames, ...props.names };
  return (
    <div>
      <div className="bg-drawing-ground">
        <svg className="ac-drawing" data-wide="" viewBox="0 0 120 90" role="img" aria-label={props.description}>{art}</svg>
      </div>
      <div className="ac-key type-detail">
        {points(drawing).filter(([, list]) => list.length > 0).map(([kind]) => (
          <span key={kind}>
            <svg aria-hidden="true" width="18" height="18" viewBox={kind === 'cone' ? '4 4 8 8' : '1 1 14 14'}><Mark kind={kind} x={8} y={8} /></svg>
            {names[kind]}
          </span>
        ))}
      </div>
    </div>
  );
}

export interface ExerciseRowProps {
  title: string;
  category: string;
  type: string;
  minutes: number;
  /** How it suits tonight's squad. */
  fit?: string;
  /** "3 variants" or "Variant of ...". */
  link?: string;
  drawing?: Drawing;
  onClick?: () => void;
}

export function ExerciseRow({ title, category, type, minutes, fit, link, drawing, onClick }: ExerciseRowProps) {
  return (
    <button type="button" className="ac-exercise" onClick={onClick}>
      {drawing ? <ExerciseDrawing small drawing={drawing} /> : <span className="ac-no-drawing type-detail" aria-hidden="true">{category}</span>}
      <span className="ac-grow">
        <span className="type-row-title">{title}</span>
        <span className="type-detail">{type}, {minutes} min</span>
        {fit && <span className="type-detail">{fit}</span>}
        {link && <span className="type-detail">{link}</span>}
      </span>
    </button>
  );
}
