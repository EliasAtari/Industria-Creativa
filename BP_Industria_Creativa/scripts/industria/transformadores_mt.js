import { world } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";

const TIPOS_MT = {
    "industria_creativa:transformador_mt_monofasico": "Monofásico",
    "industria_creativa:transformador_mt_trifasico": "Trifásico"
};

const VOLTAJE_MINIMO = 1000;
const VOLTAJE_MAXIMO = 50000;
const DIFERENCIA_MAXIMA = 30000;

function obtenerClave(block) {
    const ubicacion = block.location;
    const dimension = block.dimension.id.replace(":", "_");

    return `ic:mt_${dimension}_${ubicacion.x}_${ubicacion.y}_${ubicacion.z}`;
}

async function abrirConfiguracion(player, block, tipo) {
    const clave = obtenerClave(block);

    try {
        const guardado = world.getDynamicProperty(clave);

        if (typeof guardado === "string") {
            const datos = JSON.parse(guardado);

            if (datos.configurado === true) {
                player.sendMessage("§cEste transformador ya está configurado.");
                return;
            }
        }

        const formulario = new ModalFormData()
            .title(`Transformador MT ${tipo}`)
            .header("Configuración eléctrica")
            .textField(
                "Voltaje de entrada (V)",
                "Ejemplo: 22900",
                "22900"
            )
            .label("Corriente de entrada: pendiente de conexión")
            .divider()
            .textField(
               "Voltaje de salida pedido (V)",
               "Ejemplo: 10000",
                 { defaultValue: "10000" }
             )
            .submitButton("Confirmar");

        const respuesta = await formulario.show(player);

        if (respuesta.canceled) {
            return;
        }

        const valores = respuesta.formValues;

        const voltajeEntrada = Number(valores[0]);
        const voltajeSalida = Number(valores[1]);

        if (
            !Number.isInteger(voltajeEntrada) ||
            !Number.isInteger(voltajeSalida)
        ) {
            player.sendMessage("§cIntroduce voltajes enteros válidos.");
            return;
        }

        if (
            voltajeEntrada < VOLTAJE_MINIMO ||
            voltajeEntrada > VOLTAJE_MAXIMO
        ) {
            player.sendMessage(
                "§cEl voltaje de entrada debe estar entre 1000 V y 50000 V."
            );
            return;
        }

        if (
            voltajeSalida < VOLTAJE_MINIMO ||
            voltajeSalida > VOLTAJE_MAXIMO
        ) {
            player.sendMessage(
                "§cEl voltaje de salida debe estar entre 1000 V y 50000 V."
            );
            return;
        }

        const diferencia = Math.abs(voltajeEntrada - voltajeSalida);

        if (diferencia > DIFERENCIA_MAXIMA) {
            player.sendMessage(
                "§cTransformación rechazada: supera los 30 kV permitidos."
            );
            return;
        }

        const configuracion = {
            configurado: true,
            entrada: voltajeEntrada,
            salida: voltajeSalida
        };

        world.setDynamicProperty(clave, JSON.stringify(configuracion));

        player.sendMessage(
            "§a¡Transformador MT configurado correctamente!"
        );

    } catch (error) {
        player.sendMessage(
            "§cNo se pudo abrir o guardar la configuración."
        );
        console.warn(`Error en transformador MT: ${error}`);
    }
}

world.afterEvents.playerInteractWithBlock.subscribe((evento) => {
    const { block, player } = evento;
    const tipo = TIPOS_MT[block.typeId];

    if (!tipo) return;

    abrirConfiguracion(player, block, tipo);
});

// Borrar la configuración si se rompe el transformador.
world.afterEvents.playerBreakBlock.subscribe((evento) => {
    const tipoId = evento.brokenBlockPermutation.type.id;

    if (!TIPOS_MT[tipoId]) return;

    const ubicacion = evento.block.location;
    const clave =
        `ic:mt_${evento.dimension.id}_${ubicacion.x}_${ubicacion.y}_${ubicacion.z}`;

    world.setDynamicProperty(clave, null);
});
