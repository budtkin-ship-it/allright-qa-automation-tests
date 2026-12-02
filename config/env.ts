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

  if (!url || (url.protocol !== 'https:' && url.protocol !== 'http:')) {
    throw new Error(`${name} must be a valid HTTP or HTTPS URL.`);
  }

  return value;
}

export const env = {
  uiBaseUrl: readBaseUrl('UI_BASE_URL', 'https://www.saucedemo.com'),
  apiBaseUrl: readBaseUrl('API_BASE_URL', 'https://restful-booker.herokuapp.com'),
  isCI: process.env.CI === 'true',
};
