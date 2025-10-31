export type EventAppliedEntity = { description: string; orderEvent: number };

export class TemplateConfig {
  dynamicDataOrder: string[];
  defaultValues: Record<string, string>;
  eventAppliedEntities: EventAppliedEntity[];
  eventDescription?: string;
  riskUnitEntities?: any[];

  constructor(params?: {
    dynamicDataOrder?: string[];
    defaultValues?: Record<string, string>;
    eventAppliedEntities?: EventAppliedEntity[];
    eventDescription?: string;
    riskUnitEntities?: any[];
  }) {
    this.dynamicDataOrder = params?.dynamicDataOrder || [];
    this.defaultValues = params?.defaultValues || {};
    this.eventAppliedEntities = params?.eventAppliedEntities || [];
    this.eventDescription = params?.eventDescription;
    this.riskUnitEntities = params?.riskUnitEntities;
  }

  static example(): TemplateConfig {
    return new TemplateConfig({
      dynamicDataOrder: [
        'ProductosVida', 'NombreUsuario', 'NumeroPolizaEndoso', 'TipoEndosoPol',
        'ResponsableAtencion', 'EndosoModifPrima', 'InicioVigenciaEndoso',
        'TipoVigenciaEndoso', 'EndososSimplesSACRumbo', 'FechaSolicitud',
        'FechaCliente', 'FechaEfectiva'
      ],
      defaultValues: {
        ResponsableAtencion: 'SAC',
        EndosoModifPrima: 'Si',
        InicioVigenciaEndoso: 'Default',
        TipoEndosoPol: 'Endoso Simple',
        TipoVigenciaEndoso: ''
      },
      eventAppliedEntities: [
        { description: 'SolicitarEndoso', orderEvent: 1 },
        { description: 'AprobarEndoso', orderEvent: 2 }
      ],
      eventDescription: 'SolicitarEndoso',
      riskUnitEntities: []
    });
  }
}