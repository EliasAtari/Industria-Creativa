// amperaje: mA, A, kA

export const UNIDADES_AMPERAJE = {
  mA: 0.001,
  A: 1,
  kA: 1000
};

export function convertirAmperaje(valor, unidadOrigen, unidadDestino = "A") {
  if (!Number.isFinite(valor) || valor < 0) {
    throw new Error("Amperaje inválido")
  }
  
  const origen = UNIDADES_AMPERAJE[unidadOrigen];
  const destino = UNIDADES_AMPERAJE[unidadDestino];

  if (origen === undefined || destino === undefined) {
    throw new Error("Unidad de Amperaje Desconocida")
  }

  return valor * origen / destino
  
}
