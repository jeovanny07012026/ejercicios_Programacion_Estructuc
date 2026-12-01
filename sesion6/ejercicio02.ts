import PromptSync from "prompt-sync";
const prompt= PromptSync();

let name_Producto: string = prompt("ingrese el nombre del producto: ");
let canti_Producto: number = Number(prompt("Ingrese la cantidad del producto: "));
let precio_Producto: number = Number(prompt("Ingrese el precio del producto: "));

const sub_total: number = (canti_Producto * precio_Producto);

const Descuento: number = (sub_total * 0.13);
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
    `)