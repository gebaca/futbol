import { api } from './client';
import { demoSchema, guardianSchema, registerSchema, type DemoStatus, type Explanation, type GuardianView, type Register, type RegisterUpdate } from './schemas';

export const getRegister = async (sessionId: number): Promise<Register> => registerSchema.parse((await api.get(`/sessions/${sessionId}/register`)).data);
export const saveRegister = async (sessionId: number, update: RegisterUpdate): Promise<Register> => registerSchema.parse((await api.put(`/sessions/${sessionId}/register`, update)).data);

export const getGuardianView = async (playerId: number): Promise<GuardianView> => guardianSchema.parse((await api.get(`/guardian/players/${playerId}`)).data);
export const sendAlert = async (playerId: number): Promise<GuardianView> => guardianSchema.parse((await api.post(`/guardian/players/${playerId}/alert`)).data);
export const cancelAlert = async (playerId: number): Promise<GuardianView> => guardianSchema.parse((await api.delete(`/guardian/players/${playerId}/alert`)).data);
export const sendExplanation = async (playerId: number, explanation: Explanation): Promise<GuardianView> => guardianSchema.parse((await api.post(`/guardian/players/${playerId}/explanation`, explanation)).data);

// Demo controls. A real backend has no such routes.
export const getDemoStatus = async (): Promise<DemoStatus> => demoSchema.parse((await api.get('/demo')).data);
export const moveClock = async (): Promise<DemoStatus> => demoSchema.parse((await api.post('/demo/clock')).data);
export const skipWait = async (): Promise<DemoStatus> => demoSchema.parse((await api.post('/demo/skip-wait')).data);
export const resetDemo = async (): Promise<DemoStatus> => demoSchema.parse((await api.post('/demo/reset')).data);
