class Pila<T> {
  private elementos: T[] = [];

  apilar(item: T): void {
    this.elementos.push(item);
  }

  desapilar(): T | undefined {
    return this.elementos.pop();
  }

  tope(): T | undefined {
    return this.elementos[this.elementos.length - 1];
  }

  vacia(): boolean {
    return this.elementos.length === 0;
  }
}

const pilaNumeros = new Pila<number>();
pilaNumeros.apilar(10);
pilaNumeros.apilar(20);
pilaNumeros.apilar(30);
console.log("Tope números:", pilaNumeros.tope());
console.log("Desapilado:", pilaNumeros.desapilar());
console.log("Tope luego de desapilar:", pilaNumeros.tope());
console.log("¿Pila números vacía?", pilaNumeros.vacia());

const pilaStrings = new Pila<string>();
pilaStrings.apilar("primero");
pilaStrings.apilar("segundo");
pilaStrings.apilar("tercero");
console.log("Tope strings:", pilaStrings.tope());
console.log("Desapilado:", pilaStrings.desapilar());
console.log("Tope luego de desapilar:", pilaStrings.tope());
console.log("¿Pila strings vacía?", pilaStrings.vacia());
