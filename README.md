# Bastião 3D

> jogo de tower defense em 3D, criado por [Gabriel Lúcio de Araújo](https://github.com/gabrielaraujo-eng).
![Top Language](https://img.shields.io/github/languages/top/gabrielaraujo-eng/bastiao-3d)
![Languages Count](https://img.shields.io/github/languages/count/gabrielaraujo-eng/bastiao-3d)
![Code Size](https://img.shields.io/github/languages/code-size/gabrielaraujo-eng/bastiao-3d)
![Repository Size](https://img.shields.io/github/repo-size/gabrielaraujo-eng/bastiao-3d)

<p align="center">
  <a href="https://gabrielaraujo-eng.github.io/bastiao-3d/">
    <img src="./assets/bastiao-3d-banner.png" alt="Banner de Bastião 3D" width="100%" />
  </a>
</p>

<p align="center"><strong><a href="https://gabrielaraujo-eng.github.io/bastiao-3d/">▶ Jogar Bastião 3D</a></strong></p>

**Bastião 3D** é um tower defense em que você constrói defesas, chama ondas de inimigos e protege o bastião até a última batalha. Planeje a posição das torres e sobreviva às 30 ondas.

## Jogar

- **[Abrir a versão publicada](<https://gabrielaraujo-eng.github.io/bastiao-3d/>)**
- **[Ver o código no GitHub](https://github.com/gabrielaraujo-eng/bastiao-3d)**
- **[Abrir o Arcade Gabriel](https://gabriel-lucio-arcade-c27ec.web.app/)**

A versão atual identificada neste repositório é **2.4** e permanece na raiz do projeto.

## O que foi melhorado nesta separação

Esta versão foi organizada como um projeto independente a partir do jogo publicado, mantendo a versão atual na raiz e o histórico em pastas próprias. Além da documentação própria, foram ajustados:

- título, descrição, autoria e URL canônica para o novo repositório;
- metadados de tema e compartilhamento para navegadores e redes sociais;
- documentação de controles, compatibilidade e arquitetura;
- workflow preparado para publicação no GitHub Pages;
- banner e favicon próprios do jogo;
- remoção dos arquivos de coleta de dados e dos backups técnicos.

**Bastião 3D** preserva as funcionalidades centrais do jogo: O projeto preserva o cenário 3D, construção de torres, ondas de inimigos, recursos, câmera, upgrades, remoção de defesas e objetivo de proteger o bastião.

## Controles

| Ação | Teclado e mouse | Touch |
| --- | --- | --- |
| Construir uma torre | selecionar a torre e clicar no terreno | tocar na torre e no terreno |
| Selecionar defesa | clicar no botão da torre | tocar no botão |
| Chamar a próxima onda | clicar em **Chamar onda** ou `Espaço` | tocar no botão |
| Observar o campo | arrastar e usar o controle de câmera | arrastar na tela |
| Melhorar ou remover | usar os controles da torre selecionada | botões na interface |

O objetivo é proteger o bastião e administrar recursos entre as ondas. A interface mostra a onda atual, o tempo para a próxima onda e o estado das defesas.

## Rodar localmente

O projeto não precisa de build nem de dependências instaladas. Sirva a pasta por HTTP para que os recursos do navegador funcionem normalmente:

```bash
python3 -m http.server 8000
```

Depois abra <http://localhost:8000>. Também é possível usar qualquer servidor estático, como o Live Server do VS Code. Abrir o arquivo diretamente com `file://` pode limitar alguns recursos do navegador.

## Stack

- HTML, CSS e JavaScript client-side; [Three.js r128](https://threejs.org/) para o cenário 3D, câmera, iluminação e torres; sem backend próprio.
- Interface, regras e fluxo principal executados no cliente;
- workflow do GitHub Actions preparado para o GitHub Pages.

Não há backend próprio neste repositório.

## Estrutura

```text
.
├── index.html                 # versão atual do jogo
├── assets/                    # banner e favicon do projeto
├── versoes-antigas/           # versões históricas preservadas
├── README.md                  # documentação do projeto
└── .github/workflows/pages.yml # publicação no GitHub Pages
```

## Privacidade e dados locais

O jogo não envia partidas, pontuação ou dados pessoais para serviços externos. A partida é executada no navegador. O repositório não contém o bloco de coleta de atividade, ranking ou envio de estatísticas que existia em versões anteriores.

## Roadmap

- separar CSS e JavaScript em módulos menores sem alterar a experiência atual;
- adicionar testes de fumaça para a abertura e o fluxo principal;
- revisar o carregamento das dependências CDN e oferecer uma estratégia offline;
- melhorar acessibilidade de menus, diálogos e indicadores da interface;
- adicionar uma página de changelog para as próximas versões.

## Jogos relacionados

- [Aethra Online](https://github.com/gabrielaraujo-eng/aethra-online)
- [SuperMauricio](https://github.com/gabrielaraujo-eng/super-mauricio)
- [Clicker](https://github.com/gabrielaraujo-eng/clicker)
- [Xadrez](https://github.com/gabrielaraujo-eng/xadrez)
- [Cassino Pixel](https://github.com/gabrielaraujo-eng/cassino-pixel)
- [5h no Banheiro](https://github.com/gabrielaraujo-eng/5h-no-banheiro)

## Créditos

Criado por **Gabriel Lúcio de Araújo**. A versão publicada neste repositório é a referência atual desta separação. Os créditos e links do autor também estão disponíveis dentro do jogo quando aplicável.

## Histórico de versões

As versões antigas preservadas foram organizadas em [`versoes-antigas/`](./versoes-antigas/), cada uma em sua própria pasta. A versão atual permanece na raiz e continua sendo a referência publicada.

- `tower1.0`
- `tower2.0`
- `tower2.1`
- `tower2.2`
- `tower2.3`
