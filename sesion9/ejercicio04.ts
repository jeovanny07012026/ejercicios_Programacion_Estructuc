import PromptSync from "prompt-sync";
const prompt = PromptSync();

let numero: number = Number(prompt("Ingresa un número entero positivo: "));

if (isNaN(numero) || numero <= 0) {
    console.log("Error: Solo se pueden ingresar números enteros mayores que cero.");
} else {
    let suma: number = 0; 

    for (let operador: number = 1; operador <= numero; operador++) {
        suma += operador; 
    }

    console.log(`La suma acumulada de los números desde 1 hasta ${numero} es: ${suma}`);
}

/*     import PromptSync from "prompt-sync";
    const prompt = PromptSync();


    let numero : number = Number(prompt("Ingresa un numero para empezar: "))

    if(isNaN(numero)){
        console.log("Solo se pueden ingresar numeros")
    }else{
        let  suma: number = 0
    for(let operador: number =1; operador <= numero; operador++ ){

        
        suma += operador;
    console.log(`La suma acumulada de los números desde 1 hasta ${numero} es: ${suma}`); 
    }



    }

 */