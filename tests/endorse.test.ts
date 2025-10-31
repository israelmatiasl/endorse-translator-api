import { EndorseService } from '../src/application/services/endorse.service';

describe('EndorseService (integration-like unit)', () => {
  const service = new EndorseService();

  it('translates example flat JSON to structured core JSON and respects order & defaults', async () => {
    const input = {
      policyNumber: '08200000049',
      idEnvio: 5984,
      frecuencia: 'Semestral',
      tipoEndoso: 'CambioFrecuencia',
      producto: 'Rumbo',
      plan: 'PlanRumbo',
      moneda: 'Nuevo Sol',
      usuario: 'interface.servicios',
      fechaSolicitud: '2025-08-27',
      fechaCliente: '2025-08-27',
      fechaEfectiva: '2025-09-01'
    };

    const out = await service.translate(input as any);
    expect(out).toBeDefined();
    expect(out.policyNumber).toBe(input.policyNumber);
    expect(out.eventEntity).toBeDefined();
    expect(Array.isArray(out.eventEntity.dynamicData)).toBe(true);
    // first etiqueta should be ProductosVida
    expect(out.eventEntity.dynamicData[0].etiqueta).toBe('ProductosVida');
    // ResponsableAtencion should come from default 'SAC'
    const responsable = out.eventEntity.dynamicData.find((d: any) => d.etiqueta === 'ResponsableAtencion');
    expect(responsable).toBeDefined();
    expect(responsable.value).toBe('SAC');
    // FechaSolicitud mapped
    const fs = out.eventEntity.dynamicData.find((d: any) => d.etiqueta === 'FechaSolicitud');
    expect(fs.value).toBe('2025-08-27');
  });

  it('throws when missing producto or tipoEndoso', async () => {
    await expect(service.translate({} as any)).rejects.toThrow(/producto is required/);
  });
});