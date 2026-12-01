// Funcion generica para contar elementos de un arreglo
function contarElementos<T>(arreglo: T[]): string {
  let cantidad = arreglo.length;

  return `Operacion realizada correctamente. Se procesaron ${cantidad} elementos.`;
}

let codigosBarras: string[] = ["750123456", "750987654", "750456789"];

let descripciones: string[] = ["Arroz", "Frijoles", "Azucar"];

let existencias: boolean[] = [true, false, true, true];

// Pruebas de la funcion
console.log(contarElementos(codigosBarras));
console.log(contarElementos(descripciones));
console.log(contarElementos(existencias));
