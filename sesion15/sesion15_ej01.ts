function obtenerPrimero<T>(arreglo: T[]): T | undefined {
  return arreglo[0];
}

let nombres: string[] = ["Brulio", "Ursula", "Jeovanny", "Ashli"];

let tickets: number[] = [101, 102, 103, 104];

let primerNombre = obtenerPrimero(nombres);
let primerTicket = obtenerPrimero(tickets);

console.log("Primer nombre:", primerNombre);
console.log("Primer ticket:", primerTicket);
