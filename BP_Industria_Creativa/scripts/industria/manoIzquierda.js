import { EquipmentSlot } from "@minecraft/server";

export function obtenerManoIzquierda(jugador) {
    const equipamiento = jugador.getComponent("minecraft:equippable");

    if (!equipamiento) return undefined;

    return equipamiento.getEquipment(EquipmentSlot.Offhand);
}

export function establecerManoIzquierda(jugador, objeto) {
    const equipamiento = jugador.getComponent("minecraft:equippable");

    if (!equipamiento) return false;

    return equipamiento.setEquipment(EquipmentSlot.Offhand, objeto);
}

export function tieneAmbasManos(equipamiento) {
    const principal = equipamiento.getEquipment(EquipmentSlot.Mainhand);
    const secundaria = equipamiento.getEquipment(EquipmentSlot.Offhand);

    return !!principal && !!secundaria;
}
