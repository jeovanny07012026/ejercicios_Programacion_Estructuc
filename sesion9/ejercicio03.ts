import PromptSync from "prompt-sync";
const prompt = PromptSync();

let opcion: number;

do {
    console.log(`Opciones:
                1. Ver perfil
                2. Menú
                3. Salir`);
    
    opcion = Number(prompt("Ingrese la opcion que desee escoger: "));

    switch (opcion) {
        case 1:
            console.log("Este es el perfil: https://www.facebook.com/KevinMitnickOfficial/?locale=es_LA");
            break; 
        case 2:
            console.log("Upppssss no hay menu boludo");
            break;
        case 3:
            console.log("Saliendo del sistema...");
            break;
        default:
            console.log("Opción no válida, intenta de nuevo.");
            break;
    }

} while (opcion !== 3); 

console.log("¡Programa finalizado!");