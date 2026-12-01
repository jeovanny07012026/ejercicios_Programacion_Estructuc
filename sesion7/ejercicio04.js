import PromptSync from "prompt-sync";
const prompt = PromptSync();
console.log(`
    
    Seleccione el tipo de cliente:
    1. Cliente Regular
    2. Cliente Vip
    3. Cliente Empleado
    4. Cliente Mayorista

    `);
let tiplo_cliente = prompt("Ingrese el tipo de cliente: ");
const tipo_cliente_num = parseInt(tiplo_cliente);
switch (tipo_cliente_num) {
    case 1:
        let nombre_Producto = prompt("Ingrese el nombre del Producto: ");
        let precio_Producto = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_Producto = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const total = (precio_Producto * cantidad_Producto);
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
        let nombre_ProductoVIP = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoVIP = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoVIP = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const Sub_totalVIP = (precio_ProductoVIP * cantidad_ProductoVIP);
        const canti_descuVIP = 0.10;
        const canti_descu_consolVIP = 0.10 * 100;
        const canti_conDescu = (Sub_totalVIP * canti_descuVIP);
        const totalVIP = (Sub_totalVIP - canti_conDescu);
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
        let nombre_ProductoEMPLE = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoEMPLE = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoEMPLE = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const Sub_totalEMPLE = (precio_ProductoEMPLE * cantidad_ProductoEMPLE);
        const canti_descuEMPLE = 0.15;
        const canti_descu_consolEMPLE = 0.15 * 100;
        const canti_conDescuEMPLE = (Sub_totalEMPLE * canti_descuEMPLE);
        const totalEMPLE = (Sub_totalEMPLE - canti_conDescuEMPLE);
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
        let nombre_ProductoMAYO = prompt("Ingrese el nombre del Producto: ");
        let precio_ProductoMAYO = Number(prompt("Ingrese el precio Unitario del producto $ "));
        let cantidad_ProductoMAYO = Number(prompt("Ingrese la cantidad que lleva del producto: "));
        const Sub_totalMAYO = (precio_ProductoMAYO * cantidad_ProductoMAYO);
        const canti_descuMAYO = 0.20;
        const canti_descu_consolMAYO = 0.20 * 100;
        const canti_conDescuMAYO = (Sub_totalMAYO * canti_descuMAYO);
        const totalMAYO = (Sub_totalMAYO - canti_conDescuMAYO);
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
