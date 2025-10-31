import { TemplateConfig } from '../value-objects/template-config';

export interface TemplateRepositoryInterface {
  getTemplateByProductAndType(product: string, tipoEndoso: string): Promise<TemplateConfig>;
}