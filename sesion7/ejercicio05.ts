import PromptSync from "prompt-sync";
const prompt = PromptSync();

let año_ingresado: string =prompt("Ingres el año para saber si es biciesto: ");

const año_num: number = parseInt(año_ingresado);

if ((año_num % 4 === 0 && año_num % 100 !== 0) || (año_num % 400 === 0)) {
    console.log(`El año ${año_num} SÍ es un año bisiesto.`);
} else {
    console.log(`El año ${año_num} NO es un año bisiesto.`);
}