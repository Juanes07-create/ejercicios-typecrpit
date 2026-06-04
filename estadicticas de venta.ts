// Array de ventas con id, vendedor, monto y región
const ventas = [
  { id: 1, vendedor: "Ana", monto: 1200, region: "Norte" },
  { id: 2, vendedor: "Bruno", monto: 800, region: "Sur" },
  { id: 3, vendedor: "Carla", monto: 1500, region: "Centro" },
  { id: 4, vendedor: "Diego", monto: 950, region: "Norte" },
  { id: 5, vendedor: "Elena", monto: 1700, region: "Sur" },
  { id: 6, vendedor: "Fernando", monto: 1300, region: "Centro" },
];

// Encontrar la venta de mayor monto
const ventaMayorMonto = ventas.reduce((max, venta) =>
  venta.monto > max.monto ? venta : max,
  ventas[0]
);

// Calcular el total por región usando reduce
const totalesPorRegion = ventas.reduce(
  (acumulador, venta) => {
    acumulador[venta.region] = (acumulador[venta.region] ?? 0) + venta.monto;
    return acumulador;
  },
  { Norte: 0, Sur: 0, Centro: 0 }
);

// Listar vendedores únicos sin duplicados
const vendedoresUnicos = [...new Set(ventas.map((venta) => venta.vendedor))];

console.log("Venta de mayor monto:", ventaMayorMonto);
console.log("Totales por región:", totalesPorRegion);
console.log("Vendedores únicos:", vendedoresUnicos);
