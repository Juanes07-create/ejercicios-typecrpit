interface Conducible {
  velocidadMax: number;
  arrancar(): void;
  detener(): void;
}

class Auto implements Conducible {
  velocidadMax: number;

  constructor(velocidadMax: number) {
    this.velocidadMax = velocidadMax;
  }

  arrancar(): void {
    console.log(`Auto arrancado. Velocidad máxima ${this.velocidadMax} km/h.`);
  }

  detener(): void {
    console.log("Auto detenido.");
  }
}

class Moto implements Conducible {
  velocidadMax: number;

  constructor(velocidadMax: number) {
    this.velocidadMax = velocidadMax;
  }

  arrancar(): void {
    console.log(`Moto arrancada. Velocidad máxima ${this.velocidadMax} km/h.`);
  }

  detener(): void {
    console.log("Moto detenida.");
  }
}

class Bicicleta implements Conducible {
  velocidadMax: number;

  constructor(velocidadMax: number) {
    this.velocidadMax = velocidadMax;
  }

  arrancar(): void {
    console.log(`Bicicleta en movimiento. Velocidad máxima ${this.velocidadMax} km/h.`);
  }

  detener(): void {
    console.log("Bicicleta detenida.");
  }
}

const garage: Conducible[] = [
  new Auto(180),
  new Moto(140),
  new Bicicleta(30)
];

for (const vehiculo of garage) {
  vehiculo.arrancar();
  vehiculo.detener();
}
