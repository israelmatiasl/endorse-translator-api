import { Request, ResponseToolkit } from '@hapi/hapi';
import { EndorseService } from '../../application/services/endorse.service';

export class EndorseController {
  private service = new EndorseService();

  async translate(request: Request, h: ResponseToolkit) {
    try {
      const payload = request.payload as any;
      const translated = await this.service.translate(payload);
      return h.response(translated).code(200);
    } catch (err: any) {
      console.error('Controller error:', err?.message || err);
      return h.response({ error: err?.message || 'Internal error' }).code(500);
    }
  }
}