import {
    system,
    EquipmentSlot,
    ItemStack
} from "@minecraft/server";

import { tieneAmbasManos } from "./manoIzquierda.js";

const ID_BAUXITA = "industria_creativa:bauxita";
const ID_MORTERO = "industria_creativa:mortero_manual";
const ID_ALUMINA = "industria_creativa:alumina";

const COMPONENTE = "industria_creativa:procesar_alumina";

function procesarAlumina(jugador) {
    if (jugador.typeId !== "minecraft:player") return;

    const equipamiento = jugador.getComponent("minecraft:equippable");
    const inventario = jugador.getComponent("minecraft:inventory");

    if (!equipamiento || !inventario?.container) return;
    if (!tieneAmbasManos(equipamiento)) return;

    const principal = equipamiento.getEquipment(EquipmentSlot.Mainhand);
    const secundaria = equipamiento.getEquipment(EquipmentSlot.Offhand);

    let bauxita;
    let mortero;
    let ranuraBauxita;
    let ranuraMortero;

    if (
        principal.typeId === ID_BAUXITA &&
        secundaria.typeId === ID_MORTERO
    ) {
        bauxita = principal;
        mortero = secundaria;
        ranuraBauxita = EquipmentSlot.Mainhand;
        ranuraMortero = EquipmentSlot.Offhand;
    }

    else if (
        principal.typeId === ID_MORTERO &&
        secundaria.typeId === ID_BAUXITA
    ) {
        mortero = principal;
        bauxita = secundaria;
        ranuraMortero = EquipmentSlot.Mainhand;
        ranuraBauxita = EquipmentSlot.Offhand;
    }

    else {
        jugador.sendMessage("§cNecesitas bauxita y un mortero manual.");
        return;
    }

    const durabilidad = mortero.getComponent("minecraft:durability");

    if (!durabilidad) {
        jugador.sendMessage("§cEl mortero no tiene durabilidad configurada.");
        return;
    }

    const sobrante = inventario.container.addItem(
        new ItemStack(ID_ALUMINA, 1)
    );

    if (sobrante) {
        jugador.sendMessage("§cNo tienes espacio en el inventario.");
        return;
    }

    if (bauxita.amount > 1) {
        bauxita.amount -= 1;
        equipamiento.setEquipment(ranuraBauxita, bauxita);
    } else {
        equipamiento.setEquipment(ranuraBauxita, undefined);
    }

    durabilidad.damage += 1;

    if (durabilidad.damage >= durabilidad.maxDurability) {
        equipamiento.setEquipment(ranuraMortero, undefined);
        jugador.sendMessage("§c¡El mortero manual se ha roto!");
    } else {
        equipamiento.setEquipment(ranuraMortero, mortero);
    }

    jugador.sendMessage("§aHas fabricado 1 Alumina.");
}

system.beforeEvents.startup.subscribe((evento) => {
    evento.itemComponentRegistry.registerCustomComponent(COMPONENTE, {
        onCompleteUse(datos) {
            procesarAlumina(datos.source);
        }
    });
});
