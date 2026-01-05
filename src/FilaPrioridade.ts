export enum Prioridade {
  MUITO_BAIXA = 1,
  BAIXA = 2,
  NORMAL = 3,
  ALTA = 4,
  MUITO_ALTA = 5
}

export class FilaPrioridade<T> {
  private filas: Map<Prioridade, T[]>;
  private capacidadeMaxima: number;

  constructor(capacidadeMaxima: number) {
    this.capacidadeMaxima = capacidadeMaxima;
    this.filas = new Map();

    this.filas.set(Prioridade.MUITO_BAIXA, []);
    this.filas.set(Prioridade.BAIXA, []);
    this.filas.set(Prioridade.NORMAL, []);
    this.filas.set(Prioridade.ALTA, []);
    this.filas.set(Prioridade.MUITO_ALTA, []);
  }

  inserir(elemento: T, prioridade: Prioridade): boolean {
    if (this.estaCheia()) {
      return false;
    }

    this.filas.get(prioridade)!.push(elemento);
    return true;
  }

  remover(): T | null {
    if (this.estaVazia()) {
      return null;
    }

    for (let p = Prioridade.MUITO_ALTA; p >= Prioridade.MUITO_BAIXA; p--) {
      const fila = this.filas.get(p);
      if (fila && fila.length > 0) {
        return fila.shift()!;
      }
    }

    return null;
  }

  proximo(): T | null {
    if (this.estaVazia()) {
      return null;
    }

    for (let p = Prioridade.MUITO_ALTA; p >= Prioridade.MUITO_BAIXA; p--) {
      const fila = this.filas.get(p);
      if (fila && fila.length > 0) {
        return fila[0];
      }
    }

    return null;
  }

  estaVazia(): boolean {
    return this.tamanho() === 0;
  }

  estaCheia(): boolean {
    return this.tamanho() >= this.capacidadeMaxima;
  }

  tamanho(): number {
    let total = 0;
    this.filas.forEach(fila => total += fila.length);
    return total;
  }

  limpar(): void {
    this.filas.forEach(fila => fila.length = 0);
  }
}
