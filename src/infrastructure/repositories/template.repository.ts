import { TemplateRepositoryInterface } from '../../domain/repositories/template-repository.interface';
import { TemplateConfig } from '../../domain/value-objects/template-config';
import { TemplateModel } from '../models/template.model';

export class TemplateRepository implements TemplateRepositoryInterface {
  async getTemplateByProductAndType(product: string, tipoEndoso: string): Promise<TemplateConfig> {
    return TemplateModel.findByProductAndType(product, tipoEndoso);
  }
}