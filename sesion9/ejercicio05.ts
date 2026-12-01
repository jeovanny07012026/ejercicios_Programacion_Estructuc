import PromptSync from "prompt-sync";
const prompt = PromptSync();

let nota: number;
let sumarNota: number = 0;
let cantidadNota: number = 0;

do {
    nota = Number(prompt("Ingrese la nota del estudiante (número negativo para salir): "));

    if (isNaN(nota)) {
        console.log("Error: Solo se pueden ingresar valores numéricos.");
    } else if (nota >= 0) {
        sumarNota = sumarNota + nota;
        cantidadNota++;
    } else {
        console.log("Registro finalizado.");
    }

} while (nota >= 0); 
console.log("Cantidad de notas ingresadas: ", cantidadNota);
console.log("La suma de las notas es de: ", sumarNota);

if (cantidadNota > 0) {
    let promedioNota: number = sumarNota / cantidadNota;
    console.log("Promedio de las notas: ", promedioNota.toFixed(2));
} else {
    console.log("No se ingresaron notas válidas para calcular el promedio.");
}