class Estudiante {
  readonly codigo: string;
  public nombre: string;
  private notas: number[];

  constructor(codigo: string, nombre: string) {
    this.codigo = codigo;
    this.nombre = nombre;
    this.notas = [];
  }

  agregarNota(n: number): void {
    if (n >= 0 && n <= 5) {
      this.notas.push(n);
      console.log(`Nota ${n} agregada para ${this.nombre}.`);
    } else {
      console.log("La nota debe estar entre 0 y 5.");
    }
  }

  promedio(): number {
    if (this.notas.length === 0) {
      return 0;
    }
    const total = this.notas.reduce((acum, nota) => acum + nota, 0);
    return total / this.notas.length;
  }

  aprobado(): boolean {
    return this.promedio() >= 3.0;
  }
}

const estudiante = new Estudiante("E001", "Sofía Gómez");
estudiante.agregarNota(4.0);
estudiante.agregarNota(3.5);
estudiante.agregarNota(2.8);
estudiante.agregarNota(5.0);
estudiante.agregarNota(3.2);

console.log(`Promedio final: ${estudiante.promedio().toFixed(2)}`);
console.log(`¿Aprobado? ${estudiante.aprobado() ? "Sí" : "No"}`);
