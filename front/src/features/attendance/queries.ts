import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { cancelAlert, getDemoStatus, getGuardianView, getRegister, moveClock, resetDemo, saveRegister, sendAlert, sendExplanation, skipWait } from '../../api/register';
import type { Explanation, RegisterUpdate } from '../../api/schemas';

const pollMs = 1000;
const keys = { register: ['register'], guardian: ['guardian'], demo: ['demo'] };

export const useRegisterQuery = (sessionId: number, online: boolean) =>
  useQuery({ queryKey: [...keys.register, sessionId], queryFn: () => getRegister(sessionId), refetchInterval: online ? pollMs : false, enabled: (query) => online || query.state.data === undefined });

export function useSaveRegister(sessionId: number) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (update: RegisterUpdate) => saveRegister(sessionId, update),
    // One at a time, in the order the coach tapped.
    scope: { id: 'register' },
    onSuccess: async (register) => {
      await client.cancelQueries({ queryKey: keys.register });
      client.setQueryData([...keys.register, sessionId], register);
      void client.invalidateQueries({ queryKey: keys.guardian });
      void client.invalidateQueries({ queryKey: keys.demo });
    },
  });
}

export const useGuardianQuery = (playerId: number) => useQuery({ queryKey: [...keys.guardian, playerId], queryFn: () => getGuardianView(playerId), refetchInterval: pollMs });

export function useGuardianActions(playerId: number) {
  const client = useQueryClient();
  const onSuccess = () => client.invalidateQueries({ predicate: (query) => query.queryKey[0] !== keys.demo[0] });
  return {
    alert: useMutation({ mutationFn: () => sendAlert(playerId), onSuccess }),
    cancel: useMutation({ mutationFn: () => cancelAlert(playerId), onSuccess }),
    explain: useMutation({ mutationFn: (explanation: Explanation) => sendExplanation(playerId, explanation), onSuccess }),
  };
}

export const useDemoQuery = () => useQuery({ queryKey: keys.demo, queryFn: getDemoStatus, refetchInterval: pollMs });

export function useDemoActions() {
  const client = useQueryClient();
  const onSuccess = () => client.invalidateQueries();
  return {
    moveClock: useMutation({ mutationFn: moveClock, onSuccess }),
    skipWait: useMutation({ mutationFn: skipWait, onSuccess }),
    reset: useMutation({ mutationFn: resetDemo, onSuccess: () => { void client.resetQueries(); } }),
  };
}
