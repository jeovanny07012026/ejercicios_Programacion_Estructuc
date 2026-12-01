import promptSync from 'prompt-sync';

const prompt = promptSync({ sigint: true });

function mostrarEncabezado(): void {
    console.clear();
    console.log("==========================================");
    console.log("      SISTEMA DE REGISTRO DE VENTAS       ");
    console.log("==========================================\n");
}

function validarPrecio(entrada: string): number {
    const precio = Number(entrada);
    if (isNaN(precio) || precio <= 0) {
        return -1; // Indicador de valor inválido
    }
    return precio;
}

function clasificarCliente(subtotal: number): string {
    if (subtotal >= 500) {
        return "VIP";
    } else if (subtotal >= 200) {
        return "Frecuente";
    } else {
        return "Regular";
    }
}

function calcularTotal(subtotal: number, tipoCliente: string): number {
    let porcentajeDescuento = 0;

    if (tipoCliente === "VIP") {
        porcentajeDescuento = 0.15; // 15% de descuento
    } else if (tipoCliente === "Frecuente") {
        porcentajeDescuento = 0.05; // 5% de descuento
    }

    const descuento = subtotal * porcentajeDescuento;
    return subtotal - descuento;
}

function mostrarResumen(
    producto: string,
    precioUnitario: number,
    cantidad: number,
    subtotal: number,
    tipoCliente: string,
    totalFinal: number
): void {
    console.log("\n------------------------------------------");
    console.log("             RESUMEN DE VENTA             ");
    console.log("------------------------------------------");
    console.log(`Producto:        ${producto}`);
    console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
    console.log(`Cantidad:        ${cantidad}`);
    console.log(`Subtotal:        $${subtotal.toFixed(2)}`);
    console.log(`Tipo de cliente: ${tipoCliente}`);
    console.log(`Total a pagar:   $${totalFinal.toFixed(2)}`);
    console.log("------------------------------------------\n");
}

function iniciarSistema(): void {
    mostrarEncabezado();

    const nombreProducto: string = prompt("Ingrese el nombre del producto: ");

    let precioUnitario: number = -1;
    while (precioUnitario === -1) {
        const entradaPrecio: string = prompt("Ingrese el precio unitario ($): ");
        precioUnitario = validarPrecio(entradaPrecio);

        if (precioUnitario === -1) {
            console.log("❌ Error: Ingrese un monto numérico válido mayor a 0.\n");
        }
    }

    const cantidad: number = Number(prompt("Ingrese la cantidad vendida: "));
    
    const subtotal: number = precioUnitario * cantidad;
    const categoriaCliente: string = clasificarCliente(subtotal);
    const totalPagar: number = calcularTotal(subtotal, categoriaCliente);

    mostrarResumen(
        nombreProducto,
        precioUnitario,
        cantidad,
        subtotal,
        categoriaCliente,
        totalPagar
    );
}

iniciarSistema();