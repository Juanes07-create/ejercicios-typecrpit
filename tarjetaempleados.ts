// Paso 1: Definición de la interfaz Empleado
interface Empleado {
  nombre: string;
  cargo: string;
  salario: number; // en moneda local
}

// Paso 2: Array de empleados
const empleados: Empleado[] = [
  { nombre: "Laura Gómez", cargo: "Desarrolladora", salario: 3200.5 },
  { nombre: "Mateo Ruiz", cargo: "Diseñador", salario: 2800 },
  { nombre: "Sofía Pérez", cargo: "Gerente de producto", salario: 4500.75 },
  { nombre: "Carlos Díaz", cargo: "QA", salario: 2600 },
];

// Paso 3: Usar map para generar las tarjetas con el formato solicitado
const tarjetas: string[] = empleados.map(
  (e) => `🏷 ${e.nombre} - ${e.cargo} - $${e.salario.toFixed(2)}`
);

// Paso 4: Imprimir cada tarjeta
tarjetas.forEach((t) => console.log(t));
