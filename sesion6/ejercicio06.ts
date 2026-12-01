import PromptSync from "prompt-sync";
const prompt = PromptSync();

const caracteresMinimos: number = 8;

let password: string = prompt("Ingrese su contraseña: ");

const caracter_faltante: number = (caracteresMinimos - password.length);

if(password.length>=8){
    console.log('Contraseña segura');
}else{
    console.log(`Tu contraseña tiene solo ${password.length} caracteres, te faltan ${caracter_faltante}`)
}