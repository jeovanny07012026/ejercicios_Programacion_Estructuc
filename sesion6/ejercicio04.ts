import PromptSync from "prompt-sync";
const prompt = PromptSync();

let Cnumero: string = prompt("Ingrese un número: ");
console.log("== ETAPA 1: Entrada Interactiva ==");
console.log("Valor:", Cnumero);
console.log("Tipo de dato (typeof):", typeof Cnumero);
console.log("-----------------------------------");

const Num_Letra: string = Cnumero.toString();
console.log("== ETAPA 2: Representación en Texto (Bitácora) ==");
console.log("Valor:", Num_Letra);
console.log("Tipo de dato (typeof):", typeof Num_Letra);
console.log("-------------------------------------------------");

const num_letra_Num: number = parseFloat(Num_Letra);

const calculoVerificacion: number = num_letra_Num * 1.05;

console.log("== ETAPA 3: Cálculo de Verificación (Flotante) ==");
console.log("Valor convertido:", num_letra_Num);
console.log("Tipo de dato (typeof):", typeof num_letra_Num);
console.log("Resultado del cálculo de verificación:", calculoVerificacion);
console.log("-------------------------------------------------");