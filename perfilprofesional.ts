// Definir el objeto Perfil con nombre, profesión, experiencia y habilidades
const perfil = {
  nombre: "Lucía Torres",
  profesion: "Ingeniera de software",
  experiencia: 6, // años
  habilidades: ["JavaScript", "TypeScript", "Node.js", "React"],
};

// Clonar el perfil usando spread y cambiar nombre y experiencia
const perfilClonado = {
  ...perfil,
  nombre: "Mateo Fernández",
  experiencia: 8,
};

// Imprimir las claves del objeto original con Object.keys
console.log("Claves del perfil original:", Object.keys(perfil));

// Opcional: mostrar ambos perfiles para confirmar los cambios
console.log("Perfil original:", perfil);
console.log("Perfil clonado:", perfilClonado);
