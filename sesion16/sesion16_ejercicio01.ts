//

let precioOriginal: number = 10.0;

// Función que recibe un dato primitivo (number) y multiplica el parámetro por dos
function duplicarPrecio(precio: number): number {
  precio = precio * 2;
  return precio;
}

// 1. Estado inicial antes de llamar a la función
console.log("Antes de ejecutar:", precioOriginal);

// 2. Ejecución de la función (sin reasignar la variable original)
const precioDuplicado = duplicarPrecio(precioOriginal);
console.log("Valor retornado por la función:", precioDuplicado);

// 3. Comprobación posterior de la variable original
console.log("Después de ejecutar:", precioOriginal);
