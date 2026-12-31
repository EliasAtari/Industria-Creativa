
// Punto de entrada principal

// Importaciones
import "./industria/manoIzquierda.js";
import "./industria/alumina.js";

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
