// Energía Consumo:

export const UNIDADES_ENERGIA = {
  mWh: 0.001,
  Wh: 1,
  kWh: 1000,
  MWh: 1000000,
  GWh: 1000000000
};

export function convertirEnergia(
    valor,
    unidadOrigen,
    unidadDestino = "Wh"
) {
    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error("Energía inválida");
    }

    const origen = UNIDADES_ENERGIA[unidadOrigen];
    const destino = UNIDADES_ENERGIA[unidadDestino];

    if (origen === undefined || destino === undefined) {
        throw new Error("Unidad de energía desconocida");
    }

    return valor * origen / destino;
}

// Fórmula: Energía = Potencia × Tiempo

export function calcularEnergia(potencia, unidadPotencia, tiempoHoras) {
    if (!Number.isFinite(tiempoHoras) || tiempoHoras < 0) {
        throw new Error("Tiempo inválido");
    }

    const unidadesPotencia = {
        mW: 0.001,
        W: 1,
        kW: 1000,
        MW: 1000000,
        GW: 1000000000
    };

    const factor = unidadesPotencia[unidadPotencia];

    if (factor === undefined) {
        throw new Error("Unidad de potencia desconocida");
    }

    return potencia * factor * tiempoHoras;
}
