// Paso 1: Array de productos con nombre, bodega y unidades
const productos = [
  { nombre: "Arroz", bodega: "A", unidades: 20 },
  { nombre: "Leche", bodega: "B", unidades: 15 },
  { nombre: "Aceite", bodega: "C", unidades: 10 },
  { nombre: "Pan", bodega: "A", unidades: 30 },
  { nombre: "Queso", bodega: "B", unidades: 12 },
  { nombre: "Azúcar", bodega: "C", unidades: 25 },
];

// Paso 2: Usar reduce para sumar unidades por bodega
const unidadesPorBodega = productos.reduce(
  (acumulador, producto) => {
    const bodega = producto.bodega as "A" | "B" | "C";
    acumulador[bodega] += producto.unidades;
    return acumulador;
  },
  { A: 0, B: 0, C: 0 }
);

// Paso 3: Imprimir el resultado
console.log(unidadesPorBodega);
