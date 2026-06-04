// Paso 1: Array con los países que el viajero visitó este año (puede haber repeticiones)
const visitas: string[] = [
	"España",
	"Francia",
	"México",
	"España",
	"Perú",
	"Chile",
	"México",
	"Argentina",
];

// Paso 2: Crear un Set para obtener solo los países únicos
const paisesUnicos: Set<string> = new Set(visitas);

// Paso 3: Obtener la lista ordenada alfabéticamente de países únicos
const paisesOrdenados: string[] = Array.from(paisesUnicos).sort((a, b) =>
	a.localeCompare(b, "es", { sensitivity: "base" })
);

// Paso 4: Mostrar cuántos países distintos visitó y la lista ordenada
console.log("Países visitados (con repeticiones):", visitas);
console.log("Cantidad de países distintos visitados:", paisesUnicos.size);
console.log("Países únicos ordenados alfabéticamente:", paisesOrdenados);

