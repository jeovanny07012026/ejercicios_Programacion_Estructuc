import PromptSync from "prompt-sync";
const prompt = PromptSync();

console.log(`
    
    Seleccione el tipo de cliente:
    1. Cliente Regular
    2. Cliente Vip
    3. Cliente Empleado
    4. Cliente Mayorista

    `);

let tiplo_cliente: string = prompt("Ingrese el tipo de cliente: ");
const tipo_cliente_num: number = parseInt(tiplo_cliente);

switch (tipo_cliente_num) {
    case 1:
        let nombre_Producto: string = prompt("Ingrese el nombre del Producto: ");
        let precio_Producto: number = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_Producto: number = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const total: number = (precio_Producto * cantidad_Producto)

        console.log(`
        ===========================================
                        Cliente Regular
        ===========================================
        Nombre del Producto: ${nombre_Producto}
        Precio del Producto: ${precio_Producto}
        cantidad de Producto: ${cantidad_Producto}

        SubTotal: ${total}
        Descuento: 0%
        Total: ${total}
        `);


        break;

    case 2:
        let nombre_ProductoVIP: string = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoVIP: number = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoVIP: number = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const Sub_totalVIP: number = (precio_ProductoVIP * cantidad_ProductoVIP);
        const canti_descuVIP: number = 0.10;
        const canti_descu_consolVIP: number = 0.10 * 100;
        const canti_conDescu: number = (Sub_totalVIP * canti_descuVIP);
        const totalVIP: number = (Sub_totalVIP - canti_conDescu);

        console.log(`
        ===========================================
                        Cliente Regular
        ===========================================
        Nombre del Producto: ${nombre_ProductoVIP}
        Precio del Producto: ${precio_ProductoVIP}
        cantidad de Producto: ${cantidad_ProductoVIP}

        SubTotal: ${Sub_totalVIP}
        Descuento: -${canti_descu_consolVIP}
        Total: ${totalVIP}
        `);
        break;

    case 3:
        let nombre_ProductoEMPLE: string = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoEMPLE: number = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoEMPLE: number = Number(prompt("Ingrese la cantidad que lleva del producto: "));

        const Sub_totalEMPLE: number = (precio_ProductoEMPLE * cantidad_ProductoEMPLE);
        const canti_descuEMPLE: number = 0.15;
        const canti_descu_consolEMPLE: number = 0.15 * 100;
        const canti_conDescuEMPLE: number = (Sub_totalEMPLE * canti_descuEMPLE);
        const totalEMPLE: number = (Sub_totalEMPLE - canti_conDescuEMPLE);

        console.log(`
    ===========================================
                    Cliente EMPLE
    ===========================================
    Nombre del Producto: ${nombre_ProductoEMPLE}
    Precio del Producto: ${precio_ProductoEMPLE}
    Cantidad de Producto: ${cantidad_ProductoEMPLE}

    SubTotal: ${Sub_totalEMPLE}
    Descuento: -${canti_descu_consolEMPLE}%
    Total: ${totalEMPLE}
    `);
        break;

    case 4:
        let nombre_ProductoMAYO: string = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoMAYO: number = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoMAYO: number = Number(prompt("Ingrese la cantidad que lleva del producto: "));

        const Sub_totalMAYO: number = (precio_ProductoMAYO * cantidad_ProductoMAYO);
        const canti_descuMAYO: number = 0.20;
        const canti_descu_consolMAYO: number = 0.20 * 100;
        const canti_conDescuMAYO: number = (Sub_totalMAYO * canti_descuMAYO);
        const totalMAYO: number = (Sub_totalMAYO - canti_conDescuMAYO);

        console.log(`
    ===========================================
                    Cliente MAYO
    ===========================================
    Nombre del Producto: ${nombre_ProductoMAYO}
    Precio del Producto: ${precio_ProductoMAYO}
    Cantidad de Producto: ${cantidad_ProductoMAYO}

    SubTotal: ${Sub_totalMAYO}
    Descuento: -${canti_descu_consolMAYO}%
    Total: ${totalMAYO}
    `);
        break;


    default:
        break;
}