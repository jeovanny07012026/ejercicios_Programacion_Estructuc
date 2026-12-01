import promptSync from 'prompt-sync';
// Inicializar el prompt
const prompt = promptSync();

let pupusasMaiz: string = prompt("Ingrese la cantidad de pupusas de maiz ordenara ")
const Pupusasmaiz : number = parseInt(pupusasMaiz,10)

let pupusasArroz: string = prompt("Ingrese la cantidad de pupusas de arroz que ordenara ")
const Pupusasarroz : number = parseInt(pupusasArroz,10)

console.log(`Procesando orden de ${Pupusasmaiz} de maiz y ${Pupusasarroz} de arroz`)
