import dotenv from 'dotenv';
dotenv.config();

import { initApp } from './app';

const start = async () => {
  const server = await initApp();
  await server.start();
  console.log(`Server running at ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.error('UnhandledRejection', err);
  process.exit(1);
});

start();