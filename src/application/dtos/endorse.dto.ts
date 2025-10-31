export type EndorseInputDTO = {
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
};