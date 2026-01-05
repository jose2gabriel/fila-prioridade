"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilaPrioridade = exports.Prioridade = void 0;
var Prioridade;
(function (Prioridade) {
    Prioridade[Prioridade["MUITO_BAIXA"] = 1] = "MUITO_BAIXA";
    Prioridade[Prioridade["BAIXA"] = 2] = "BAIXA";
    Prioridade[Prioridade["NORMAL"] = 3] = "NORMAL";
    Prioridade[Prioridade["ALTA"] = 4] = "ALTA";
    Prioridade[Prioridade["MUITO_ALTA"] = 5] = "MUITO_ALTA";
})(Prioridade = exports.Prioridade || (exports.Prioridade = {}));
class FilaPrioridade {
    constructor(capacidadeMaxima) {
        this.capacidadeMaxima = capacidadeMaxima;
        this.filas = new Map();
        this.filas.set(Prioridade.MUITO_BAIXA, []);
        this.filas.set(Prioridade.BAIXA, []);
        this.filas.set(Prioridade.NORMAL, []);
        this.filas.set(Prioridade.ALTA, []);
        this.filas.set(Prioridade.MUITO_ALTA, []);
    }
    inserir(elemento, prioridade) {
        if (this.estaCheia()) {
            return false;
        }
        this.filas.get(prioridade).push(elemento);
        return true;
    }
    remover() {
        if (this.estaVazia()) {
            return null;
        }
        for (let p = Prioridade.MUITO_ALTA; p >= Prioridade.MUITO_BAIXA; p--) {
            const fila = this.filas.get(p);
            if (fila && fila.length > 0) {
                return fila.shift();
            }
        }
        return null;
    }
    proximo() {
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
    estaVazia() {
        return this.tamanho() === 0;
    }
    estaCheia() {
        return this.tamanho() >= this.capacidadeMaxima;
    }
    tamanho() {
        let total = 0;
        this.filas.forEach(fila => total += fila.length);
        return total;
    }
    limpar() {
        this.filas.forEach(fila => fila.length = 0);
    }
}
exports.FilaPrioridade = FilaPrioridade;
