import { EndorseInputDTO } from '../dtos/endorse.dto';
import { EndorseEntity } from '../../domain/entities/endorse.entity';
import { TemplateRepository } from '../../infrastructure/repositories/template.repository';
import { EndorseMapper } from '../mappers/endorse.mapper';
import { CoreIntegration } from '../../infrastructure/integrations/core.integration';
import { SnsPublisher } from '../../infrastructure/publishers/sns.publisher';

export class EndorseService {
  private templateRepo = new TemplateRepository();
  private mapper = new EndorseMapper();
  private integration = new CoreIntegration();
  private publisher = new SnsPublisher();

  async translate(input: EndorseInputDTO): Promise<any> {
    if (!input) throw new Error('Input is required');
    if (!input.producto) throw new Error('producto is required');
    if (!input.tipoEndoso) throw new Error('tipoEndoso is required');

    const entity = new EndorseEntity(input);

    // Obtener plantilla (puede venir de BD)
    const template = await this.templateRepo.getTemplateByProductAndType(entity.producto!, entity.tipoEndoso!);

    // Mapear
    const coreJson = this.mapper.toCore(entity, template);

    try {
      // await this.integration.sendToCore(coreJson);
      // await this.publisher.publish(coreJson);
    } catch (err) {
      console.warn('Integration/Publisher warning:', (err as any).message || err);
    }

    return coreJson;
  }
}