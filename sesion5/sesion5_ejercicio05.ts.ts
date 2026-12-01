import PromptSync from "prompt-sync";

const prompt = PromptSync();

let entradaSubtotal = prompt("Ingrese el subtotal de la cuenta: $");
let entradaPorcentaje = prompt("Ingrese el porcentaje de propina: ");

const subtotal: number = parseFloat(entradaSubtotal);
const porcentajePropina: number = parseFloat(entradaPorcentaje);

if (isNaN(subtotal) || isNaN(porcentajePropina)) {
    console.log("Error: el subtotal y el porcentaje deben ser numéricos.");
} else {
    const montoPropina: number =
        subtotal * (porcentajePropina / 100);

    console.log(`
RESUMEN DE LA CUENTA
Subtotal: $${subtotal}
Porcentaje de propina: ${porcentajePropina} %
Propina calculada: $${montoPropina}
    `);
}