const presentes: string[] = ["Ana", "Carlos", "Mario"];

// Función que recibe el arreglo por referencia y agrega un nuevo elemento
function registrarEstudiante(lista: string[], nuevoEstudiante: string): void {
  lista.push(nuevoEstudiante);
}

// 1. Estado inicial antes de llamar a la función
console.log("Antes de ejecutar:", presentes);
console.log("Cantidad inicial:", presentes.length);

// 2. Ejecución de la función
registrarEstudiante(presentes, "Lucía");

// 3. Comprobación posterior desde el arreglo original 'presentes'
console.log("Después de ejecutar:", presentes);
console.log("Cantidad final:", presentes.length);

// ¿El arreglo presentes tendrá tres o cuatro elementos después de ejecutar la función?
// Tendrá cuatro elementos. Al utilizar un método mutador como .push() dentro de la función, el nuevo nombre se inserta directamente en el arreglo original.
