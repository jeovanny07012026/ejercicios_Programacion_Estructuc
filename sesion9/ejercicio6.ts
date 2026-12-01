import PromptSync from "prompt-sync";
const prompt = PromptSync();

let limite: number = Number(prompt("Ingrese un número entero positivo (N): "));
let cantidadPares: number = 0; // Contador de pares

if (isNaN(limite) || limite <= 0) {
    console.log("Error: Debe ingresar un número entero positivo mayor a 0.");
} else {

    for (let i: number = 1; i <= limite; i++) {
        if (i % 2 === 0) {
            console.log(i);
            cantidadPares++;     
        }
    }

    console.log(`Cantidad total de números pares encontrados: ${cantidadPares}`);
}