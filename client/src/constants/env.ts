export const isProd = process.env.NODE_ENV === 'production';
export const isLocal = process.env.NODE_ENV === 'development';

export const showLogger = isLocal
  ? true
  : process.env.NEXT_PUBLIC_SHOW_LOGGER === 'true';

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const API_AUTH = `${SERVER_URL}${process.env.NEXT_PUBLIC_API_AUTH_URL}`;
const API_PROJECTS = `${SERVER_URL}${process.env.NEXT_PUBLIC_API_PROJECTS_URL}`;

export { API_AUTH, API_PROJECTS };
