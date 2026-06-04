// Array de cursos con código, nombre, créditos y aprobado
const cursos = [
  { codigo: "CS101", nombre: "Fundamentos de programación", creditos: 4, aprobado: true },
  { codigo: "MA204", nombre: "Cálculo II", creditos: 5, aprobado: false },
  { codigo: "FA301", nombre: "Física general", creditos: 4, aprobado: true },
  { codigo: "HI110", nombre: "Historia del arte", creditos: 3, aprobado: false },
  { codigo: "BD205", nombre: "Bases de datos", creditos: 3, aprobado: true },
];

// Imprimir todos los cursos formateados
console.log("Cursos registrados:");
cursos.forEach((curso) => {
  console.log(
    `- ${curso.codigo}: ${curso.nombre}, Créditos: ${curso.creditos}, Aprobado: ${curso.aprobado ? "Sí" : "No"}`
  );
});

// Filtrar los cursos aprobados
const cursosAprobados = cursos.filter((curso) => curso.aprobado);

// Calcular el total de créditos aprobados
const creditosAprobados = cursosAprobados.reduce((total, curso) => total + curso.creditos, 0);

// Calcular el porcentaje de cursos aprobados respecto al total
const porcentajeAprobados = (cursosAprobados.length / cursos.length) * 100;

console.log(`\nTotal de créditos aprobados: ${creditosAprobados}`);
console.log(`Porcentaje de cursos aprobados: ${porcentajeAprobados.toFixed(2)}%`);
