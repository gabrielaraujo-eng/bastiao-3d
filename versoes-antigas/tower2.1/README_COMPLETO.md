# tower — versão `tower2.1`

Documentação técnica gerada em 07/11/2026. Esta análise usa os arquivos principais da pasta `tower2.1` e ignora backups com prefixo `[backup antes da coleta]`.

## O que foi encontrado

- `game.js` — 35,175 caracteres, 680 linhas, SHA-256 `87f3459ae347`
- `index.html` — 1,621 caracteres, 47 linhas, SHA-256 `e8c15044c70c`
- `style.css` — 3,972 caracteres, 65 linhas, SHA-256 `6bd1030d1d61`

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
- Reparar base: +2 vidas (150)
- Pausar (P)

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
- waveList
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
- rock
- marker
- tip
- drawTower
- buildUI
- updateHUD
- hiKey
- showMenu
- opt

## Diferenças em relação à versão anterior

- `game.js` alterado: 30,178 → 35,175 caracteres; 617 → 680 linhas
- `index.html` alterado: 1,522 → 1,621 caracteres; 45 → 47 linhas
- `style.css` alterado: 3,793 → 3,972 caracteres; 63 → 65 linhas
- rótulos/elementos de interface detectados como novos: `Reparar base: +2 vidas (150)`
- rótulos/elementos de interface ausentes nesta versão: `Velocidade 1x`
- funções detectadas como novas: `rock`, `waveList`

## Controles, conteúdo e descrição manual

- Objetivo do jogo: **a confirmar após jogar**.
- Controles completos: **a confirmar após jogar**.
- Diferenças percebidas pelo jogador: **a confirmar após jogar**.
- Bugs conhecidos: **a confirmar após testar**.

## Observação

Este documento foi gerado por análise dos arquivos e não substitui um teste manual. Diferenças de jogabilidade podem existir mesmo quando os arquivos parecem semelhantes.
