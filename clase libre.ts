class Libro {
  titulo: string;
  autor: string;
  paginas: number;
  prestado: boolean;

  constructor(titulo: string, autor: string, paginas: number) {
    this.titulo = titulo;
    this.autor = autor;
    this.paginas = paginas;
    this.prestado = false;
  }

  prestar(): void {
    if (!this.prestado) {
      this.prestado = true;
      console.log(`El libro "${this.titulo}" ha sido prestado.`);
    } else {
      console.log(`El libro "${this.titulo}" ya está prestado.`);
    }
  }

  devolver(): void {
    if (this.prestado) {
      this.prestado = false;
      console.log(`El libro "${this.titulo}" ha sido devuelto.`);
    } else {
      console.log(`El libro "${this.titulo}" no está prestado.`);
    }
  }

  estado(): void {
    console.log(`Estado del libro "${this.titulo}": ${this.prestado ? "Prestado" : "Disponible"}`);
  }
}

// Crear dos libros y probar los métodos
const libro1 = new Libro("Cien años de soledad", "Gabriel García Márquez", 417);
const libro2 = new Libro("El principito", "Antoine de Saint-Exupéry", 96);

libro1.estado();
libro1.prestar();
libro1.estado();
libro1.prestar();
libro1.devolver();
libro1.estado();

console.log("------------------------");

libro2.estado();
libro2.prestar();
libro2.estado();
libro2.devolver();
libro2.estado();
