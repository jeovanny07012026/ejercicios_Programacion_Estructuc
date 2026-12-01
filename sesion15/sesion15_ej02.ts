function invertirArreglo<T>(arreglo: T[]): T[] {
  return [...arreglo].reverse();
}

let codigos: string[] = ["DES001", "DES002", "DES003", "DES004"];

let montos: number[] = [25.5, 40.0, 15.75, 60.0];

let codigosInvertidos = invertirArreglo(codigos);
let montosInvertidos = invertirArreglo(montos);

console.log("Codigos originales:", codigos);
console.log("Codigos invertidos:", codigosInvertidos);

console.log("Montos originales:", montos);
console.log("Montos invertidos:", montosInvertidos);
