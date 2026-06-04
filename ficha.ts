// Definición del type Libro con isbn readonly y géneros opcionales
type Libro = {
  readonly isbn: string;
  titulo: string;
  autor: string;
  paginas: number;
  anio: number;
  generos?: string[];
};

// Creación de dos libros
const libro1: Libro = {
  isbn: "978-9876543210",
  titulo: "El viaje inesperado",
  autor: "Laura Méndez",
  paginas: 320,
  anio: 2018,
};

const libro2: Libro = {
  isbn: "978-1234567890",
  titulo: "Memorias de un programador",
  autor: "Carlos Ramírez",
  paginas: 248,
  anio: 2022,
  generos: ["Tecnología"],
};

// Modificar el año del primer libro
libro1.anio = 2019;

// Agregar un género al segundo libro
libro2.generos = libro2.generos ? [...libro2.generos, "Educación"] : ["Educación"];

// Mostrar ambos libros con todas sus propiedades
console.log("Libro 1:", libro1);
console.log("Libro 2:", libro2);
