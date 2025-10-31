import { EndorseInputDTO } from '../../application/dtos/endorse.dto';

export class EndorseEntity {
  policyNumber?: string;
  idEnvio?: number;
  frecuencia?: string;
  tipoEndoso?: string;
  producto?: string;
  plan?: string;
  moneda?: string;
  usuario?: string;
  fechaSolicitud?: string;
  fechaCliente?: string;
  fechaEfectiva?: string;
  [key: string]: any;

  constructor(data?: EndorseInputDTO) {
    if (!data) return;
    Object.keys(data).forEach((k) => {
      (this as any)[k] = (data as any)[k];
    });
  }
}