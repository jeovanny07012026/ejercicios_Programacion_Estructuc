const name = "Jeovanny Alexander Gutierrez Melgar";
const name_espa = name.trim();
const carrera = "Ingenieria en Desarrollo de Software";
const carrera_Mayu = carrera.toUpperCase();
const Letra_codexI = carrera.slice(14, 15);
const Letra_codexII = carrera.slice(28, 29);
const Letra_codexIII = carrera.slice(32, 33);
const code = 20260717;
console.log(`
    
    Datos estudiante:
    Nombre:${name_espa}
    Carrera:${carrera_Mayu}
    Codigo se usuario: ${Letra_codexI}${Letra_codexII}${Letra_codexIII}${code}
    
    `);
export {};
