// Paso 1: Array de empleados con id, nombre y cargo
const empleados = [
  { id: 1, nombre: "Ana", cargo: "Desarrollador" },
  { id: 2, nombre: "Bruno", cargo: "Analista" },
  { id: 3, nombre: "Carla", cargo: "Soporte" },
  { id: 4, nombre: "Daniel", cargo: "Tester" },
  { id: 5, nombre: "Elena", cargo: "Gerente" },
  { id: 6, nombre: "Fernando", cargo: "Diseñador" },
];

// Paso 2: Encontrar al empleado con id 5
const empleadoId5 = empleados.find((empleado) => empleado.id === 5);

// Paso 3: Obtener la posición del empleado con id 5
const posicionId5 = empleados.findIndex((empleado) => empleado.id === 5);

// Paso 4: Verificar si existe algún empleado con cargo 'Gerente'
const existeGerente = empleados.some((empleado) => empleado.cargo === "Gerente");

// Paso 5: Imprimir los resultados
console.log("Empleado con id 5:", empleadoId5);
console.log("Posición de id 5 en el array:", posicionId5);
console.log("¿Existe algún Gerente?", existeGerente);
