import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log(`
    Zonas del pais:

    1. Oriental
    2. Central
    3. Occidental
    `);

let Czona: number = Number(prompt("Seleccione la zona a la que enviara el paquete: "));

switch (Czona) {
    case 1: {
        console.log("Zona Oriental");

        console.log(`
            Seleccione el departamento:
            1. San Miguel
            2. La Union
            3. Morazan
            4. Usulutan
            `);
        let Cdepartamento: number = Number(prompt("Ingrese el Departamento: "));

        switch (Cdepartamento) {
            case 1: 
                console.log("Su coste de envio será de $3.50");
                break;
            case 2: 
                console.log("Su coste de envio será de $3.50");
                break;
            case 3: 
                console.log("Su coste de envio será de $3.50");
                break;
            case 4: 
                console.log("Su coste de envio será de $3.50");
                break;
            default: 
                console.log("Ingrese una opcion valida");
                break;
        }
        break;
    }

    case 2: {
        console.log("Zona Central");

        console.log(`
            Seleccione el departamento:
            1. San Salvador
            2. La Libertad
            3. Chalatenango
            4. La Paz
            5. San Vicente
            6. Cabañas
            7. Cuscatlán
            `);
        let Cdepartamento: number = Number(prompt("Ingrese el Departamento: "));

        switch (Cdepartamento) {
            case 1: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 2: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 3: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 4: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 5: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 6: 
                console.log("Su coste de envio será de $5.00");
                break;
            case 7: 
                console.log("Su coste de envio será de $5.00");
                break;
            default: 
                console.log("Ingrese una opcion valida");
                break;
        }
        break;
    }

    case 3: {
        console.log("Zona Occidental");

        console.log(`
            Seleccione el departamento:
            1. Santa Ana
            2. Ahuachapan
            3. Sonsonate
            `);
        let Cdepartamento: number = Number(prompt("Ingrese el Departamento: "));

        switch (Cdepartamento) {
            case 1: 
                console.log("Su coste de envio será de $6.25");
                break;
            case 2: 
                console.log("Su coste de envio será de $6.25");
                break;
            case 3: 
                console.log("Su coste de envio será de $6.25");
                break;
            default: 
                console.log("Seleccione una opcion correcta");
                break;
        }
        break;
    }

    default: 
        console.log('Seleccione una opcion correcta');
        break;
}