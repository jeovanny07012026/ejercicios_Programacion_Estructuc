import PromptSync from "prompt-sync";
const prompt = PromptSync();
let nota;
let sumarNota = 0;
let cantidadNota = 0;
do {
    nota = Number(prompt("Ingrese la nota del estudiante, recuerde que se dejara de ingresar si coloca un numero negativo: "));
    if (nota < 0 || isNaN(nota)) {
        console.log("contador detenido o solo se puede ingresar valores numericos mayores a 0");
    }
    else {
        sumarNota = sumarNota + nota;
        cantidadNota++;
    }
} while (nota < 0);
let promedioNota = (sumarNota / cantidadNota);
console.log("Cantidad de notas ingresadas: ", sumarNota);
console.log("La suma de las notas es de: ", cantidadNota);
console.log("Promedio de las notas: ", promedioNota.toFixed(2));
