import type { ReactNode, Ref } from 'react';
export type Status = 'unrecorded' | 'present' | 'absent' | 'late' | 'justified';
export type IconName = 'present' | 'absent' | 'late' | 'justified' | 'bell' | 'phone' | 'plus' | 'minus' | 'close' | 'search' | 'camera' | 'mic' | 'back' | 'undo' | 'sun' | 'offline' | 'syncing' | 'synced' | 'failed';
export interface ButtonProps { children: ReactNode; variant?: 'primary' | 'quiet' | 'outline' | 'strong' | 'urgent' | 'plain'; size?: 'control' | 'action'; icon?: IconName; /** Second line, such as what Undo will undo. */ detail?: string; /** Spoken name; must include the visible words. */ label?: string; /** Fill the row. */ grow?: boolean; onClick?: () => void }
export interface IconButtonProps { icon: IconName; label: string; /** Set for on/off buttons only. */ pressed?: boolean; plain?: boolean; onClick?: () => void }
export interface PlayerTileProps { name: string; number: number; status?: Status; /** Defaults to the first name. */ label?: string; view?: 'shirt' | 'face'; photo?: string; compact?: boolean; showStatus?: boolean; /** Spoken after the status. */ hint?: string; onClick?: () => void }
export interface PlayerRowProps { name: string; detail: string; photo?: string; /** One Button or StatusLabel. */ children?: ReactNode }
export interface StatusLabelProps { status: Status }
export interface SyncBarProps { state?: 'offline' | 'syncing' | 'synced' | 'failed'; onRetry?: () => void }
export interface ScreenHeaderProps { title: string; detail?: string; onBack?: () => void; backLabel?: string; /** Up to two controls. */ children?: ReactNode }
export interface ChoiceProps { status: 'justified' | 'present' | 'late' | 'absent'; selected?: boolean; /** What the parent will be told. */ detail?: string; onClick?: () => void }
export interface PanelProps { title: string; tone?: 'attention' | 'surface'; summary?: string; action?: ReactNode; titleRef?: Ref<HTMLHeadingElement>; children?: ReactNode }
export interface UrgentAlertProps { name: string; firstName: string; /** When it was sent, and who else can see it. */ detail: string; titleRef?: Ref<HTMLHeadingElement>; onHere: () => void; onNotHere: () => void }
export interface FindPlayerProps { name: string; firstName: string; calling?: boolean; onCall: () => void; onHere: () => void }
export interface ParentMessageProps { status: 'present' | 'absent' | 'late' | 'justified'; number: number; title: string; text: string; /** Label and value, in time order. */ facts?: [string, string][]; academy: string; question?: string; titleRef?: Ref<HTMLHeadingElement>; /** Up to two Buttons. */ children?: ReactNode }
export interface FilterChipsProps { /** Spoken name of the group. */ label: string; items: string[]; selected?: string[]; /** One sideways-scrolling row, inside 20px side padding. */ scroll?: boolean; onPick?: (item: string) => void }
export interface FieldProps { label: string; value: string; onChange: (value: string) => void; hint?: string; /** What to do, in words. Shown with an icon, never in red. */ error?: string }
export interface TextFieldProps extends FieldProps { multiline?: boolean; rows?: number; placeholder?: string; inputRef?: Ref<HTMLInputElement & HTMLTextAreaElement> }
export interface SelectFieldProps extends FieldProps { options: { value: string; text: string }[]; inputRef?: Ref<HTMLSelectElement> }
export interface StepperProps { label: string; /** With its unit, or "Not set". */ value: string; error?: string; onLess: () => void; onMore: () => void }
export interface FoldedSectionProps { name: string; summary: string; onOpen: () => void }
/** Points are [x, y] on a pitch 120 wide and 90 high. */
export interface Drawing { white?: [number, number][]; black?: [number, number][]; jokers?: [number, number][]; cones?: [number, number][]; ball?: [number, number]; /** SVG path for passes and runs. */ arrows?: string }
export type ExerciseDrawingProps = { drawing: Drawing; small: true } | { drawing: Drawing; small?: false; /** Read aloud in place of the drawing. */ description: string; names?: { white?: string; black?: string; joker?: string; cone?: string } }
export interface ExerciseRowProps { title: string; category: string; type: string; minutes: number; /** How it suits tonight's squad. */ fit?: string; /** "3 variants" or "Variant of ...". */ link?: string; drawing?: Drawing; onClick?: () => void }
