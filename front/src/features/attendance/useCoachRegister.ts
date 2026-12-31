import { useState } from 'react';
import { z } from 'zod';
import type { SyncState } from '../../components/Screen';
import { registerSchema, type Marks } from '../../api/schemas';
import { useRegisterQuery, useSaveRegister } from './queries';
import type { LocalRegister } from './register';
import { readStored, writeStored } from './storage';

const storageKey = 'academy-demo-coach';
const alertSchema = z.object({ id: z.number(), step: z.enum(['opened', 'here', 'missing']) }).nullable();
const localSchema = z.object({
  rev: z.number(),
  marks: registerSchema.shape.marks,
  alert: alertSchema,
  online: z.boolean(),
  history: z.array(z.object({ marks: registerSchema.shape.marks, alert: alertSchema, label: z.object({ action: z.enum(['unrecorded', 'present', 'absent', 'late', 'justified', 'notHere', 'fill']), who: z.string() }) })),
});

/** The coach's register: saved on this phone first, then sent when there is a connection. */
export function useCoachRegister(sessionId: number) {
  const [saved, setSaved] = useState<LocalRegister | null>(() => readStored(storageKey, localSchema));
  const query = useRegisterQuery(sessionId, saved?.online ?? true);
  const [tried, setTried] = useState(false);
  const { mutate, isError } = useSaveRegister(sessionId);

  const server = query.data;
  const start = (marks: Marks, rev: number, online = true): LocalRegister => ({ rev, marks, alert: null, history: [], online });
  const local = saved ?? (server ? start(server.marks, server.rev) : null);

  const keep = (next: LocalRegister) => {
    setSaved(next);
    writeStored(storageKey, next);
  };
  const send = ({ rev, marks, alert }: LocalRegister) => {
    setTried(true);
    mutate({ rev, marks, alert });
  };

  const update = (next: LocalRegister) => {
    keep(next);
    if (next.online) send(next);
  };

  const unsent = Boolean(local && server && local.rev > server.rev);
  const sync: SyncState = !local?.online ? 'offline' : !unsent ? 'synced' : isError || !tried ? 'failed' : 'syncing';

  return {
    local,
    server,
    sync,
    update,
    retry: () => local && send(local),
    setOnline: (online: boolean) => {
      if (!local) return;
      keep({ ...local, online });
      if (online && unsent) send(local);
    },
    /** Forget this phone's copy. The next answer from the server replaces it. */
    clear: () => {
      setSaved(null);
      writeStored(storageKey, null);
    },
  };
}

export type CoachRegister = ReturnType<typeof useCoachRegister>;
