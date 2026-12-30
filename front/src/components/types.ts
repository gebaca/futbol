export type Status = 'unrecorded' | 'present' | 'absent' | 'late' | 'justified';

export const statusWords: Record<Status, string> = {
  unrecorded: 'Not recorded',
  present: 'Present',
  absent: 'Absent',
  late: 'Late',
  justified: 'Justified',
};

/** An invented, drawn portrait. The demo never uses photos of real children. */
export interface PortraitLook {
  skin: string;
  hair: string;
  cut: string;
}

/** Points are [x, y] on a pitch 120 wide and 90 high. */
export interface Drawing {
  white?: [number, number][];
  black?: [number, number][];
  jokers?: [number, number][];
  cones?: [number, number][];
  ball?: [number, number];
  /** SVG path for passes and runs. */
  arrows?: string;
}
