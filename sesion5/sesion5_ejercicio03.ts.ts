import PromptSync from "prompt-sync";

const prompt = PromptSync();

let nota1:string = prompt("Ingrese la nota del primer computo: "); 
const notaNumber1: number = parseFloat(nota1);

let nota2:string = prompt("Ingrese la nota del segundo computo: "); 
const notaNumber2: number = parseFloat(nota2);

let nota3:string = prompt("Ingrese la nota del tercer computo: "); 
const notaNumber3: number = parseFloat(nota3);

const total:number = (notaNumber1 + notaNumber2 + notaNumber3) /3;

console.log (`
    Nota primer computo: ${notaNumber1} ${isNaN(notaNumber1)}
    Nota segundo computo: ${notaNumber2} ${isNaN(notaNumber2)}
    Nota tercer computo: ${notaNumber3} ${isNaN(notaNumber3)}
    El resultado del estudiante es: ${Math.round(total)} ${isNaN(total)}
    `)