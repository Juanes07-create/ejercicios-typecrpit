// Array de productos con nombre y días restantes para vencer
const productos = [
  { nombre: "Leche", dias_vencimiento: 5 },
  { nombre: "Yogur", dias_vencimiento: 12 },
  { nombre: "Pan", dias_vencimiento: 3 },
  { nombre: "Queso", dias_vencimiento: 45 },
  { nombre: "Mantequilla", dias_vencimiento: 60 },
];

// Detectar si hay productos con menos de 7 días para vencer
const hayPorVencer = productos.some((producto) => producto.dias_vencimiento < 7);

// Verificar si todos los productos tienen más de 30 días de vida
const todosConVidaLarga = productos.every((producto) => producto.dias_vencimiento > 30);

console.log("¿Hay productos con menos de 7 días para vencer?", hayPorVencer);
console.log("¿Todos los productos tienen más de 30 días de vida?", todosConVidaLarga);
