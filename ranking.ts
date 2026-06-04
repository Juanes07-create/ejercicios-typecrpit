// Array de jugadores con nombre y puntaje
const jugadores = [
  { nombre: "Ana", puntaje: 85 },
  { nombre: "Bruno", puntaje: 92 },
  { nombre: "Carla", puntaje: 78 },
  { nombre: "Diego", puntaje: 95 },
  { nombre: "Elena", puntaje: 88 },
  { nombre: "Fernando", puntaje: 90 },
];

// Crear una copia ordenada de mayor a menor puntaje sin modificar el array original
const rankingOrdenado = [...jugadores].sort((a, b) => b.puntaje - a.puntaje);

// Obtener el top 3
const top3 = rankingOrdenado.slice(0, 3);

// Mostrar el top 3 con el formato solicitado
console.log("Top 3 jugadores:");
top3.forEach((jugador, index) => {
  console.log(`🏆 ${index + 1}. ${jugador.nombre} - ${jugador.puntaje}`);
});

// Mostrar todos los nombres separados por coma
const nombres = rankingOrdenado.map((jugador) => jugador.nombre).join(", ");
console.log("Nombres ordenados por puntaje:", nombres);
