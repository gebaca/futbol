import axios from 'axios';
import { mockAdapter } from './mock/adapter';

const baseURL: string | undefined = import.meta.env.VITE_API_URL;

/** Set VITE_API_URL to use a real backend. Without it, the demo answers from mock data in this browser. */
export const api = axios.create(baseURL ? { baseURL } : { baseURL: '/api/v1', adapter: mockAdapter });
