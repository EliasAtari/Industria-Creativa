// Potencia: mW, W, kW, MW, GW

import { convertidorVoltaje } from "./voltaje.js";
import { convertidorAmperaje } from "./amperaje.js";

export const UNIDADES_POTENCIA = {
  mW: 0.001,
  W: 1,
  kW: 1000,
  MW: 1000000,
  GW: 1000000000
}

export function convertirPotencia(valor, unidadOrigen, unidadDestino = "W") {
  if (!Number.isFinite(valor) || valor < 0)
    throw new Error("Potencia inválida");
}

const origen = UNIDADES_POTENCIA[unidadOrigen];
const destino = UNIDADES_POTENCIA[unidadDestino];

if (origen === undefined || destino === undefined) {
  throw new Error("Unidad de Potencia desconocida");
}

  return valor * origen / destino;

}
// Formula: V × I = P o V × A = W
export function calcularPotencia(voltaje, unidadVoltaje, amperaje, unidadAmperaje, unidadSalida = "W") {
  const V = convertirVoltaje(voltaje, unidadVoltaje);
  const I = convertirAmperaje(amperaje, unidadAmperaje);
  const potenciaEnWatts = V * I;

  return convertirPotencia(potenciaEnWatts, "W", unidadSalida);
}
  
