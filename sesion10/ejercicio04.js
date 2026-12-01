import PromptSync from "prompt-sync";
const prompt = PromptSync();
function PersoSaludo(nombre) {
    return `Bienvenido a la UNIVO che, sos grande ${nombre}`;
}
const nombrePerso = prompt("Ingrese su nombre: ");
const mensaje1 = PersoSaludo(nombrePerso);
console.log(mensaje1);
const mensaje2 = PersoSaludo("Carlos");
console.log(mensaje2);
