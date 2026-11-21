# tower — versão `tower2.0`

Documentação técnica gerada em 07/11/2026. Esta análise usa os arquivos principais da pasta `tower2.0` e ignora backups com prefixo `[backup antes da coleta]`.

## O que foi encontrado

- `game.js` — 30,178 caracteres, 617 linhas, SHA-256 `4d8a140b22a8`
- `index.html` — 1,522 caracteres, 45 linhas, SHA-256 `5c87d8085bf1`
- `style.css` — 3,793 caracteres, 63 linhas, SHA-256 `73da21fd2dbe`

## Interface detectada

Elementos de título, cabeçalho, botões e labels encontrados no HTML:

- ${i + 1}. ${d.n} ${d.cost} ${d.desc}
- ${n}
- Bastião
- Modo
- Mapa
- Dificuldade
- Jogar
- ${win ? 'Vitória!' : 'A base caiu'}
- Continuar jogando (modo infinito)
- Menu principal
- Pausado
- Continuar
- Sair para o menu
- Participar
- Não participar
- Bastião — Tower Defense
- Torres
- Chamar onda (Espaço)
- Pausar (P)
- Velocidade 1x

## Controles detectados no código

- Teclas/eventos encontrados: `w`, `s`, `a`, `d`

## Tecnologias e recursos detectados

- Canvas 2D
- armazenamento local
- áudio/música
- pontuação
- inimigos
- fase/nível
- tempo/cronômetro
- menu
- salvamento

## Funções detectadas

- sfx
- mkPath
- pointAt
- newGame
- startWave
- spawn
- endWave
- dmgEnemy
- burst
- float
- aoe
- stat
- pickTarget
- fire
- hitProj
- act
- deny
- cycle
- update
- draw
- marker
- tip
- drawTower
- buildUI
- updateHUD
- hiKey
- showMenu
- opt
- finish
- begin

## Diferenças em relação à versão anterior

- arquivo adicionado: `game.js`
- `index.html` alterado: 1,388 → 1,522 caracteres; 39 → 45 linhas
- arquivo removido: `script.js`
- `style.css` alterado: 1,137 → 3,793 caracteres; 57 → 63 linhas
- rótulos/elementos de interface detectados como novos: `${i + 1}. ${d.n} ${d.cost} ${d.desc}`, `${n}`, `${win ? 'Vitória!' : 'A base caiu'}`, `Bastião`, `Bastião — Tower Defense`, `Chamar onda (Espaço)`, `Continuar`, `Continuar jogando (modo infinito)`, `Dificuldade`, `Jogar`, `Mapa`, `Menu principal`
- rótulos/elementos de interface ausentes nesta versão: `Jogador 1 (Azul)`, `Jogador 2 (Vermelho)`, `Multiplayer Tower Defense (2 Players)`, `VIDA DA BASE: 20`
- funções detectadas como novas: `act`, `aoe`, `begin`, `buildUI`, `burst`, `callWave`, `cycle`, `deny`, `dmgEnemy`, `draw`, `drawTower`, `endWave`, `finish`, `fire`, `float`
- funções que deixaram de ser detectadas: `gameLoop`
- recursos/indicadores novos: menu, salvamento, áudio/música
- recursos/indicadores não mais detectados: colisão

## Controles, conteúdo e descrição manual

- Objetivo do jogo: **a confirmar após jogar**.
- Controles completos: **a confirmar após jogar**.
- Diferenças percebidas pelo jogador: **a confirmar após jogar**.
- Bugs conhecidos: **a confirmar após testar**.

## Observação

Este documento foi gerado por análise dos arquivos e não substitui um teste manual. Diferenças de jogabilidade podem existir mesmo quando os arquivos parecem semelhantes.
