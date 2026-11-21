# tower — versão `tower2.2`

Documentação técnica gerada em 07/11/2026. Esta análise usa os arquivos principais da pasta `tower2.2` e ignora backups com prefixo `[backup antes da coleta]`.

## O que foi encontrado

- `game.js` — 45,939 caracteres, 881 linhas, SHA-256 `5cd34bfeb9e8`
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

- `game.js` alterado: 35,175 → 45,939 caracteres; 680 → 881 linhas
- `index.html` alterado: 1,621 → 1,719 caracteres; 47 → 48 linhas
- `style.css` alterado: 3,972 → 4,231 caracteres; 65 → 67 linhas
- rótulos/elementos de interface detectados como novos: `Bastião 3D`, `Bastião 3D — Tower Defense`
- rótulos/elementos de interface ausentes nesta versão: `Bastião`, `Bastião — Tower Defense`
- funções detectadas como novas: `M3`, `add`, `buildWorld`, `cl`, `disposeObj`, `glow`, `mesh`, `mk`, `mkBolt`, `mkEnemy`, `mkFloat`, `mkProj`, `mkRing`, `mkStrike`, `mkTower`
- funções que deixaram de ser detectadas: `drawTower`, `marker`, `rock`, `tip`
- recursos/indicadores novos: Three.js, WebGL
- recursos/indicadores não mais detectados: salvamento

## Controles, conteúdo e descrição manual

- Objetivo do jogo: **a confirmar após jogar**.
- Controles completos: **a confirmar após jogar**.
- Diferenças percebidas pelo jogador: **a confirmar após jogar**.
- Bugs conhecidos: **a confirmar após testar**.

## Observação

Este documento foi gerado por análise dos arquivos e não substitui um teste manual. Diferenças de jogabilidade podem existir mesmo quando os arquivos parecem semelhantes.
