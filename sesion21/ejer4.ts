// EJERCICIO 4: ACCESO FUERA DE RANGO

const departamentos: string[] = ["San Miguel", "La Union", "Morazan"];

console.log("\n===== EJERCICIO 4: ACCESO FUERA DE RANGO =====");

console.log("Cantidad de departamentos:");
console.log(departamentos.length);

// Consultar indice 3
console.log("Consulta del indice 3:");
console.log(departamentos[3]);

// Mostrar el ultimo elemento
console.log("Ultimo departamento:");
console.log(departamentos[departamentos.length - 1]);

console.log("El arreglo contiene 3 elementos.");
console.log("Los indices validos son 0, 1 y 2.");
