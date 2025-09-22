// Título y datos de la tienda
console.log("TIENDA DE TODO DAVID");
console.log("NIT. 2716352");
console.log("============FACTURA No 001====================");

// Lista de productos con nombre, precio y cantidad
const productos = [
    { nombre: "Nutela", precio: 2600, cantidad: 2 },
    { nombre: "Chocolate", precio: 3200, cantidad: 1 },
    { nombre: "leche", precio: 1900, cantidad: 3 },
    { nombre: "crema", precio: 2100, cantidad: 5 }
];

const ivaPorcentaje = 0.19; // 19% de IVA
let subtotalGeneral = 0;
let ivaGeneral = 0;

console.log("\n========== FACTURA 001==========");
console.log(`${'Producto'.padEnd(10)} ${'Cant.'.padEnd(6)} ${'P.Unit'.padEnd(10)} ${'Subtotal'.padEnd(10)} ${'IVA'.padEnd(10)}`);

// Calcular cada producto
productos.forEach(p => {
    const subtotal = p.precio * p.cantidad;
    const iva = subtotal * ivaPorcentaje;
    subtotalGeneral += subtotal;
    ivaGeneral += iva;
    
    // Formatear números con dos decimales y separadores de miles
    const subtotalFormatted = subtotal.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const ivaFormatted = iva.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const precioFormatted = p.precio.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
    console.log(`${p.nombre.padEnd(10)} ${String(p.cantidad).padEnd(6)} ${precioFormatted.padEnd(10)} ${subtotalFormatted.padEnd(10)} ${ivaFormatted.padEnd(10)}`);
});

const total = subtotalGeneral + ivaGeneral;

// Formatear los totales
const subtotalGeneralFormatted = subtotalGeneral.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ivaGeneralFormatted = ivaGeneral.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const totalFormatted = total.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

console.log("============================================");
console.log(`${'Subtotal General:'.padEnd(20)} $${subtotalGeneralFormatted}`);
console.log(`${'IVA Total (19%):'.padEnd(20)} $${ivaGeneralFormatted}`);
console.log(`${'TOTAL A PAGAR:'.padEnd(20)} $${totalFormatted}`);
console.log("============================================");