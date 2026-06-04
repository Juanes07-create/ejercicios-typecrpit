abstract class Figura {
  abstract area(): number;
}

class Circulo extends Figura {
  radio: number;

  constructor(radio: number) {
    super();
    this.radio = radio;
  }

  area(): number {
    return Math.PI * this.radio * this.radio;
  }
}

class Rectangulo extends Figura {
  base: number;
  altura: number;

  constructor(base: number, altura: number) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area(): number {
    return this.base * this.altura;
  }
}

class Triangulo extends Figura {
  base: number;
  altura: number;

  constructor(base: number, altura: number) {
    super();
    this.base = base;
    this.altura = altura;
  }

  area(): number {
    return (this.base * this.altura) / 2;
  }
}

const figuras: Figura[] = [
  new Circulo(4),
  new Rectangulo(5, 3),
  new Triangulo(6, 4)
];

for (const figura of figuras) {
  console.log(`Área de ${figura.constructor.name}: ${figura.area().toFixed(2)}`);
}
