'use strict';
const test = require('node:test');
const assert = require('node:assert');
const tarefas = require('./backlog-exemplo.json');
const { caminhoCritico, encaixar, mapaDaCarteira } = require('./planejar');
const t = (id, horas, ...depende) => ({ id, horas, depende });

test('caminho crítico é a sequência mais longa', () => {
  assert.deepStrictEqual(caminhoCritico([t('A', 2), t('B', 5, 'A'), t('C', 1, 'A'), t('D', 1, 'B', 'C')]), { horas: 8, caminho: ['A', 'B', 'D'] });
});

test('recusa dependência circular e tarefa que não existe', () => {
  assert.throws(() => caminhoCritico([t('A', 1, 'B'), t('B', 1, 'A')]), /circular/);
  assert.throws(() => caminhoCritico([t('A', 1, 'Z')]), /não existe/);
});

test('nenhuma sprint passa da capacidade menos a reserva, e ninguém começa antes do que depende', () => {
  for (const capacidade of [18, 21, 30]) {
    const plano = encaixar(tarefas, { capacidade });
    const onde = new Map(plano.flatMap((s) => s.tarefas.map((id) => [id, s.sprint])));
    assert.strictEqual(onde.size, tarefas.length);
    for (const s of plano) assert.ok(s.horas <= capacidade * 0.85);
    for (const x of tarefas) for (const d of x.depende) assert.ok(onde.get(d) <= onde.get(x.id), `${x.id} antes de ${d}`);
  }
});

test('atraso do cliente empurra o prazo', () => {
  assert.ok(encaixar(tarefas, { capacidade: 30, atraso: { T04: 3 } }).length > encaixar(tarefas, { capacidade: 30 }).length);
});

test('tarefa acima do limite precisa ser dividida', () => {
  assert.throws(() => encaixar([t('A', 40)], { capacidade: 30 }), /dividir/);
  for (const x of tarefas) assert.ok(x.horas <= 8 && /^Dad[oa].*quando.*então/.test(x.aceite), x.id);
});

test('mapa da carteira: vale o negócio mais avançado e não inventa sem histórico', () => {
  const n = [{ linha: 'X', situacao: 'perdido' }, { linha: 'X', situacao: 'ganho' }];
  assert.deepStrictEqual(mapaDaCarteira(['X', 'Y'], n, true), { situacao: { X: 'contratada', Y: 'nunca ofertada' }, cobertura: 50 });
  assert.deepStrictEqual(mapaDaCarteira(['X', 'Y'], n, false), { situacao: { X: 'contratada', Y: 'não confirmado' }, cobertura: null });
});
