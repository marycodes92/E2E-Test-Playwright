const DEFAULT_BASE_URL = 'http://127.0.0.1:8080/parabank/';

/** Relative navigation only works if the base URL ends with a slash. */
const withTrailingSlash = (url: string) => (url.endsWith('/') ? url : `${url}/`);

export const BASE_URL = withTrailingSlash(process.env.BASE_URL || DEFAULT_BASE_URL);

/** Destructive setup (database reset) is only ever run against a local instance. */
export const IS_LOCAL = ['127.0.0.1', 'localhost'].includes(new URL(BASE_URL).hostname);
