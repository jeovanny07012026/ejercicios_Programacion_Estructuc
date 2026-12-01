import PromptSync from "prompt-sync";
const prompt = PromptSync();
let nombre_ingresado = prompt("Ingrese su nombre completo de usuario: ");
let nombre_corregido = nombre_ingresado.trim().toUpperCase();
console.log(`
    El nombre de usuario ${nombre_corregido} tiene ${nombre_corregido.length} caracteres
    `);
