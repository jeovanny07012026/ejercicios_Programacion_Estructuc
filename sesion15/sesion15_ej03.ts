function identidad<T>(valor: T): T {
  return valor;
}

let dui = identidad<string>("12345678-9");
let carnet = identidad("UNIVO20260717");

let edad = identidad<number>(19);
let codigo = identidad(2026);

let solvente = identidad<boolean>(true);
let activo = identidad(false);

console.log("DUI:", dui);
console.log("Carnet:", carnet);

console.log("Edad:", edad);
console.log("Codigo:", codigo);

console.log("Solvente:", solvente);
console.log("Activo:", activo);
