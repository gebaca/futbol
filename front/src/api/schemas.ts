import { z } from 'zod';

const statusSchema = z.enum(['unrecorded', 'present', 'absent', 'late', 'justified']);
const markSchema = z.object({ status: statusSchema, at: z.string() });
const portraitSchema = z.object({ skin: z.string(), hair: z.string(), cut: z.string() });
const playerSchema = z.object({ id: z.number(), number: z.number(), name: z.string(), portrait: portraitSchema.optional() });
const sessionSchema = z.object({ id: z.number(), team: z.string(), academy: z.string(), start: z.string(), end: z.string(), noticeAt: z.string() });

const noticeKindSchema = z.enum(['absent', 'late', 'present']);
const noticeSchema = z.object({
  kind: noticeKindSchema,
  sentAt: z.string(),
  recordedAt: z.string(),
  /** The first message went out late, because the coach had no connection. */
  delayed: z.boolean(),
  previous: z.object({ kind: noticeKindSchema, sentAt: z.string() }).nullable(),
});
const pendingSchema = z.object({ kind: noticeKindSchema, dueAt: z.number() });
const explanationSchema = z.object({ reason: z.string(), note: z.string() });
const alertSchema = z.object({
  id: z.number(),
  playerId: z.number(),
  /** "opened" means only that the coach opened it, never that they are looking. */
  step: z.enum(['sent', 'opened', 'here', 'missing']),
  sentAt: z.string(),
  openedAt: z.string().nullable(),
  answeredAt: z.string().nullable(),
});

const byPlayer = <T extends z.ZodType>(value: T) => z.record(z.string(), value.optional());

export const registerSchema = z.object({
  session: sessionSchema,
  players: z.array(playerSchema),
  rev: z.number(),
  marks: z.record(z.string(), markSchema),
  notices: byPlayer(noticeSchema),
  pending: byPlayer(pendingSchema),
  explanations: byPlayer(explanationSchema),
  alert: alertSchema.nullable(),
});

/** One child only. A guardian never receives another player's data. */
export const guardianSchema = z.object({
  session: sessionSchema,
  player: playerSchema.pick({ id: true, number: true, name: true }),
  notice: noticeSchema.nullable(),
  justified: z.boolean(),
  explanation: explanationSchema.nullable(),
  alert: alertSchema.nullable(),
});

export const demoSchema = z.object({ clock: z.string(), waiting: z.boolean() });

export type Mark = z.infer<typeof markSchema>;
export type Marks = Record<string, Mark>;
export type Player = z.infer<typeof playerSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type Notice = z.infer<typeof noticeSchema>;
export type NoticeKind = z.infer<typeof noticeKindSchema>;
export type Alert = z.infer<typeof alertSchema>;
export type Explanation = z.infer<typeof explanationSchema>;
export type Register = z.infer<typeof registerSchema>;
export type GuardianView = z.infer<typeof guardianSchema>;
export type DemoStatus = z.infer<typeof demoSchema>;

/** The coach's whole register, so a phone that was offline can send everything at once. */
export interface RegisterUpdate {
  rev: number;
  marks: Marks;
  alert: { id: number; step: 'opened' | 'here' | 'missing' } | null;
}
