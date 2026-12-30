'use strict';
// Caminho crítico, encaixe em sprints e teste de estresse. Tarefa grande demais ou com dependência circular é recusada.
function ordenar(tarefas) {
  const mapa = new Map(tarefas.map((t) => [t.id, t]));
  const ordem = [], estado = new Map();
  const visitar = (id, de) => {
    if (!mapa.has(id)) throw new Error(`${de} depende de ${id}, que não existe`);
    if (estado.get(id) === 'pronto') return;
    if (estado.get(id) === 'abrindo') throw new Error(`Dependência circular em ${id}`);
    estado.set(id, 'abrindo');
    mapa.get(id).depende.forEach((d) => visitar(d, id));
    estado.set(id, 'pronto');
    ordem.push(mapa.get(id));
  };
  tarefas.forEach((t) => visitar(t.id));
  return ordem;
}

// Sequência que define o prazo mínimo: atrasar qualquer uma delas atrasa a entrega.
function caminhoCritico(tarefas) {
  const fim = new Map(), anterior = new Map();
  for (const t of ordenar(tarefas)) {
    const antes = [...t.depende].sort((a, b) => fim.get(b) - fim.get(a))[0];
    fim.set(t.id, t.horas + (antes ? fim.get(antes) : 0));
    anterior.set(t.id, antes);
  }
  let atual = [...fim].sort((a, b) => b[1] - a[1])[0][0];
  const horas = fim.get(atual), caminho = [];
  while (atual) { caminho.unshift(atual); atual = anterior.get(atual); }
  return { horas, caminho };
}

// Encaixa por capacidade. `reserva` fica livre para imprevisto. `atraso` empurra tarefas para depois de uma sprint.
function encaixar(tarefas, { capacidade, reserva = 0.15, atraso = {} }) {
  const util = capacidade * (1 - reserva);
  const usadas = [], onde = new Map();
  const critico = new Set(caminhoCritico(tarefas).caminho);
  const fila = ordenar(tarefas);
  while (fila.length) {
    // Entre as liberadas, primeiro as do caminho crítico.
    const prontas = fila.filter((t) => t.depende.every((d) => onde.has(d))).sort((a, b) => critico.has(b.id) - critico.has(a.id));
    const t = prontas[0];
    if (t.horas > util) throw new Error(`${t.id} não cabe em uma sprint: dividir`);
    let s = Math.max(atraso[t.id] || 0, ...t.depende.map((d) => onde.get(d)), 0);
    while ((usadas[s] || 0) + t.horas > util) s += 1;
    usadas[s] = (usadas[s] || 0) + t.horas;
    onde.set(t.id, s);
    fila.splice(fila.indexOf(t), 1);
  }
  const total = Math.max(...onde.values()) + 1;
  return Array.from({ length: total }, (_, i) => ({ sprint: i + 1, horas: usadas[i] || 0, tarefas: [...onde].filter(([, s]) => s === i).map(([id]) => id) }));
}

// Mapa da Carteira: por linha de produto, vale o negócio mais avançado. Sem histórico confirmado, não afirma nada.
const PESO = { ganho: 3, aberto: 2, perdido: 1 };
function mapaDaCarteira(linhas, negocios, historicoConfirmado) {
  const situacao = Object.fromEntries(linhas.map((l) => {
    const maior = Math.max(0, ...negocios.filter((n) => n.linha === l).map((n) => PESO[n.situacao]));
    return [l, { 3: 'contratada', 2: 'em negociação', 1: 'ofertada e perdida', 0: historicoConfirmado ? 'nunca ofertada' : 'não confirmado' }[maior]];
  }));
  const contratadas = Object.values(situacao).filter((s) => s === 'contratada').length;
  return { situacao, cobertura: historicoConfirmado ? Math.round((contratadas / linhas.length) * 100) : null };
}

module.exports = { ordenar, caminhoCritico, encaixar, mapaDaCarteira };
