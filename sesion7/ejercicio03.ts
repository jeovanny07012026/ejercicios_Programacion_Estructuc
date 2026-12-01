import PromptSync from "prompt-sync";
const prompt = PromptSync();

let C_heigth: number = Number(prompt('Ingrese su altura en centimetros: '));
let C_peso: number = Number(prompt("Ingrese su peso en kilogramos: "));

const C_heigthCuadrado: number = (C_heigth * C_heigth);

const C_IMC: number= (C_peso/C_heigthCuadrado)

if (C_IMC < 18.5){
    console.log(`Su IMC es de ${C_IMC.toFixed(2)} y esta en la categoria de Bajo peso`);
}else if(C_IMC >= 18.5 && C_IMC < 25.0){
        console.log(`Su IMC es de ${C_IMC.toFixed(2)} y esta en la categoria de Peso Normal`);
}else if(C_IMC >=25.0 && C_IMC <30.0){
        console.log(`Su IMC es de ${C_IMC.toFixed(2)} y esta en la categoria de Sobre peso`);
}else if(C_IMC > 30.0){
        console.log(`Su IMC es de ${C_IMC.toFixed(2)} y esta en la categoria de Obesidad`);
}