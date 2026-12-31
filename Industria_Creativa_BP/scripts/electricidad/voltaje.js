// Voltaje: mV, V, kV

export const UNIDADES_VOLTAJE = {
  mV: 0.001,
  V: 1,
  kV: 1000
};

export function convertirVoltaje(valor, unidadOrigen, unidadDestino = "V") {
  if (!Number.isFinite(valor) || valor < 0) {
    throw new Error("Voltaje inválido");
  }

  const origen = UNIDADES_VOLTAJE[unidadOrigen];
  const destino = UNIDADES_VOLTAJE[unidadDestino];

  if (origen === undefined || destino === undefined) {
    throw new Error("Unidad de voltaje desconocida");
  }

  return valor * origen / destino;
}
