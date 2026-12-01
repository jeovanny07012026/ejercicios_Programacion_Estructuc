function registrarTelefonos(nombre: string, ...telefonos: string[]): void {
  console.log("REGISTRO DE TELEFONOS");

  console.log("Estudiante: " + nombre);
  console.log("Telefonos registrados:");

  for (let i = 0; i < telefonos.length; i++) {
    console.log(i + 1 + ". " + telefonos[i]);
  }

  console.log("------------------------------");
}

// Prueba 1: Un teléfono
registrarTelefonos("Jeovanny", "2121-2828");

// Prueba 2: Dos teléfonos
registrarTelefonos("Ashly", "7748-4969", "2609-9000");

// Prueba 3: Tres teléfonos
registrarTelefonos("Manglio", "7021-5689", "7123-2345", "7533-7890");
