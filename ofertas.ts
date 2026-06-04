// Paso 1: Definir la interfaz Producto
interface Producto {
  nombre: string;
  precio: number; // precio en la moneda local
  descuento: number; // porcentaje entero, p.ej. 25 para 25%
}

// Paso 2: Array de productos con nombre, precio y descuento
const productos: Producto[] = [
  { nombre: "Auriculares", precio: 120, descuento: 25 },
  { nombre: "Teclado", precio: 45, descuento: 10 },
  { nombre: "Monitor", precio: 300, descuento: 30 },
  { nombre: "Mouse", precio: 20, descuento: 20 },
  { nombre: "SSD 1TB", precio: 120, descuento: 50 },
  { nombre: "Cámara", precio: 250, descuento: 15 },
];

// Paso 3: Filtrar productos con descuento mayor a 20%
const ofertas = productos.filter((p) => p.descuento > 20);

// Paso 4: Mostrar cada oferta con precio final formateado
if (ofertas.length === 0) {
  console.log("No hay ofertas con descuento mayor a 20%.");
} else {
  console.log("Ofertas con descuento > 20%:");
  for (const p of ofertas) {
    const precioFinal = +(p.precio * (1 - p.descuento / 100)).toFixed(2);

    // Formatear precios con dos decimales
    const precioOriginalStr = `$${p.precio.toFixed(2)}`;
    const precioFinalStr = `$${precioFinal.toFixed(2)}`;

    console.log(
      `- ${p.nombre}: precio original ${precioOriginalStr}, descuento ${p.descuento}%, precio final ${precioFinalStr}`
    );
  }
}
