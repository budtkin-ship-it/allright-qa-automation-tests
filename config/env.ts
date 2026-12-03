import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';

const envFile = resolve(__dirname, '../.env');
if (existsSync(envFile)) {
  loadEnvFile(envFile);
}

function readBaseUrl(name: string, defaultValue: string): string {
  const value = process.env[name] ?? defaultValue;
  const url = URL.parse(value);

  if (!url) {
    throw new Error(`${name} must be a valid HTTP or HTTPS URL.`);
  }

  const isHttp = url.protocol === 'http:';
  const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol !== 'https:' && !(isHttp && isLocalHost)) {
    throw new Error(isHttp
      ? `${name} must use HTTPS unless the host is localhost, 127.0.0.1, or ::1.`
      : `${name} must be a valid HTTP or HTTPS URL.`);
  }

  if (url.username || url.password) {
    throw new Error(`${name} must not contain a username or password.`);
  }

  return value;
}

export const env = {
  uiBaseUrl: readBaseUrl('UI_BASE_URL', 'https://www.saucedemo.com'),
  apiBaseUrl: readBaseUrl('API_BASE_URL', 'https://restful-booker.herokuapp.com'),
  isCI: process.env.CI === 'true',
};
