// 1. Definición de la interfaz Producto
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  descuento?: number; // opcional: puede no existir
  descripcion?: string; // opcional: puede no existir
}

// 2. Creación de los dos productos
const productoCompleto: Producto = {
  id: 1,
  nombre: "Auriculares inalámbricos",
  precio: 120,
  descuento: 20,
  descripcion: "Auriculares bluetooth con cancelación de ruido",
};

const productoBasico: Producto = {
  id: 2,
  nombre: "Cargador USB",
  precio: 25,
};

// 3. Función para calcular el precio final con descuento si existe
function calcularPrecioFinal(producto: Producto): number {
  if (producto.descuento) {
    const precioConDescuento = producto.precio - producto.descuento;
    return precioConDescuento >= 0 ? precioConDescuento : 0;
  }
  return producto.precio;
}

// 4. Imprimir cada producto en consola con su precio final
const productos: Producto[] = [productoCompleto, productoBasico];

productos.forEach((producto) => {
  const precioFinal = calcularPrecioFinal(producto);
  const descuentoTexto = producto.descuento ? `${producto.descuento}` : "0";

  console.log("--------------------------------------------------");
  console.log(`ID: ${producto.id}`);
  console.log(`Nombre: ${producto.nombre}`);
  console.log(`Precio original: $${producto.precio}`);
  console.log(`Descuento aplicado: $${descuentoTexto}`);
  console.log(`Precio final: $${precioFinal}`);
  if (producto.descripcion) {
    console.log(`Descripción: ${producto.descripcion}`);
  }
});
