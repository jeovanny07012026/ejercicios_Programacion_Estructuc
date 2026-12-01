import PromptSync from "prompt-sync";
const prompt = PromptSync();


let name: string = prompt("Escribe tu nombre: ");
let last_name: string = prompt("Escribe tu apellido: ");

const Primer_Letra_name: string = name.slice(0,1);
const Primer_Letra_LastName = last_name.slice(0,1);

console.log(`
    
    Tu clave de Identificacion Rapida  es: ${Primer_Letra_name}${Primer_Letra_LastName}${last_name.length}

    `)