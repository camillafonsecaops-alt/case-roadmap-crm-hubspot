# Roadmap de implantação de CRM (HubSpot) em dois cenários

Case técnico de processo seletivo: planejar a unificação de Marketing e Vendas de uma consultoria B2B fictícia no HubSpot. Empresa avaliadora, cliente do case e enunciado foram removidos. Trabalho de planejamento: nada foi implantado.

## Problema central
A liderança não sabia, por conta, o que já tinha sido ofertado, contratado ou ainda podia ser vendido.

## Solução: Mapa da Carteira
Somente recursos nativos, sem objeto customizado e sem código na primeira fase.

```mermaid
flowchart LR
  F[Formulários] --> C[Contato]
  C --> R[Rodízio e fluxos]
  C --> E[Empresa]
  E --> N[Negócio: 2 pipelines]
  N --> P[Catálogo e proposta]
  N -->|peso por linha de produto| E
  E --> D[Painéis e BI]
```

**Regra de cobertura:** o negócio recebe um peso (ganho 3, aberto 2, perdido 1). A empresa guarda, por linha de produto, o maior peso entre os negócios (propriedade de agregação). O peso vira status, e a contagem vira um índice de cobertura por conta. Sem histórico, a conta aparece como "não confirmado". A regra foi desenhada sobre a documentação da HubSpot e ainda não rodou em portal.

## Automações desenhadas
| Fluxo | Entrada | Ações | Saída |
|---|---|---|---|
| Rodízio de leads | Formulário ou sinal de compra sem dono | Atribui, cria tarefa, notifica, controla prazo de 1 dia útil e alerta | Primeiro contato |
| Nutrição | Lista de interessados | 3 e-mails com espera e desvio por clique | Negócio, sinal de compra ou descadastro |
| Venda na carteira | Conta com linha não contratada | E-mail da linha, tarefa ao consultor, lembrete | Contratação, negócio aberto ou descadastro |
| Prospecção | Só contas com histórico confirmado | 3 toques espaçados | Abordagem, sinal ou descadastro |

## Método de planejamento
1. **Leitura:** separar fato, decisão, desejo e lacuna. Lacuna que impede estimar vira premissa com dono e data.
2. **Escopo:** Fase 1, Fase 2 ou fora, por valor, esforço e dependência.
3. **Backlog:** 32 tarefas, 139 h estimadas, nenhuma acima de 8 h, com critério de aceite no formato Dado/Quando/Então.
4. **Dependências:** caminho crítico e entregas do cliente.
5. **Capacidade:** tarefas, gestão e reserva sempre dentro do pacote da sprint.
6. **Cenários:** A acelerado (4 sprints) e B sustentável (7 sprints), mesmo escopo, com recomendação condicionada.
7. **Estresse:** redução de capacidade e atraso de dependência, com números e mitigação.
8. **Governança e QA:** RACI, critérios de go-live, 20 riscos com dono e revisão crítica do próprio plano.

## Bagagem técnica aplicada
- Modelo de dados e propriedades calculadas e de agregação no HubSpot.
- Migração: de-para, deduplicação com regra de sobrevivência, importação com associações e auditoria amostral.
- Descadastros e consentimento importados antes de qualquer envio; SPF, DKIM e DMARC antes dos fluxos.
- Limites de licença mapeados, com alternativa sem upgrade para cada item pago.
- Integração com BI por conector certificado ou API.

## Evolução proposta
Qualidade de dados contínua, lead scoring, agente de "próxima oferta" (sugere a linha que falta, com motivo), agente de prospecção, canal de mensagens e ERP.

## Uso de IA
Claude como copiloto, com saídas confrontadas com o enunciado e a documentação oficial e correções registradas.
