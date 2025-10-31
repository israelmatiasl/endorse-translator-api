
import { ServerRoute } from '@hapi/hapi';
import { Request, ResponseToolkit } from '@hapi/hapi';
import { EndorseController } from '../controllers/endorse.controller';

const controller = new EndorseController();

export const endorseRoutes: ServerRoute[] = [
  {
    method: 'POST',
    path: '/endorse/translate',
    handler: async (request: Request, h: ResponseToolkit) => controller.translate(request, h)
  }
];