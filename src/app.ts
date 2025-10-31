import Hapi from '@hapi/hapi';
import { endorseRoutes } from './interface/routes/endorse.routes';

export const initApp = async (): Promise<Hapi.Server> => {
  const server = Hapi.server({
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
    host: '0.0.0.0',
    routes: { cors: true }
  });

  server.route(endorseRoutes);

  return server;
};