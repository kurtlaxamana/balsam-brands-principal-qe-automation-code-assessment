import dotenv from 'dotenv';
dotenv.config();

const config = {
  BASE_URL: process.env.BASE_URL || 'https://www.balsamhill.com/',
  BROWSER: process.env.BROWSER || 'chromium',
  HEADLESS: process.env.HEADLESS !== 'true',
  TIMEOUT: parseInt(process.env.TIMEOUT) || 30000,
};

export default config;