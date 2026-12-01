import PromptSync from "prompt-sync";
const prompt = PromptSync();
let name_Producto = prompt("ingrese el nombre del producto: ");
let canti_Producto = Number(prompt("Ingrese la cantidad del producto: "));
let precio_Producto = Number(prompt("Ingrese el precio del producto: "));
const sub_total = (canti_Producto * precio_Producto);
const Descuento = (sub_total * 0.13);
const total = sub_total + Descuento;
console.log(`
    ================================================
            FACTURA
    Producto: ${name_Producto}
    Cantidad: ${canti_Producto}
    Precio por Unidad: ${precio_Producto}
    =================================================
    Sub total: ${sub_total.toFixed(2)}
    Total + 13% IVA: ${total.toFixed(2)}
    `);
