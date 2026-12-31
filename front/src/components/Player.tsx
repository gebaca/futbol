import { useId, type CSSProperties, type ReactNode } from 'react';
import { tr } from '../lang';
import { Fade } from './Fade';
import { Icon, StatusMark } from './Icon';
import { statusWords, type PortraitLook, type Status } from './types';

const body = 'M27 5L6 15l7 19 9-4v39h34V30l9 4 7-19L51 5C47 13 31 13 27 5Z';
const initials = (name: string) => name.split(' ').map((word) => word[0]).slice(0, 2).join('');

function ShirtArt({ status, number, id }: { status: Status; number: number; id: string }) {
  return (
    <>
      <path className="ac-shirt" d={body} />
      {status === 'justified' && (
        <>
          <defs>
            <pattern id={id} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect className="ac-stripe" width="4.5" height="11" />
            </pattern>
          </defs>
          <path d={body} fill={`url(#${id})`} />
          <path className="ac-s-fill" d="M22 23h34v46H22Z" />
          <path className="ac-shirt ac-shirt-line" d={body} />
        </>
      )}
      <text className="ac-s-ink" x="39" y="44" textAnchor="middle" fontSize="25" fontWeight="800">{number}</text>
      <StatusMark status={status} transform="translate(30.5 48) scale(.7)" weight={3.4} />
    </>
  );
}

export function Shirt({ status, number, width }: { status: Status; number: number; width: number }) {
  return (
    <svg aria-hidden="true" className="ac-badge" data-status={status} viewBox="0 0 78 74" width={width}>
      <ShirtArt status={status} number={number} id={useId()} />
    </svg>
  );
}

/** Drawn on a 48 by 48 square. */
function PortraitArt({ look }: { look: PortraitLook }) {
  return (
    <>
      <path d="M6 48C7 37 16 35 24 35S41 37 42 48Z" fill="var(--pitch-green)" />
      <path d="M20 29h8v8c-2 3-6 3-8 0Z" fill={look.skin} />
      <ellipse cx="24" cy="22" rx="10" ry="12" fill={look.skin} />
      <path d={look.cut} fill={look.hair} />
    </>
  );
}

export interface PlayerTileProps {
  name: string;
  number: number;
  status?: Status;
  /** Defaults to the first name. */
  label?: string;
  view?: 'shirt' | 'face';
  portrait?: PortraitLook;
  size?: 'large' | 'medium' | 'small';
  /** Absent, Late and Justified always show their word. */
  showStatus?: boolean;
  /** Spoken after the status. */
  hint?: string;
  focusKey?: string;
  /** Milliseconds to wait before turning present, so a whole squad changes in a wave. */
  wave?: number;
  onClick?: () => void;
}

const artWidth = { large: 78, medium: 66, small: 58 };

export function PlayerTile({ name, number, status = 'unrecorded', label = name.split(' ')[0], view = 'shirt', portrait, size = 'large', showStatus, hint, focusKey, wave, onClick }: PlayerTileProps) {
  const id = useId();
  const long = label.split(/[ -]/).some((word) => word.length > 7);
  const text = long ? 'type-player-long' : size === 'large' ? 'type-player' : 'type-player-compact';
  return (
    <button type="button" className="ac-tile" style={wave ? { '--wave': `${wave}ms` } as CSSProperties : undefined} data-status={status} data-focus={focusKey} onClick={onClick} aria-label={`${name}, ${tr('number', 'número')} ${number}, ${statusWords[status]}${hint ? `. ${hint}` : ''}`}>
      <svg aria-hidden="true" viewBox="0 0 78 74" width={artWidth[size]}>
        {view === 'shirt' ? (
          <ShirtArt status={status} number={number} id={id} />
        ) : (
          <>
            <defs>
              <clipPath id={id}><circle cx="24" cy="24" r="23" /></clipPath>
            </defs>
            {status === 'absent' && <circle className="ac-halo" cx="39" cy="35" r="33.5" />}
            <circle className="ac-ring" cx="39" cy="35" r="30.5" />
            {portrait ? (
              <g transform="translate(9 5) scale(1.25)"><g clipPath={`url(#${id})`}><PortraitArt look={portrait} /></g></g>
            ) : (
              <text className="ac-ink" x="39" y="42.5" textAnchor="middle" fontSize="21" fontWeight="800">{initials(name)}</text>
            )}
            <circle className="ac-num-disc" cx="13" cy="59" r="12" />
            <text className="ac-ink" x="13" y="64" textAnchor="middle" fontSize="14" fontWeight="800">{number}</text>
            {status !== 'unrecorded' && <circle className="ac-badge-disc" cx="65" cy="59" r="12" />}
            <StatusMark status={status} transform="translate(57.2 51.2) scale(.65)" weight={3.6} />
          </>
        )}
      </svg>
      <span className={text}>{label}</span>
      {(status === 'absent' || status === 'late' || status === 'justified' || showStatus) && <span className="type-detail">{statusWords[status]}</span>}
    </button>
  );
}

export function StatusLabel({ status }: { status: Status }) {
  return (
    <span className="ac-status type-control">
      {status !== 'unrecorded' && <Icon name={status} />}
      {statusWords[status]}
    </span>
  );
}

export interface PlayerRowProps {
  name: string;
  detail: string;
  portrait?: PortraitLook;
  /** One Button or StatusLabel. */
  children?: ReactNode;
}

export function PlayerRow({ name, detail, portrait, children }: PlayerRowProps) {
  return (
    <div className="ac-row">
      <span className="ac-face type-control" aria-hidden="true">
        {portrait ? <svg viewBox="0 0 48 48" width="48"><PortraitArt look={portrait} /></svg> : initials(name)}
      </span>
      <div className="ac-grow">
        <div className="type-row-title">{name}</div>
        <div className="type-detail"><Fade>{detail}</Fade></div>
      </div>
      {children}
    </div>
  );
}
