# Hollow Creek 24h

Jogo de terror no navegador: o turno da noite numa loja de posto 24 horas, em novembro de 1994.
O jogo inteiro vira um único arquivo HTML (three.js), que abre direto no navegador.

## Como jogar
Abra `entrega/Posto 24h.html` no Chrome ou no Edge.
O roteiro completo do jogo está em `entrega/Hollow Creek - Roteiro do jogo.pdf`.

## Pastas
| Pasta | O que tem |
|---|---|
| `entrega/` | Versão jogável atual, roteiro em PDF e imagens de referência |
| `jogo/` | Código do jogo: `src/` (main.js, heroi.js, cliente.js, extras.js, etapa1.js, audio.js, shaders.js, index.html), `build.sh` e os testes automáticos (`*.cjs`) |
| `cena/` | Scripts que montam o posto, a loja e os fundos; `dados.bin` é o pacote final da cena (malhas, luz gravada, texturas, sons) |
| `heroi/` | Personagem principal: malhas, texturas, esqueleto e ciclos de animação |
| `npc/` | Cliente e carro: modelo, animação da visita ao posto |
| `extras/` | Objetos extras (maçanetas, câmara fria, balde, etapa 1: relógio de ponto, prancheta, caixa) |
| `som/` | Scripts de som e os sons prontos (`som/out`) |
| `art/`, `produtos/`, `assets/` | Texturas, placas, embalagens e a biblioteca de peças |
| `roteiro/` | Fonte do PDF do roteiro |

## Como gerar o jogo de novo
1. `cd jogo && npm install` (three.js, esbuild e fontes).
2. Se mexer em objetos: `python3 extras/etapa1.py` e `python3 extras/extras.py`.
3. `cd cena && python3 junta.py` junta tudo no `dados.bin`.
4. `cd jogo && bash build.sh` gera o HTML final.

Os scripts ainda usam caminhos absolutos do ambiente onde foram feitos (`/home/claude/...`).
Para rodar em outra máquina, troque esses caminhos pelo caminho da sua cópia.

## O que não está aqui
- As bibliotecas de terceiros baixadas (sons Kenney/FilmCow, captura de movimento, MakeHuman), que ocupavam mais de 4 GB. Os sons já prontos estão em `som/out` e as animações prontas em `npc/out` e `heroi/`.
- `node_modules/` (volta com `npm install`).

## Etapas (do roteiro)
- [x] Cenário, iluminação, som, personagem, cliente com carro
- [x] Etapa 1 — Mãos: interagir, pegar, largar, prancheta, relógio de ponto, horário
- [ ] Etapa 2 em diante (ver o PDF)

Arquivos grandes (o pacote da cena, o HTML final, texturas e sons) estão no repositório normal, sem Git LFS; cada um tem menos de 100 MB.


## Etapa 2 — Faxina e prateleira

- **Produtos que se movem:** qualquer produto da loja sai da prateleira e volta para o lugar dele. Cai no chão com física (lata rola), dá para chutar sem querer.
- **Reposição do corredor 3:** a lista está no verso da prancheta (R vira a folha). Cinco caixas do corredor 3 no estoque, mais três de outros corredores. R abre a caixa; segurar E na etiqueta vazia repõe uma atrás da outra. R põe de frente (segurar R passa pela fileira). Prateleira alinhada = bônus no envelope. Uma lata amassada: o jogo guarda o que a pessoa fez com ela.
- **Carrinho de estoque:** leva até quatro caixas; uma roda torta range.
- **Limpeza:** esfregão e balde (botão esquerdo esfrega; E no balde molha e torce; a água escurece e, suja, a mancha só espalha; troca no ralo/torneira do banheiro). Chão molhado por 40 s, com pegadas e escorregão se correr. Pano nos vidros das geladeiras e na pia (esfregar com o mouse). Lixo: tampa, saco, caçamba nos fundos, saco novo.
- Código: `jogo/src/etapa2.js`; modelos: `extras/etapa2.py`; sons: `som/etapa2.py`; cortes no pacote: `cena/cortes2.py`, `cortes3.py`, `cortes4.py`.

## Etapa 3 — Ray entra na loja (andar, escolher, pagar; caixa com troco)

Critério do PDF: *uma venda completa funciona dez vezes seguidas sem travar* — testado duas vezes seguidas com 10 vendas (`jogo/testes_etapa3/t5.js`), incluindo troco a menos (reclamação) e troco a mais (desconto no salário).

**O que entrou**
- Ray sai da animação gravada depois de fechar o tanque, atravessa o pátio desviando da picape, entra pela porta automática (a porta abre para ele e o sino toca), pega o café NITE SHIFT no corredor 2 e, quase sempre, um salgadinho, e põe tudo no balcão. Depois volta para a caminhonete e a animação gravada continua (a troca é misturada em meio segundo).
- Corpo do Ray fora da gravação: ciclos próprios de parado e andando (`npc/ciclos_ray.py`), tronco que dobra, cabeça que olha, mãos em IK segurando os produtos, a carteira, as notas, a sacola.
- Caminhos: grade de 10 cm do mapa de colisão com folga do corpo, A* e corte de cantos; desvia do jogador ("Com licença"); espera a porta abrir.
- Caixa: leitor de balcão (um bipe por produto), console das bombas (bomba 3 com o valor da bomba), TOTAL, dinheiro na mão, tecla de dinheiro (a gaveta abre com o sino e o recibo imprime), guardar notas/moedas na gaveta, tirar o troco (E pega, R devolve), dar o troco na mão dele, destacar o recibo, sacola (pegar na pilha, abrir, encher, entregar no balcão).
- A gaveta virou objeto que se move (`cena/cortes5.py`), com bandeja nova (4 casas de nota com presilha e 5 conchas de moeda). O trilho prende no último centímetro: precisa empurrar duas vezes.
- Visores verdes do operador e do cliente; recibo com os itens, imposto de 6% só na mercadoria, dinheiro e troco.
- Tarefa nova na prancheta: "Atender o cliente no caixa". O cliente só chega depois do ponto batido.
- Sons novos `e3_*` (`som/etapa3.py`).

## Lista de ideias (fora da etapa 3, para as próximas)
- Recibo com uma linha a mais; nota com data no futuro; gaveta barulhenta depois das 3h (partes de terror do caixa).
- Café das urnas servido pelo funcionário ("Café e comida — pedidos nas máquinas que já existem").
- Reposição do café no corredor 2 quando acabar (hoje o Ray leva só salgadinho quando o café some da prateleira).
- Cofre/troco extra quando a gaveta fica sem notas pequenas.
- Maço de cigarro pedido no balcão (buscar no expositor atrás do caixa).
- Meio sanduíche para a Mary Ann na geladeira (noite 1, "Um serviço bem-feito").
