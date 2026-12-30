import { AxiosError, type AxiosAdapter, type AxiosResponse } from 'axios';
import { handle } from './server';

/** Answers Axios requests in the browser, so the screens call the API exactly as they would a real one. */
export const mockAdapter: AxiosAdapter = async (config) => {
  await new Promise((resolve) => setTimeout(resolve, 150));
  const body: unknown = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
  const { status, data } = handle((config.method ?? 'get').toLowerCase(), config.url ?? '', body);
  const response: AxiosResponse = { data, status, statusText: '', headers: {}, config };
  if (status >= 400) throw new AxiosError(`Mock server answered ${status}`, AxiosError.ERR_BAD_REQUEST, config, undefined, response);
  return response;
};
