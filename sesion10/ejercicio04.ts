import PromptSync from "prompt-sync";
const prompt = PromptSync();

function PersoSaludo(nombre: string): string {
    return `Bienvenido a la UNIVO che, sos grande ${nombre}`;
}

const nombrePerso: string = prompt("Ingrese su nombre: ");

const mensaje1: string = PersoSaludo(nombrePerso);
console.log(mensaje1);

const mensaje2: string = PersoSaludo("Carlos");
console.log(mensaje2);