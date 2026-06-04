abstract class Animal {
  nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  abstract hacerSonido(): void;

  comer(): void {
    console.log(`${this.nombre} está comiendo.`);
  }
}

class Perro extends Animal {
  constructor(nombre: string) {
    super(nombre);
  }

  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Guau guau!`);
  }
}

class Gato extends Animal {
  constructor(nombre: string) {
    super(nombre);
  }

  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Miau!`);
  }
}

class Vaca extends Animal {
  constructor(nombre: string) {
    super(nombre);
  }

  hacerSonido(): void {
    console.log(`${this.nombre} dice: ¡Muuuu!`);
  }
}

const animales: Animal[] = [
  new Perro("Rex"),
  new Gato("Mishi"),
  new Vaca("Lola")
];

for (const animal of animales) {
  animal.hacerSonido();
  animal.comer();
}
