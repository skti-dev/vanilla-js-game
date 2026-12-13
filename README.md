# Vanilla JS Game

Jogo de navegador em que o Mario precisa pular o cano que vem na direção dele, feito com HTML, CSS e JavaScript puro.

[![Demo](https://img.shields.io/badge/demo-online-2ea44f)](https://skti-dev.github.io/vanilla-js-game/)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f7df1e?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML-5-e34f26?logo=html5&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

![Mario no alto do pulo, passando por cima do cano](docs/images/pulo.png)

**[Abrir a demo](https://skti-dev.github.io/vanilla-js-game/)** · [Ver outros projetos no hub](https://skti-dev.github.io/portfolio-vue-3/)

## Sobre

Projeto de estudo de animação e detecção de colisão com JavaScript, sem bibliotecas nem build. Não precisa de conta nem chave; abre direto no navegador, no computador ou no celular.

| Facilidade de uso | Status |
|---|---|
| Abre e usa | Funcional |

## Funcionalidades

- Tela inicial com os controles, botão **Iniciar** e os 5 melhores resultados.
- Pulo com as setas do teclado, **Espaço**, clique ou toque na tela.
- Pontuação: cada cano pulado vale 1 ponto, com placar e recorde na tela.
- A velocidade aumenta a cada ponto.
- Dois tipos de cano: o baixo e, a partir de 3 pontos, um mais alto.
- Tela de "Você perdeu!" com a pontuação; o próximo clique ou tecla volta para a tela inicial.
- Melhores resultados salvos no `localStorage` do navegador.

## Imagens

| Correndo | Fim de jogo |
|---|---|
| ![Mario correndo com o cano se aproximando](docs/images/correndo.png) | ![Mario encostado no cano com o sprite de fim de jogo](docs/images/game-over.png) |

## Como usar

### Online

Abra **https://skti-dev.github.io/vanilla-js-game/** e pule quando o cano se aproximar.

### Rodar localmente

Requisitos: só um navegador. Para servir a pasta por HTTP, opcionalmente, Python 3.

```bash
git clone https://github.com/skti-dev/vanilla-js-game.git
cd vanilla-js-game
python -m http.server 8000
```

Abra http://localhost:8000 (ou abra o `index.html` direto no navegador).

| Comando | O que faz |
|---|---|
| `python -m http.server 8000` | Serve os arquivos estáticos na porta 8000 |

## Configuração

Não há variáveis de ambiente. Velocidade, altura e tempo do pulo, chance do cano alto e tamanho do ranking ficam no objeto `CONFIG` no início de `js/script.js`; tamanhos dos elementos são variáveis CSS no início de `css/style.css`.

## Stack

- HTML5
- CSS3 (animações e variáveis)
- JavaScript puro

## Estrutura

```
├── index.html      # tabuleiro com cenário, personagem e cano
├── css/            # layout, animações e variáveis
├── js/             # controles, laço do jogo e colisão
└── images/         # sprites e cenário
```

## Créditos e avisos

- Projeto criado com base no vídeo [Manual de Dev](https://youtu.be/r9buAwVBDhA).
- Os sprites do Mario (`images/mario-gif.gif`, `images/mario-pipe.png`, `images/mario-pipe-body.png`, recortada da anterior, e `images/game-over.webp`) são propriedade da Nintendo, **não** são cobertos pela licença MIT e foram usados apenas para fins de estudo, sem vínculo com a empresa. O mesmo vale para as capturas de tela que os mostram.

## Licença

Código sob a licença MIT. Veja [`LICENSE`](LICENSE).

Os sprites do Mario são da Nintendo e **não** são cobertos pela licença MIT (veja "Créditos e avisos").

---

Feito por [Augusto Seabra](https://github.com/skti-dev) · parte do [hub de projetos](https://skti-dev.github.io/portfolio-vue-3/)
