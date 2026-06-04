// Paso 1: Definición de la interfaz Estudiante
interface Estudiante {
  nombre: string;
  promedio: number; // escala 0.0 - 5.0
  asistencia: number; // porcentaje 0 - 100
}

// Paso 2: Array de estudiantes con nombre, promedio y asistencia
const estudiantes: Estudiante[] = [
  { nombre: "Ana", promedio: 4.5, asistencia: 95 },
  { nombre: "Bruno", promedio: 3.9, asistencia: 92 },
  { nombre: "Carla", promedio: 4.0, asistencia: 91 },
  { nombre: "Diego", promedio: 4.7, asistencia: 89 },
  { nombre: "Elena", promedio: 4.2, asistencia: 93 },
  { nombre: "Fernando", promedio: 3.5, asistencia: 97 },
];

// Paso 3: Filtrar los que tienen promedio >= 4.0 y asistencia > 90%
const aprobados: Estudiante[] = estudiantes.filter(
  (e) => e.promedio >= 4.0 && e.asistencia > 90
);

// Paso 4: Calcular cuántos cumplen y obtener sus nombres separados por coma
const cantidad = aprobados.length;
const nombres = aprobados.map((e) => e.nombre).join(", ");

// Paso 5: Mostrar resultados
console.log(`Cantidad de estudiantes que cumplen: ${cantidad}`);
console.log(`Nombres: ${cantidad > 0 ? nombres : "(ninguno)"}`);
