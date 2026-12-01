const name: string = "Jeovanny Alexander Gutierrez Melgar";
const name_espa: string = name.trim();
const carrera: string = "Ingenieria en Desarrollo de Software";
const carrera_Mayu : string = carrera.toUpperCase();
const Letra_codexI: string = carrera.slice(14,15);
const Letra_codexII: string = carrera.slice(28,29)
const Letra_codexIII: string = carrera.slice(32,33)


const code: number = 20260717;

console.log(`
    
    Datos estudiante:
    Nombre:${name_espa}
    Carrera:${carrera_Mayu}
    Codigo se usuario: ${Letra_codexI}${Letra_codexII}${Letra_codexIII}${code}
    
    `);

