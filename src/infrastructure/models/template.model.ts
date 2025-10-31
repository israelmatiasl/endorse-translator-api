import { TemplateConfig } from '../../domain/value-objects/template-config';

export class TemplateModel {
  static async findByProductAndType(product: string, tipoEndoso: string): Promise<TemplateConfig> {
    return TemplateConfig.example();
  }
}