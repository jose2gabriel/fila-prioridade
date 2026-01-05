import { FilaPrioridade, Prioridade } from "./FilaPrioridade";

const fila = new FilaPrioridade<string>(5);

fila.inserir("Tarefa comum", Prioridade.NORMAL);
fila.inserir("Erro crítico", Prioridade.MUITO_ALTA);
fila.inserir("Atualização simples", Prioridade.BAIXA);
fila.inserir("Mensagem importante", Prioridade.ALTA);

console.log("Próximo:", fila.proximo());
console.log("Removido:", fila.remover());
console.log("Removido:", fila.remover());
console.log("Tamanho:", fila.tamanho());

fila.limpar();
console.log("Fila vazia?", fila.estaVazia());
