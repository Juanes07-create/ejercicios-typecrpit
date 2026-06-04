class Estudiante {
  private _notas: number[];

  constructor(notas: number[] = []) {
    this._notas = [];
    this.notas = notas;
  }

  get notas(): number[] {
    return [...this._notas];
  }

  set notas(notas: number[]) {
    if (notas.every(n => n >= 0 && n <= 5)) {
      this._notas = [...notas];
      console.log("Notas actualizadas correctamente.");
    } else {
      console.log("Las notas deben estar entre 0 y 5. No se aplicaron cambios.");
    }
  }

  get promedio(): number {
    if (this._notas.length === 0) {
      return 0;
    }
    const suma = this._notas.reduce((acum, nota) => acum + nota, 0);
    return suma / this._notas.length;
  }

  get estado(): string {
    return this.promedio >= 3.0 ? "APROBADO" : "REPROBADO";
  }
}

const estudiante = new Estudiante([4.5, 3.2, 2.8, 5.0, 3.7]);
console.log("Notas:", estudiante.notas);
console.log("Promedio:", estudiante.promedio.toFixed(2));
console.log("Estado:", estudiante.estado);

estudiante.notas = [4.0, 3.0, 5.0, 2.5, 4.7];
console.log("Notas actualizadas:", estudiante.notas);
console.log("Promedio:", estudiante.promedio.toFixed(2));
console.log("Estado:", estudiante.estado);

estudiante.notas = [4.0, 6.0, 3.0];
console.log("Intento de asignar notas inválidas:", estudiante.notas);
