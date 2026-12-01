 import PromptSync from "prompt-sync";
const prompt=PromptSync();

let multiplicador: number = Number(prompt("Ingrese el numero de la tabla que deseas aprender: "));

if (isNaN(multiplicador)){
    console.log(`Solo puedes ingresar numeros`)
} else{
    for (let tabla:number = 1; tabla <=10; tabla++){
        let reult: number = multiplicador * tabla;
        console.log(`

                        ${multiplicador} X ${tabla} = ${reult}`)
    }
}