import type { Status } from './types';

const paths = {
  present: 'M5 12.5l4.5 4.5L19 7.5',
  absent: 'M6 6l12 12M18 6L6 18',
  late: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3.5 2',
  justified: 'M4 5h16v11h-8l-4 4v-4H4Z',
  bell: 'M6 10a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20.5h4',
  phone: 'M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M16 16l5 5',
  camera: 'M4 7h4l2-3h4l2 3h4v13H4ZM12 10a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3',
  back: 'M15 5l-7 7 7 7',
  expand: 'M6 9l6 6 6-6',
  undo: 'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',
  sun: 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8',
  offline: 'M4 4l16 16M7 18h10M8 9a5 5 0 0 0-1 9M11 7a5 5 0 0 1 6 5a3 3 0 0 1 2 5',
  syncing: 'M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5',
  synced: 'M5 12.5l4.5 4.5L19 7.5',
  failed: 'M12 4L2.5 20h19ZM12 10v4M12 17v.5',
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, weight = 2.4 }: { name: IconName; size?: number; weight?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round" className="flex-none">
      <path d={paths[name]} />
    </svg>
  );
}

/** A status icon drawn inside a shirt or badge. Not recorded has none. */
export function StatusMark({ status, transform, weight }: { status: Status; transform: string; weight: number }) {
  if (status === 'unrecorded') return null;
  return (
    <g key={status} transform={transform}>
      <path className="ac-s-mark" d={paths[status]} strokeWidth={weight} />
    </g>
  );
}
