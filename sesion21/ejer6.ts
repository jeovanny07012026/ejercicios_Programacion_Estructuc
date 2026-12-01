// EJERCICIO 6: DOS FORMAS DE DECLARAR

let municipios1: string[] = ["San Miguel", "Chinameca", "Moncagua"];

let municipios2: Array<string> = ["San Miguel", "Chinameca", "Moncagua"];

console.log("\n===== EJERCICIO 6: DOS FORMAS DE DECLARAR =====");

console.log("Segundo municipio del primer arreglo:");
console.log(municipios1[1]);

console.log("Segundo municipio del segundo arreglo:");
console.log(municipios2[1]);

console.log("Ambas formas funcionan correctamente.");
console.log("Prefiero string[] porque su sintaxis es mas corta y sencilla.");
