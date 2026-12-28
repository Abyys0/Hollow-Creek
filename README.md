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
