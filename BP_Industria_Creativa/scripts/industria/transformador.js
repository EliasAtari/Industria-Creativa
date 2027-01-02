import { world } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";

const TIPOS_MT = {
  "industria_creativa:transformador_mt_monofasico": "Monofásico",
  "industria_creativa:transformador_mt_trifasico": "Trifásico"
};

// Limites
const VOLTAJE_MINIMO = 1000;
const VOLTAJE_MAXIMO = 50000;
const DIFERENCIA_MAXIMA = 30000;

// Propiedades
const PROPIEDADES = {
  configurado: "ic:mt_configurado",
  entrada: "ic:mt_entrada",
  salida: "ic:mt_salida"
}:

async function abrirConfiguracion(player, block, tipo) {
  const datos = block.getComponent("minecraft:dynamic_properties");

  if (!datos) {
    player.sendMessage("§cError, este transformador no tiene propiedades dinamicas.");
    return;
  }

  if (datos.get(PROPIEDADES.configurado) === true) {
    player.sendMessage("§cEste transformador ya esta configurado,");
    return;
  }

      const formulario = new ModalFormData()
        .title(`Transformador MT ${tipo}`)
        .header("Configuración eléctrica")
        .textField(
            "Voltaje de entrada (V)",
            "Ejemplo: 229000
            "22900"
        )
        .label("Corriente de entrada: 0 A (pendiente de conexión)")
        .divider()
        .textField(
            "Voltaje de salida pedido (V)",
            "Ejemplo: 220",
            "220"
        )
        .submitButton("Confirmar");
  try {
    const respuesta = await formulario.show(player);

    // Cancelar
    if (respuesta.canceled) {
      return;
    }

    const valores = respuesta.fromValues;
    const voltajeEntrada = Number(valores[0]);
    const voltajeSalida = Number(valores[1]);

    // Validar Voltaje Entero
    if (!Number.isInteger(voltajeEntrada) || !Number.isInteger(voltajeSalida)) {
      player.sendMessage("§cIntroduce un voltaje entero valido.");
      return;
    }

    // Validar rango 
    if (voltajeEntrada < VOLTAJE_MINIMO || voltajeEntrada > VOLTAJE_MAXIMO) {
       player.sendMessage(
                "§cEl voltaje de entrada debe estar entre 1000 V y 50000 V."
            );
            return;
        }

        if (voltajeSalida < 1 || voltajeSalida > VOLTAJE_MAXIMO) {
            player.sendMessage("§cEl voltaje de salida no es válido.");
            return;
        }

        // Comprobar diferencia de 30kV
        const diferencia = Math.abs(
            voltajeEntrada - voltajeSalida
        );

        if (diferencia > DIFERENCIA_MAXIMA) {
            player.sendMessage(
                "§cTransformación rechazada: supera los 30 kV permitidos."
            );
            return;
        }

        // Guardar configuración
        datos.set(PROPIEDADES.entrada, voltajeEntrada);
        datos.set(PROPIEDADES.salida, voltajeSalida);
        datos.set(PROPIEDADES.configurado, true);

        player.sendMessage(
            "§a¡Transformador MT configurado correctamente!"
        );

    } catch (error) {
        player.sendMessage("§cNo se pudo abrir o guardar la configuración.");
        console.warn(`Error en transformador MT: ${error}`);
    }
}

// Detectar interacción click event
world.afterEvents.playerInteractWithBlock.subscribe((evento) => {
    const { block, player } = evento;

    const tipo = TIPOS_MT[block.typeId];

    if (!tipo) return;

    abrirConfiguracion(player, block, tipo);
});
