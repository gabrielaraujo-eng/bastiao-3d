# tower — versão `tower2.3`

Documentação técnica gerada em 07/11/2026. Esta análise usa os arquivos principais da pasta `tower2.3` e ignora backups com prefixo `[backup antes da coleta]`.

## O que foi encontrado

- `game.js` — 54,069 caracteres, 1,029 linhas, SHA-256 `f59d01fb605c`
- `index.html` — 1,719 caracteres, 48 linhas, SHA-256 `1b050c26c510`
- `style.css` — 4,231 caracteres, 67 linhas, SHA-256 `aba72c60d8df`

## Interface detectada

Elementos de título, cabeçalho, botões e labels encontrados no HTML:

- ${i + 1}. ${d.n} ${d.cost} ${d.desc}
- ${n}
- Bastião 3D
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
- Bastião 3D — Tower Defense
- Torres
- Chamar onda (Espaço)
- Reparar base: +2 vidas (150)
- Pausar (P)

## Controles detectados no código

- Teclas/eventos encontrados: `w`, `s`, `a`, `d`

## Tecnologias e recursos detectados

- Canvas 2D
- WebGL
- Three.js
- armazenamento local
- áudio/música
- pontuação
- inimigos
- fase/nível
- tempo/cronômetro
- menu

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
- resize
- M3
- glow
- mesh
- buildWorld
- tile
- cl
- disposeObj
- sync
- mk

## Diferenças em relação à versão anterior

- `game.js` alterado: 45,939 → 54,069 caracteres; 881 → 1,029 linhas
- funções detectadas como novas: `P`

## Controles, conteúdo e descrição manual

- Objetivo do jogo: **a confirmar após jogar**.
- Controles completos: **a confirmar após jogar**.
- Diferenças percebidas pelo jogador: **a confirmar após jogar**.
- Bugs conhecidos: **a confirmar após testar**.

## Observação

Este documento foi gerado por análise dos arquivos e não substitui um teste manual. Diferenças de jogabilidade podem existir mesmo quando os arquivos parecem semelhantes.
