// Definimos la interfaz con 'disponible' como propiedad opcional (?)
// para que TypeScript permita crear el objeto sin ella y agregarla después.
interface Producto {
  nombre: string;
  precio: number;
  disponible?: boolean;
}

const producto: Producto = {
  nombre: "cuaderno",
  precio: 2.5,
};

// Función que recibe el objeto por referencia y le agrega la propiedad
function actualizarDisponibilidad(
  item: Producto,
  puedeVenderse: boolean,
): void {
  item.disponible = puedeVenderse;
}

// 1. Estado inicial antes de llamar a la función
console.log("Antes de ejecutar:", producto);

// 2. Ejecución de la función
actualizarDisponibilidad(producto, true);

// 3. Comprobación posterior desde la variable original 'producto'
console.log("Después de ejecutar:", producto);
console.log("¿Está disponible?:", producto.disponible);

// ¿La propiedad existirá únicamente dentro de la función?
// No. En JavaScript y TypeScript, los objetos se pasan por referencia.
// Cuando pasas producto como argumento a una función y modificas sus propiedades directamente,
// estás alterando el objeto original en la memoria, no una copia.

// ¿Podrá observarse posteriormente desde producto?
// Sí. Al haberse modificado la referencia original, cualquier cambio aplicado dentro de la función
// persistirá y será visible fuera de ella al inspeccionar producto.
