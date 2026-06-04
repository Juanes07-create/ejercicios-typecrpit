// Paso 1: Definir el array de eventos con descripción y prioridad
const eventos = [
  { descripcion: "Servidor caído", prioridad: "alta" },
  { descripcion: "Actualización de documentación", prioridad: "baja" },
  { descripcion: "Reunión con cliente", prioridad: "media" },
  { descripcion: "Revisión de código", prioridad: "media" },
  { descripcion: "Backup nocturno", prioridad: "baja" },
];

// Paso 2: Usar forEach para imprimir cada evento con el emoji según la prioridad
eventos.forEach((evento, index) => {
  let emoji = "";

  switch (evento.prioridad) {
    case "alta":
      emoji = "🔴";
      break;
    case "media":
      emoji = "🟡";
      break;
    case "baja":
      emoji = "🟢";
      break;
    default:
      emoji = "⚪"; // prioridad desconocida
  }

  console.log(`${emoji} Evento ${index + 1}: ${evento.descripcion}`);
});
