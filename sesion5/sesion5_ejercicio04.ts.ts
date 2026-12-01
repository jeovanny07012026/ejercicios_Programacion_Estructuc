import PromptSync from "prompt-sync";

const prompt = PromptSync();

let name:string= prompt('Ingresar nombre de cliente: ')
let montoReca: string = prompt('Ingrese el monto de la recarga: ');
const montoreca: number = parseFloat(montoReca)


console.log(`
    Cliente: ${name} 
    Monto de la recarga (antes de convertir): ${montoReca} 
    Monto de la recarga (convertido): ${montoreca} ${isNaN(montoreca)}
    
    `)