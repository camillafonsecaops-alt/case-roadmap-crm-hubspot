# Roadmap de HubSpot: o que entra, em que ordem e o que quebra o prazo

> Case técnico de processo seletivo: planejar a unificação de Marketing e Vendas de uma consultoria B2B fictícia no HubSpot. Empresa avaliadora, cliente do case e enunciado foram removidos. É trabalho de planejamento: nada foi implantado. **O backlog deste repositório é um recorte refeito com 14 tarefas fictícias**, para mostrar o método funcionando.

## Em um minuto

**O problema não era falta de CRM.** A liderança não sabia, por cliente, o que já tinha sido ofertado, contratado ou ainda podia ser vendido. Por isso o centro da solução é um **Mapa da Carteira**, e não a lista de recursos do HubSpot.

**A decisão que o plano pede da liderança:** ritmo. Mesmo escopo, dois caminhos.

| Cenário | Capacidade | Prazo | Escolho quando |
|---|---|---|---|
| A. Acelerado | 30 h por sprint | 4 sprints | O cliente entrega as bases em dia e tem alguém dedicado |
| B. Sustentável | 18 h por sprint | 6 sprints | O time divide o projeto com a operação |

**O que mais ameaça o prazo não é o esforço, é o cliente.** Testei o cenário A sob pressão:

| Se acontecer | Prazo | Leitura |
|---|---|---|
| Capacidade cai 30% | De 4 para 6 sprints | Renegociar o escopo já na primeira semana |
| Base do cliente atrasa duas sprints | De 4 para 5 sprints, **com uma sprint inteira parada** | Pedir a base antes de assinar a data |

## Caminho crítico

48 das 80 horas estão em uma única sequência. Em horas de trabalho, ela define o prazo mínimo:

```mermaid
flowchart LR
  T01[Entrevistas] --> T02[Etapas e critérios] --> T05[Pipelines] --> T07[Migração de teste] --> T11[Mapa da Carteira] --> T13[Validação] --> T14[Entrada em operação]
  T03[De-para] --> T04[Bases do cliente] --> T07
  T06[Domínio de e-mail] --> T10[Nutrição] --> T13
  T04 --> T08[Descadastros] --> T10
```

A espera pelas bases do cliente não consome horas do projeto, por isso não aparece nesse cálculo. Ela é tratada no teste de estresse, porque um atraso grande muda o caminho crítico.

Automação e painel ficam fora dele. São o que costuma chamar atenção na reunião, e não são o que define a data.

## Mapa da Carteira

Só com recursos nativos na primeira fase, sem objeto personalizado.

1. Cada negócio recebe um peso: ganho 3, aberto 2, perdido 1.
2. A empresa guarda, por linha de produto, o maior peso, com propriedade de agregação.
3. O peso vira situação: contratada, em negociação, ofertada e perdida ou nunca ofertada.
4. A contagem vira a cobertura da conta.

**Sem histórico confirmado, a conta aparece como "não confirmado".** Dizer "nunca ofertada" por falta de registro mandaria o consultor oferecer o que o cliente já recusou.

A regra foi desenhada sobre a documentação da HubSpot e ainda não rodou em portal.

## O que foi entregue no case

| Frente | Conteúdo |
|---|---|
| Escopo | Fase 1, fase 2 e fora, por valor, esforço e dependência |
| Backlog | 32 tarefas, 139 h, nenhuma acima de 8 h, aceite em Dado/Quando/Então |
| Cenários | A com 4 sprints e B com 7, com recomendação condicionada |
| Governança | Responsáveis, critérios para entrar em operação e 20 riscos com dono |
| Automações | Rodízio, nutrição, venda na carteira e prospecção |
| Dados | De-para, regra de sobrevivência, associações e auditoria por amostra |

## Cinco riscos que eu trataria primeiro

| Risco | Sinal antecipado | Resposta |
|---|---|---|
| Base do cliente chega tarde ou incompleta | De-para sem resposta em 3 dias úteis | Migrar primeiro a carteira ativa |
| Envio para quem pediu descadastro | Base sem coluna de consentimento | Nenhum fluxo liga antes dessa carga |
| Recurso exige licença superior | Item sem alternativa nativa no desenho | Alternativa escrita para cada item pago |
| Time volta para a planilha | Negócio atualizado só na véspera da reunião | Reunião comercial feita dentro do CRM |
| Escopo cresce durante a construção | Pedido novo sem tarefa removida | Troca, não soma |

## Como o planejamento é conferido

O código recusa plano ruim: dependência circular, tarefa que não cabe na sprint, sprint acima da capacidade menos 15% de reserva e tarefa sem critério de aceite.

```bash
npm run relatorio   # caminho crítico, cenários e estresse
npm test            # 6 testes
```

Node.js 20 ou mais novo, sem dependências. Backlog em [`backlog-exemplo.json`](backlog-exemplo.json).

## Uso de IA

Claude como copiloto, com saídas confrontadas com o enunciado e a documentação oficial e correções registradas.
