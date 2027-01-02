// Punto de exportaciones e importaciones

// Importaciones
// El script de transformadores se conectará aquí cuando la persistencia esté lista.
// import "./industria/transformadores_mt.js";

// Exportaciones
export {
    convertirVoltaje,
    UNIDADES_VOLTAJE
} from "./electricidad/voltaje.js";

export {
    convertirAmperaje,
    UNIDADES_AMPERAJE
} from "./electricidad/amperaje.js";

export {
    convertirPotencia,
    calcularPotencia,
    UNIDADES_POTENCIA
} from "./electricidad/potencia.js";

export {
  convertirEnergia,
  calcularEnergia,
  UNIDADES_ENERGIA
} from "./electricidad/energia.js";
