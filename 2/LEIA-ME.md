# Departure II

Jogo separado do Departure 1, nesta pasta. Endereço: https://jensenchrist.github.io/departure-galeao/2/

- `regras.js`: regras (sem tela, dá para testar com `node ferramentas/bot.js`, ajustando os caminhos)
- `tela.js`: telas, cliques, jogo salvo e copiar/colar progresso
- `mapa.js`: mapa em canvas; `mapa.json` (ladrilhos), `contorno.json` (contorno nítido de perto)
- `som.js`: músicas, efeitos e rádios (rádios só no github.io)
- `dados.js`: aeroportos, companhias e aviões, gerado do Departure 1 por `ferramentas/dados.mjs`
- `version.txt` e `VER` no `index.html`: mudar os dois juntos (e os `?v=`) a cada publicação
- Jogo salvo em `departure2_jogo` e opções em `departure2_opc` (localStorage)
- Combinados: fonte Roboto, mapa limpo (só silhueta do avião), prefixo dos aeroportos, sem caminhões nos serviços, avião de verdade só no painel de portões
