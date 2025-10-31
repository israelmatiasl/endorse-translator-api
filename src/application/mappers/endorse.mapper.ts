import { EndorseInputDTO } from '../dtos/endorse.dto';
import { TemplateConfig } from '../../domain/value-objects/template-config';
import { EndorseEntity } from '../../domain/entities/endorse.entity';

export class EndorseMapper {
  toCore(entity: EndorseEntity, template: TemplateConfig) {
    const dynamicData = (template.dynamicDataOrder || []).map((etiqueta) => ({
      etiqueta,
      value: this.resolveValue(etiqueta, entity, template)
    }));

    const core = {
      policyNumber: entity.policyNumber,
      idEnvio: entity.idEnvio,
      financialPlansEntity: { description: entity.frecuencia || '' },
      currency: { description: entity.moneda || '' },
      productEntity: { description: entity.producto || '' },
      eventEntity: {
        description: template.eventDescription || 'SolicitarEndoso',
        dynamicData
      },
      eventAppliedEntities: template.eventAppliedEntities || [],
      riskUnitEntities: template.riskUnitEntities || [
        {
          insuranceObjectEntities: [
            {
              insuranceObjectNumber: '1',
              coverageEntities: [],
              participationEntities: []
            }
          ],
          plansEntity: { description: entity.plan || '' },
          riskUnitNumber: '1'
        }
      ],
      participationEntities: []
    };

    return core;
  }

  private resolveValue(etiqueta: string, entity: EndorseEntity, template: TemplateConfig): string {
    const mapKeys: Record<string, string> = {
      ProductosVida: 'producto',
      NombreUsuario: 'usuario',
      NumeroPolizaEndoso: 'policyNumber',
      TipoEndosoPol: 'tipoEndoso',
      ResponsableAtencion: 'responsableAtencion',
      EndosoModifPrima: 'endosoModifPrima',
      InicioVigenciaEndoso: 'fechaInicioVigencia',
      TipoVigenciaEndoso: 'tipoVigenciaEndoso',
      EndososSimplesSACRumbo: 'endososSimplesCodigo',
      FechaSolicitud: 'fechaSolicitud',
      FechaCliente: 'fechaCliente',
      FechaEfectiva: 'fechaEfectiva'
    };

    // 1) mapeo directo
    const mapped = mapKeys[etiqueta];
    if (mapped && (entity as any)[mapped] !== undefined && (entity as any)[mapped] !== null) {
      return String((entity as any)[mapped]);
    }

    // 2) intentar etiqueta exacta en la entidad
    if ((entity as any)[etiqueta] !== undefined && (entity as any)[etiqueta] !== null) {
      return String((entity as any)[etiqueta]);
    }

    // 3) default en la plantilla (chequear etiqueta o su normalized form)
    if (template.defaultValues && template.defaultValues[etiqueta] !== undefined) {
      return template.defaultValues[etiqueta];
    }
    const norm = etiqueta.replace(/\s+/g, '');
    if (template.defaultValues && template.defaultValues[norm] !== undefined) {
      return template.defaultValues[norm];
    }

    // 4) reglas simples
    if (etiqueta === 'TipoEndosoPol' && entity.tipoEndoso) {
      if (String(entity.tipoEndoso).toLowerCase().includes('cambio')) return 'Endoso Simple';
    }

    // fallback
    return '';
  }
}