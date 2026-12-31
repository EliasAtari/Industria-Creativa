
import { ItemStack } from "@minecraft/server";

// Identificadores
const BAUXITA = "industria_creativa:bauxita";
const ALUMINA = "industria_creativa:alumina";
const DESGASTE_MINERAL = 100;

export function procesarAlumina(contenedor, aplicarDesgaste) {
    if (!contenedor || contenedor.size < 3) {
        return false;
    }

    const ingredienteA = contenedor.getItem(0);
    const ingredienteB = contenedor.getItem(1);
    const resultado = contenedor.getItem(2);

    // La receta necesita únicamente una bauxita.
    // No acepta una segunda entrada ocupada.
    if (!ingredienteA && !ingredienteB) return false;
    if (ingredienteA && ingredienteB) return false;

    const casillaIngrediente = ingredienteA ? 0 : 1;
    const bauxita = ingredienteA || ingredienteB;

    if (bauxita.typeId !== BAUXITA) return false;

    if (resultado) {
        if (resultado.typeId !== ALUMINA) return false;
        if (resultado.amount >= resultado.maxAmount) return false;
    }

    // Consumir una bauxita.
    if (bauxita.amount > 1) {
        bauxita.amount -= 1;
        contenedor.setItem(casillaIngrediente, bauxita);
    } else {
        contenedor.setItem(casillaIngrediente, undefined);
    }

    if (resultado) {
        resultado.amount += 1;
        contenedor.setItem(2, resultado);
    } else {
        contenedor.setItem(2, new ItemStack(ALUMINA, 1));
    }

    aplicarDesgaste(DESGASTE_MINERAL);

    return true;
}
