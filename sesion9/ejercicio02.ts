 import PromptSync from "prompt-sync";
const prompt=PromptSync();

let ingresopass: string = prompt("Ingrese su contraseña: ");

const password:string= "UNIVO_Carera2026";

while(ingresopass !== password){
    console.log("Error! vuelva a ingresar su contraseña")
    ingresopass = prompt("Ingrese su contraseña: ");
}

console.log("Bienvenido CHE")