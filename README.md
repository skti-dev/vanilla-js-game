# vanilla-js-game

[Visitar](https://skti-dev.github.io/vanilla-js-game/)

![image](https://github.com/skti-dev/vanilla-js-game/assets/38216218/9da1da16-45fc-4995-99c9-7dfde2cc8cad)

Jogo de pular obstáculos com o Mario, feito com HTML, CSS e JavaScript puro (sem bibliotecas nem build).

Projeto criado com base no vídeo [Manual de Dev](https://youtu.be/r9buAwVBDhA).

## Como jogar

- O cano vem da direita; pule por cima dele para não bater.
- **Pular:** qualquer seta do teclado (←, ↑, →, ↓) ou **Espaço**, um clique no tabuleiro ou um toque na tela (celular).
- Encostou no cano, é fim de jogo: tudo para e o personagem muda para o sprite de game over.
- Para jogar de novo, recarregue a página (F5).

## Rodar localmente

Não há dependências. Basta abrir o `index.html` no navegador ou servir a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
# ou
python -m http.server 8000
```

## Estrutura

| Caminho | Papel |
|---|---|
| `index.html` | tabuleiro com cenário, personagem e obstáculo |
| `css/style.css` | layout, animações e variáveis (duração do pulo, larguras etc.) |
| `js/script.js` | controles, laço do jogo e detecção de colisão |
| `images/` | sprites e cenário |

## Licença

O código deste repositório está sob a licença MIT (veja [LICENSE](LICENSE)).

Os sprites do Mario (`images/mario-gif.gif`, `images/mario-pipe.png` e `images/game-over.webp`) são propriedade da Nintendo, **não** são cobertos pela licença MIT e foram usados apenas para fins de estudo.
