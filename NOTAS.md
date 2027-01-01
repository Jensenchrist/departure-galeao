# Onde paramos · DEPARTURE Galeão

Atualizado em 29/11/2026.

## Regras fixas do Jeferson
- Aviões e veículos andam sempre nas linhas amarelas, com curvas suaves (nada de 90° de uma vez).
- Todo avião sai pela ponta da pista; na pista entra fazendo a curva.
- Nada some do nada: veículos vão até o fim do percurso e estacionam.
- Nada "trepa" em nada (dedos, prédios, placas, outro avião). Espaço entre aviões no táxi é regra.
- Luzes colocadas no jogo batem certinho com as luzes desenhadas no mapa.
- Identidade visual: neo escuro, amarelo `--y`, fonte LED Doto. Originais do Jeferson ficam intactos (trabalhar em cópias).

## Mapa atual (Pista/Final)
- Mapa paisagem 10150×5633 do Jeferson, girado: jogo em retrato W 703 × H 1267, exibido com `ROTM`.
- No celular abre num "andar" (meia altura) com rolagem; botão amarelo encaixa o mapa inteiro.
- Pista em x 629, faixa do pátio em x 329, conectores em y 116 e 1119, nomes internos 10/28 trocados.
- 10 posições de terminal P01–P10 e 6 remotas R01–R06; números pintados no mapa.
- Lâmpada em cada portão: verde livre, vermelha ocupada, pisca quando pronto.
- Hangares nas pontas da faixa; saída do hangar de ré pela linha amarela.
- Imagens: `map*.jpg`, `maph_*.jpg`, `hr/{d,t,n}` (fim de tarde e fechado feitos por cor a partir do dia).

## Operação
- Cartão "Escolher vaga" em grade (estilo Pátio): verde livre, laranja provisória, vermelha ocupada, cinza não cabe.
- Separação no táxi (`taxiSep`): quem tem avião à frente para com folga; pushback em andamento tem a vez; fila de decolagem se forma por ordem de chegada.
- Pushback com curva aberta proporcional ao avião; trator engata, desengata e volta pela linha.
- Só o caminhão de combustível e o pushback se mexem; carros de passeio removidos.
- Tamanho dos aviões guiado pelos aviões pintados no mapa (747 ≈ 112,6; classe 1 ≈ 72,6).
- Luzes de navegação nas pontas das asas (lidas da imagem), beacon com motor ligado, strobes na pista.
- Aviões, caminhões e trator escurecem conforme o horário (tarde, noite, tempo fechado).
- Pernoite: nacionais que chegam depois das 22h dormem no Galeão; embarque só 20 min antes.

## Telas
- LED de cima: relógio; logo abaixo, linha de chegadas (um voo por vez) no estilo do quadro.
- Quadros de Chegadas e Partidas no estilo dos painéis do aeroporto (também no painel lateral).
- Painel único embaixo, escondido; a alça abre as duas fileiras (piloto, velocidade, pausa, negócios, rádio, opções / torre, manutenção, pátio, pouso, decolagem, mapa).
- Manutenção: lista única por urgência.
- Avisos no centro da tela.

## Dinheiro
- Caixa contínuo, sem fechamento do dia: o jogo vira o dia sozinho.
- Gestão › Finanças: Caixa, entrou/saiu nas últimas 24h, Livre para investir, Extrato (cada voo com número).

## Companhias e rotas
- 101 companhias novas bloqueadas; 10 sorteadas no dia 1º de cada mês do jogo.
- Nacionais: GOL, LATAM e Azul completam as capitais; 54 aeroportos regionais sorteados (nenhum no estado do Rio).
- Fotos reais das aeronaves (Wikimedia Commons, com crédito) só nas rotas compradas.
- Planejado: frota real por companhia + kits clássicos (747-300 da Varig etc.). Lista: https://claude.ai/artifact/FHwrtHJ7ZcVkpjy1GDuyY4

## Rádio
- Jazz24, Kiss FM e Lofi Radio, no botão de rádio do painel e no mixer; volume via Web Audio quando a rádio permite.

## Ideias para depois
- Implementar frotas reais e kits clássicos (aguardando desenhos da prioridade 1).
- Tempo ligado à operação; combustível como mercado.


## Frota real (etapa 1) — nov/2026
- `FLEETR[al]` = lista de modelos reais (2026, aproximado; LATAM e Aerolíneas conferidos na web). `MCLS[modelo]` = classe 1–7.
- `realMdl(al,cls,ln.k)` escolhe o modelo da rota (fixo por rota): mesma classe, senão a mais próxima preferindo o menor. `mkRot` ajusta `cls` à classe do modelo e grava `f.mdl`.
- `MSP(modelo)` mapeia para os desenhos existentes: E-Jets → sprite A220 (n1), ATR → n2, A340 → A330 (n8), 737 MAX → 737-800. `vOf/model/mkName` usam `f.mdl` (fotos Commons batem com o modelo real).
- Companhias sem `FLEETR` seguem o sistema antigo (`FLEET`/`VARS`).
- Próximo: kits clássicos quando chegarem os desenhos prioridade 1.

## Rádio no iPhone
- iOS ignora `audio.volume`. Só há controle real se o stream tiver CORS (caminho Web Audio `RCORS/RGAIN`). No elemento simples (`RNORM`) o slider só muta no zero e `radNote()` mostra aviso para usar os botões do aparelho.

## Kit de desenhos 1 (Higgsfield) — 29/nov/2026
- 11 sprites novos `k_*.png` (E195-E2, E190, Dash 8-400, 747-300, MD-11, 737-200, 737-300, 727-200, A300, Fokker 100, DC-10-30), gerados pelo Jeferson com os prompts do doc "Prompts dos desenhos". PNG 1,5× o tamanho de tela, paleta 256 cores.
- `KIT[modelo]=[sprite,w,h,fabricante]` (tamanho de tela ≈ 5,8–6,9 px/m conforme a classe); `MSP` usa o KIT antes do mapeamento antigo.
- Frotas clássicas em `FLEETR` para as companhias extintas: Varig, Vasp, Transbrasil, Cruzeiro, Rio-Sul, Nordeste, BRA, Webjet, Avianca Brasil, Pan Am, Eastern, Braniff, TWA, Northwest, National, LAN Chile, Faucett, AeroPerú, Ecuatoriana, Piedmont, CP Air.
- E190/E195-E2/Dash 8 entram também em Aeroméxico, TAP, United, KLM, Ethiopian.

## Espaçamento no táxi (correção)
- `tick` avança o tempo em subpassos de 0,03 min e roda `taxiSep` em cada um (antes, em velocidade alta, o avião pulava a checagem).
- Pushback só começa com `f._pbOK` (liberado na 1ª avaliação sem bloqueio); antes checa a área do arco (`pbPts`) e o ponto final de outros pushbacks.
- Quem taxia para antes de entrar no arco de um pushback em andamento.

## Kit 2 (29/nov) + farol
- Sprites: k_742 (747-200), k_744 (747-400), k_74sp (747SP), k_343 (A340-300), k_346 (A340-600), k_l10 (L-1011). Halo de alpha baixo (<28) removido antes de escalar.
- Frotas: Pan Am 747SP/747-200, Braniff 747SP/DC-10, TWA L-1011/747-200, Eastern L-1011, Northwest e CP Air 747-200, Conviasa E190/A340-600; Lufthansa e Swiss já usavam A340-300.
- Farol (`.ll`) fica embaixo do avião (z-index 0; img 1; luzes de navegação 2).

## Botão de partida nas posições (29/nov)
- `gateBtns()` (chamado no fim de `drawPlanes`): botão redondo `.gb` com o ícone de decolagem ao lado do nariz de cada posição ocupada (x = s.x + sg·10, y = s.y − 27/30). Cinza (`has`) com avião parado; verde pulsando (`rdy`) quando `isReady(f)`; some (`off`) sem avião. Contra-rotacionado no mapa girado.
- Toque → `openCardUp(f)`: abre o painel de Partidas no cartão do voo subindo de baixo (`.side.fromB`); o × fecha descendo.

## Kit 3 (29/nov) — 15 desenhos
- 707-320B, DC-8, A310, MD-80, Concorde, Caravelle, L-188 Electra, Constellation, Fokker 50, DC-6, Convair 340, Tu-134, Tu-154, Il-62, Il-86 (`k_*.png`). Todos os 32 da lista agora existem.
- Frotas clássicas ampliadas (Varig com Electra/Caravelle/Constellation/707; Pan Am com DC-6/Constellation/707/A310) e novas: Panair, Real, Aeroflot, Cubana, Interflug, Malév, CSA, LOT, CAAC, JAT, Swissair, SAS, Sabena, UTA, Air Inter, BCal, Olympic, Viasa, Mexicana, Austral, LAB, Pluna, Air Afrique, Nigeria Airways, Continental, Western, US Airways, America West, Wardair, Ansett.
- Concorde ainda sem companhia (AF/BA são atuais): entra quando existir a escolha frota atual × clássica.

## Frota atual × clássica por rota (29/nov)
- `FLEETC[al]` = frota clássica das companhias atuais (Air France e British com Concorde, Lufthansa, KLM, Iberia, Alitalia/ITA, TAP, Aerolíneas, TAM, LAN, Avianca, American, United, Delta, Air Canada, Aeroméxico, Copa, Qantas, Singapore, SAA, Turkish, Ethiopian, RAM, Emirates, Qatar, Air China, Swiss, BoA).
- No cartão da rota (Acordos) aparecem dois botões "Frota atual / Frota clássica" com os modelos. Escolha fica em `camp.kit[k]='c'`; `kitC(k)`; `realMdl(al,cls,key,classic)`. Trocar numa rota já comprada muda os voos que ainda não chegaram.
- Avianca: novas rotas compráveis em `XINT`: San Salvador (SAL), Lima (LIM), San José (SJO).
- Regra: Concorde só em AF→CDG e BA→LHR (`CONCAP`, `fleetFor`); nessas rotas a frota clássica é só o Concorde.
- Varig: 12 rotas nacionais compráveis em `XINT` (CNF, GRU, BSB, FLN, SSA, NAT, REC, SLZ, FOR, MAO, BEL, CWB).
- Varig: 20 rotas internacionais históricas compráveis em `XINT` (JFK, LAX, CDG, LHR, FCO, MAD, MXP, ZRH, CPH, OPO, EZE, SCL, MVD, ASU, LIM, BOG, CCS, MEX, LAD, LOS).
- Exclusivos (`EXCL`): Concorde só AF→CDG/BA→LHR; Electra só Varig Rio–São Paulo (GRU e CGH, ponte aérea 3× por dia nova em XINT). Desenho novo do Electra.
- Botão do portão: se o voo está pronto, libera na hora (`depart`) e 1 s depois sobe o cartão; se não está pronto, só abre o cartão.
- Acordos: campo de busca `#dlQ` (fora da lista, não perde o foco). Busca por código, cidade ou companhia (sem acento); até 40 cartões com o nome da companhia em cima.
- Fotos: filtro também pelas categorias do Commons (hangar, interior, manutenção, museu, acidente…), bônus para foto em aeroporto/voo; buscas extras "companhia aircraft" e "companhia airport"; cache |4. Paranair com A319/A320.
- Paranair: frota real CRJ-200/CRJ-900 (provisório com o desenho do Fokker 100 em escala). `mdlFix` também corrige voos ainda não chegados com modelo fora da frota.
- Hangar: avião revisado só sai com o pátio sem táxi (ninguém em departing/arriving/moving/toHg/fromHg fora da pista); espera sem multa. Depois de 40 min esperando, basta não ter ninguém a 320 px da porta.
- Foto própria: botão 📷 no canto da foto (ou "Adicionar foto deste avião" quando o Commons não acha nada). A imagem é reduzida para 900 px e guardada só no aparelho (`departure_myphotos`, chave companhia|modelo); ✕ remove.
- Sons novos (freesound/Pixabay, mono 96k): `piloto_chegada` (toca 1,2 s depois de estacionar, no máx. a cada 12 s), `taxi_pista` (loop enquanto algum avião anda no pátio fora da pista e do pushback), `cabine_voo` (loop enquanto o Mapa de voos está aberto). Cada um tem linha no mixer: "Piloto ao parar no portão", "Avião taxiando no pátio", "Mapa de voos".
- Foto própria: o input de arquivo agora fica no DOM (iOS não dispara `change` em input solto) e a troca é aplicada na hora (`phSwap`).
- Fotos: além do Wikimedia Commons, busca no Openverse (Flickr e outros acervos de licença livre, `api.openverse.org`), junta e ordena por pontuação; até 8 opções no ↻; crédito mostra a fonte. Cache |5.
- Novas cidades (CITY/DUR/APT, duração estimada pela distância): BER, HAM, DUS, STR, EDI, ORD, BOS, DTW, SLC, PHL. 33 rotas novas em XINT para Lufthansa, KLM, British, American e Delta (país de origem + mundo).

## Voos com escala no Rio (2/dez)
- `XTAG=[cia,hub,destino,classes,dias,chega do hub,chega do destino]` → duas linhas por rota com `tag:1` e `to` (k = cia+hub+'-'+destino, um acordo só). Mesmo número de voo na chegada e na saída (KL595 AMS→GIG→EZE; KL597 EZE→GIG→AMS); mesmo modelo nos dois sentidos (maior classe).
- Escala curta: solo = 65% do normal (45–80 min), serviços proporcionais. Saída = chegada + solo.
- `f.to`/`f.durD`; helpers `dA(f)` (destino da partida) e `durD(f)`; painéis, cartão, LED, mapa de voos, combustível e receita usam o destino real. Cartão mostra "Voo com escala no Rio".
- Rotas: KLM AMS–EZE/SCL/LIM, Lufthansa FRA–EZE, British LHR–EZE/SCL, Air France CDG–EZE, Iberia MAD–EZE, TAP LIS–EZE, ITA FCO–EZE, Delta ATL–EZE, American MIA–MVD. Saíram as rotas soltas KLM EZE/SCL/LIM/PTY, Lufthansa EZE, British EZE/SCL.
- Placas de terminal desenhadas no jogo (`TSIGNS`, `.tsg`): bloco preto "T1" + faixa amarela "TERMINAL 1 ↓"; de noite acendem (usa `--nt`). Hoje nas duas entradas do pátio (x 362, y 168 e 1066). T2 ("T2 · TERMINAL 2") entra quando o terminal 2 estiver no mapa.
- Barra de estacionamento (`dockBar`, `.dkb`): 2 luzes laranja na frente de cada posição (26 px à frente do nariz, 14 nas remotas). Pisca alternado quando um avião vem para a posição, fica acesa fixa por 4 min ao parar, apagada no resto.

## Novo aeroporto: Terminal 2 (2/dez)
- Mapa novo do usuário (dia/noite, 2576×1026): o mapa antigo ficou idêntico (escala 1,4595 px/unidade), só cresceu: H 1267 → 1765.
  Tarde e fechado saem do dia por transformação de cor ajustada nos mapas antigos. Tiles HR (hr/d,n,t, 6×14): mapa antigo nítido onde nada mudou + mapa novo ampliado onde mudou (luzes, prédios).
- Hangar 2 removido (hg:[0], só a porta 26).
- Portões B: B01 (de lado, como os P, nariz para oeste) e B02–B04 (de bico para o terminal, eixo y, campos ax:'y', br = altura da ligação, sd = lado da cauda no pushback).
  Pushback do T2 (pushB): ré reta, curva de ré jogando a cauda para sd, depois de frente (bFwd) e curva para a faixa rumo norte. Chegada: bIn.
- Regra: T2 só internacional; internacional vai para T2 e, se cheio, remota; nunca T1. Nacional nunca no T2 (okT, dentro de fits(s,f)).
- Trecho da faixa ao sul do conector 1119 = mão única por vez (taxiSep): quem sai do T2 tem a vez até passar o cruzamento; o pushback no T2 espera quem está entrando.
- Barras de estacionamento pintadas no mapa (DKB): as 2 luzes laranja piscam com o avião vindo e ficam acesas 4 min ao parar. Placas T1/T2 agora pintadas (TSIGNS vazio).
- Luzes de aproximação novas da cabeceira 10 (ap2, x 627,6): sequência rumo à pista durante pousos e decolagens.

## Escandinávia (2/dez)
- Acordos novos: SAS Rio–Oslo (OSL) e Rio–Estocolmo (ARN), DC-8/DC-10-30; Finnair (AY) liberada sempre (como a AeroPerú) com Rio–Helsinque (frota DC-8/DC-10-30/MD-11).
- Frota da SAS virou só longo curso (DC-8, DC-10-30): MD-80 e Caravelle não cruzam o Atlântico.

## Pinturas por companhia (3/dez)
- `LIV` no index: companhia → kits com pintura própria. Arquivo `k_xxx_AL.png`, mesmo tamanho em pixels do kit branco (o desenho é esticado para as proporções do kit). Sem pintura, usa o branco.
- Só aparece com a frota **Clássica** escolhida no acordo (`camp.kit[k]='c'`); a Atual usa A330/A350 etc.
- Alitalia (AZ) pronta: MD-80, DC-8, DC-10-30, MD-11, 747-200. Processo: fundo branco → transparente (flood a partir das bordas), recorte, redimensiona para o tamanho do kit, paleta 255 cores.

## Bases brancas novas (5/dez)
- Auditoria dos sprites: os 34 do `KIT` já eram brancos; nos genéricos, A330-900 (Airbus cls5), 737-700 (Boeing cls1), 737-800 (Boeing cls2) e 767-300 (Boeing cls4) só tinham versão colorida (cauda azul/vermelha/marinho).
- Novos sprites brancos, mesmo estilo dos `n*`: `n12` 737-800, `n13` 737-700, `n14` 767-300, `n15` A330-900. `VARS` agora aponta para eles (um sprite por classe); `p5`, `p5_1`, `b1`, `b1_1`, `b2`, `b2_1`, `b4`, `b4_1` ficam no repositório mas sem uso.
- Decisão: aviões todos brancos e a companhia é identificada pelo logo no fuselagem (em vez de pintura por IA). Os `_AZ` ficam como estão até o logo entrar.
- Pendente: teste do logo no fuselagem (começar pelo 747 com `logos/AZ.png`); CRJ-200/900 ainda usam o desenho do Fokker 100; `n8` tem uma ponta de asa levemente avermelhada.

## Logo no dorso do fuselagem (5/dez)
- Regra: um logo só, centralizado no eixo, no meio do trecho reto do fuselagem, espessura ~46% da largura, lendo da cauda para a proa. Posição calculada da silhueta do sprite (`roofBuild`), sem número por modelo.
- Montado por canvas na hora (cache `COMP`), sem arquivo novo por companhia. `ROOF = {AL:{roof:'#cor', crop:[x0,y0,x1,y1]}}`: companhias com logo no dorso. Hoje: AZ, LH e KL.
- `roof` tinge só a faixa do fuselagem (mantém sombreado e deixa janelas/para-brisa escuros). KL = azul `#00A1DE`.
- Regra de contraste: se a cor dominante do logo é parecida com o fundo (distância RGB < 110), o logo vira de uma cor só (branco sobre escuro, escuro sobre claro). KL sai com logo branco no dorso azul.
- `crop` recorta o logo quando o arquivo tem mais do que a marca (KL: só o "KLM", sem coroa e sem "Royal Dutch Airlines").
- `LIV` ficou vazio: os `_AZ` antigos (pintura por IA) não são mais usados. `pimgP(f)` = sprite simples; `pimg(f)` devolve o composto quando pronto. O elemento do avião troca o `src` sozinho quando o composto fica pronto (`el._ru`).
- Para ligar outra companhia: incluir em `ROOF` (e `roof` se o dorso não for branco). O logo precisa estar carregado (`LOGO[al]`).
- Limite: o texto do logo gira junto com o avião (de cabeça para baixo quando ele aponta para o oeste).

## Logo no dorso: companhias brasileiras e vizinhas (5/dez)
Ligado em `ROOF`: AD Azul, RG Varig (recorte só da palavra), G3 GOL, SC Cruzeiro, VP Vasp, LA LATAM, H2 Sky Airline, LB Lloyd Aéreo Boliviano (além de AZ, LH, KL). Todas com dorso branco. TAM (JJ) não tem arquivo de logo em `logos/`.

## Pinturas feitas à mão (6/dez)
Jeferson pintou à mão: Alitalia em 737-300 (k_733), 747-200 (k_742), 767-300 (n14), A330-900 (n15), DC-10-30 (k_d10), DC-8 (k_dc8), MD-11 (k_md11), MD-80 (k_md80) e Lufthansa em 747-200 e DC-10-30. Arquivos `<base>_AZ.png` / `<base>_LH.png` (mesmo tamanho do sprite base, imagem encaixada e centrada). Ligados em `LIV` (AZ e LH); onde há pintura própria o logo no dorso (`ROOF`) é ignorado (`roofGet` devolve null para URL `_XX.png`). Outros modelos dessas companhias continuam com base branca + logo.

## Lufthansa pintada à mão (6/dez)
Pinturas do Jeferson ligadas em `LIV.LH`: 707-320B (k_703), 747-200 (k_742), 747-8 (n0, sprite genérico classe 7), A310 (k_a31), A330-300 (n8, sprite genérico classe 4), A340-300 (k_343), DC-10-30 (k_d10) e a imagem "Md_80" (formato 727) em k_722. A350-900 (n6) ainda usa base branca + logo.
A350-900 pintado (n6_LH.png) ligado em LIV.LH.

## GOL pintada à mão (6/dez)
737-700 (n13_G3), 737-800 (n12_G3, também padrão do sprite n12) e 737 MAX 8 (n12_G3_737MAX8). LIV aceita chave 'sprite|modelo' para separar modelos que dividem o mesmo sprite.

## Tiles HR sem o mapa velho (6/dez)
- `tools/mapa_build.py` com `MIX=False`: os tiles HR saem só do mapa novo ampliado (Lanczos + nitidez). A mistura com o mapa velho deixava aparecer, de noite, o quartel de bombeiros e as portas de hangar antigas (o escuro escondia a diferença). Para ficar nítido de verdade, precisa de um export em alta do Jeferson (≈4× = 7060×2812 deitado).

## SAS pintada (7/dez)
- DC-10-30 (k_d10_SK) e DC-8 (k_dc8_SK) ligados em `LIV.SK`. Ferramenta nova: `tools/pintura.py <imagem> <sprite_base> <CIA>` (tira o fundo branco, recorta, encaixa centrado no tamanho do sprite base).

## Sky Airline pintada à mão (7/dez)
A320neo (n3_H2) e A321neo (n4_H2) em LIV.H2.

## Cruzeiro pintada (7/dez)
- A300 (k_a30), 727-200 (k_722), 737-200 (k_732), Caravelle (k_crv), Convair 340 (k_cv340) em `LIV.SC` — frota toda da Cruzeiro.

## Paranair pintada à mão (7/dez)
CRJ-200 e CRJ-900 agora têm sprite próprio pintado (k_crj2, k_crj9, KIT), em vez do Fokker 100 reduzido.

## Aerolíneas Argentinas pintada à mão (7/dez)
737-700 (n13_AR), 737-800 (n12_AR), 737 MAX 8 (n12_AR_737MAX8), A330-200 (n8_AR) e E190 (k_e19_AR) em LIV.AR.

## Avianca pintada à mão (11/dez)
A319, A320, A320neo (sprite n3) e A330-200, 787-8 (sprite n8) em LIV.AV e LIV.O6 (Avianca e Avianca Brasil usam as mesmas pinturas; arquivos n3_AV_A319.png etc.). Padrões sem modelo: n3 = A320; n8 = 787-8 (AV) / A330-200 (O6).

## LATAM pintada à mão e correção Avianca 787-8 (11/dez)
LATAM (LA): A320 e A320neo (n3), A321 e A321neo (n4), 787-8 (n14, sprite Boeing classe 4) e 787-9 (n5 e n11, sprites Boeing classe 5). Correção: o 787-8 da Avianca estava ligado ao sprite n8 (Airbus); o certo é n14 porque 787 é Boeing (MSP: /^7/ → VARS.b). Cuidado: modelos 7xx usam VARS.b.

## TWA pintada (12/12)
Pinturas do Jeferson (fundo transparente) em `k_703_TW`, `k_722_TW`, `k_742_TW`, `k_con_TW`, `k_l10_TW`; `LIV.TW` com esses 5 sprites. Antes disso os brancos da TWA foram regerados no Higgsfield com nariz/corcova corrigidos (asas e motores em metal polido). Referências de terminal/finger/hangar/bombeiros ficam em `tools/ref/`.

## Hangar: 2ª baia ligada (12/12)
`LAY[1].hgV` agora tem 2 baias (x 329 e x 461, porta y 26) e `hg:[0,1]`. Baia 2: entra pela faixa x 329, vira no conector y 116 até x 461 e sobe até a porta; sai de ré pela linha x 461, faz a curva de ré para o conector (leste) e volta de frente pelo conector até a faixa. Testado com 2 aviões (entrada/saída) e `teste_sobreposicao.py 7 250` sem sobreposição.

## Menu tipo app (12/dez, noite)
- Primeira mudança da nova forma de jogar: na pista só existe um ícone (bolinhas, canto inferior). Ao tocar, abre a tela de apps: relógio do jogo e calendário em cima (o calendário ainda não é clicável), 6 apps no meio (Chegadas, Partidas, Mapa, Acordos, Administração, Manutenção) e a dock com Ajustes, Piloto automático, Pausa e Rádio.
- Os apps só chamam os botões que já existem (`go()` → `.click()`), então a lógica antiga continua valendo. Os controles antigos (barra de baixo, `#edge`, `#fltTab`, `#mxTab`, `#aqp`) ficam escondidos com `body.lnch`.
- Os pop-ups de Ajustes e Rádio (`#ovOpt`, `#radPop`) sobem acima do botão do menu (`body.lnch #ovDr #ovOpt/#radPop`).
- Bloco novo no fim do script (IIFE `lnch`) e CSS `MENU TIPO APP` no `<style>`.
- Próximos passos combinados: ajustar cada app/ícone um por um; o calendário vai ganhar um clique depois.
- Relógio do menu: painel de aeroporto (6 plaquinhas `.lp-d` em 3 pares `.lp-g`, `flap()` vira metade de cima/baixo, `overflow:hidden` para a plaquinha não sair do cartão).
- Calendário do menu (`cal()`, `#lpCalW`): mês com setas, faixa Dom–Sáb, dias de outros meses apagados, hoje em amarelo, ponto nos dias com voo. Toque num dia → agenda `#cdp` (`cdOpen(d)`, `cdDraw`): faixa da semana, "Voos de hoje" + contagem, cartões chegada→partida (pílula amarela; acesa = em solo agora; cinza = já passou). Dados: `flights` do dia + `LINES` (runs) para dias sem rotação gerada.
- Submenus (`#sub`, `SUBS`, `subOpen(k)`): cada função abre uma tela de apps própria com seções. Primeiro: Ajustes (Velocidade 1×/10×/60×, Som, Mixer, Salvar, Carregar, Reiniciar, Início), chamado pela dock (`sub:'ajustes'`). Itens clicam no botão original (`s`); `x:1` fecha a tela antes (abre diálogo); `tx`/`sv` = ícone próprio. O pop-up antigo `#ovOpt` não abre mais.
- Agenda: cartão em duas linhas (voo + cidade / companhia · avião · vaga `STANDS[i].lab`); lista e faixa da semana só redesenham se mudar (sem pular rolagem). Aba Agenda tirada da Administração.
- Voltar: toda tela aberta pelo menu volta ao menu principal quando fecha (`retArm`/`panelOpen` checa side, deals, mxp, radPop, mixer, slots, wxp, yard, mapa, fltPg). Pausa e Piloto mudam sem fechar o menu (`stay:1`).
- Dock com 5 ícones (Ajustes, Piloto, Pausa, Rádio, Pista = volta à pista; texto "Voltar ao jogo" escondido). Rádio virou submenu (`SUBS.radio`: estações + volume `rg:'#radVol2'`).
- Telas abertas pelo menu em tela cheia (`body.lnch.lnch.lnch` em #deals, #mxp, #wxp, #yard, #mixer, #slots). Cuidado: `.mixer` também é a classe do `#diffDlg` (escolha de dificuldade); nunca aplicar regra genérica em `.mixer`.
- Botão do menu some enquanto alguma tela está aberta.
- Bolinha vermelha de manutenção (`.lpbg`, `badges()`): conta companhias com `mxMin(k)<30`, aparece no app Manutenção e no botão do menu na pista.
- Fechar tela aberta pelo menu: listener de captura nos botões de fechar abre o menu no mesmo toque (sem a pista piscar).
- Acordos virou tela de apps (`acOpen`, via `#sub`): 3 companhias por linha, ícone = cor `BRAND` + placa clara com logo (multiply) + faixa de destaque; ponto amarelo e "x/y rotas" nas companhias com acordo (vêm primeiro). Toque abre, por enquanto, a página antiga da companhia (`dealsAl`) — Jeferson vai definir o que acontece.
- Expansão do Galeão e aeroportos à venda (topo da lista antiga) ainda não estão nessa tela nova.
- Decisão: sem Expansão do Galeão e sem outros aeroportos (tirados da lista de Acordos; código de LAYS[2]/APTS fica, mas sem acesso). Ícone da companhia só com o nome (sem contagem de destinos).
- Ícones de Acordos: ordem alfabética, sem bolinha, logo na placa clara (tint 0,86) sobre a cor da companhia. Testado logo direto na cor (`acLogo`, fica no código sem uso): Jeferson preferiu com a placa.
- Relógio: virada sem 3D (scaleY + sombra, 0,12 s cada metade), sem perspectiva (antes a plaquinha "crescia"). Número centralizado na linha medindo a fonte no aparelho (`fCenter`, variável `--fdy`; no Chrome dá 0, no iPhone corrige a DIN Condensed alta).
- Página da companhia: ‹ (`#dlBk`) volta para a grade nova de Acordos (`acOpen`); o link "‹ Companhias" (`#dlBack`) foi escondido. A lista antiga de companhias não aparece mais.
- Página da companhia: rotas em cartões amarelos quadrados (estilo "your gate is"), 2 por linha, ordem alfabética da cidade (`.rt-c`, `data-rt`). Rota em operação = cartão escuro com borda amarela. Toque abre folha de baixo (`RTSEL`, `.rt-sh`) com o cartão antigo (frota, fechar acordo, + avião, desacordo).
- Agenda de hoje: linha amarela na hora do jogo (`#cdNow`), lista abre rolada até ela; voos que já pousaram (e não estão em solo) ficam escuros/transparentes (`.cd-r.dn`). Partida depois da meia-noite conta como dia seguinte (`dpx`).
- Hangar (escolha da aeronave, `#hgr`, `hgOpen(k,buy)`): "Fechar acordo" na folha da rota abre o hangar com o avião grande (sprite `pimgP`, com pintura `LIV` quando existe) e miniaturas de todos os modelos da companhia (frota atual + clássica, respeitando `EXCL`). Confirma e compra. Rota já em operação: botão "Escolher aeronave" (troca os próximos voos). Escolha salva em `camp.mpick[k]`; `realMdl` usa ela primeiro; `camp.kit[k]='c'` quando o modelo só existe na frota clássica. Botões antigos Frota atual/clássica escondidos na folha. "+ Mais um avião" usa o mesmo modelo.
- Folha da rota em operação: bloco "Aeronave da rota" (sprite + modelo + classe) e botão "Escolher aeronave" com ícone SVG; emojis 📷 trocados por SVG amarelo (`.phi`).
- Frota clássica da LATAM (`FLEETC.LA`: 737-200, 707-320B, 767-300ER) = frota histórica da LAN Chile; aparece no hangar junto com a atual.
- App Pátio no menu (clica no `#edYard` → `openYard`): serviços dos aviões por vaga, tela cheia; fechar volta ao menu.
- Detalhe do voo (Chegadas/Partidas): some o título grande (`.sgn`, `.top`, `#sdC` com `showDetail`); logo maior (52 px), número do voo 34 px, posição em amarelo, horários maiores.
- Letreiro LED: hora à esquerda, data encostada no último quadrinho da direita (vazios no meio, mínimo 2).
- Botão do Pátio (`#ydBtn`) ao lado do menu na pista (par centralizado); Pátio saiu da grade do menu.
- Sem piscar a pista ao voltar de qualquer tela: `MutationObserver` em side/deals/mxp/radPop/mixer/slots/wxp/yard/fmap/fltPg abre o menu antes do desenho (teste com requestAnimationFrame: 0 quadros de pista).
- Quadro de voos (`#fltPg`, `drawFlt`) no modo menu: cartões `.fc` (logo + voo / hora + cidade / status) com botão amarelo do portão à direita (`.fc-g`; sem portão = "--" escuro). Botão: chegada = escolher/trocar vaga (`pick`), partida = serviços (`svc`) ou mover (`move`). Tela cheia, sem título grande/relógio/cabeçalho da tabela.
- Botão Escolher portão (`#gtBtn`) à esquerda do menu na pista: abre o quadro Chegadas (`drawFlt`/`openFlt`); bolinha vermelha = chegadas em aproximação/espera sem vaga. A barra de chegadas sob o relógio (`#cbar`) ficou só para acompanhar (clique bloqueado no modo menu).
- Serviços do voo no estilo widget (`svWidget`, modo menu): topo com ícone brilhante (amarelo → verde quando pronto), "x / 7 prontos" e hora de partida; 7 círculos (`.svw-c`, `data-sv`: ok = verde com ✓, run = anel conic com %, q/wait = tracejado amarelo, idle = cinza) com os ícones dos serviços embaixo; linha com o serviço atual; barra verde de andamento geral. Toque no círculo = mesma ação dos quadrados antigos (fila).
- Regra: não cortar texto. Barra de chegadas com colunas automáticas (status inteiro); serviços, cartões de voo, rota e agenda quebram linha em vez de reticências.
- Quadro de voos: letreiro LED de hora/data no topo (`#fbLed`, desenhado a cada 250 ms com `ledOne` quando `#fltPg` aberto); × de fechar ao lado das abas (antes cortado).
- Arrumar o menu (como no iPhone): segurar 0,48 s num ícone ou widget → modo `#lp.ed` (tudo treme, botão Pronto); arrastar reordena com encaixe (grade principal `#lpGrid` com relógio, calendário e apps; dock `#lpDock` separada). Ordem salva em `localStorage.departure_menu_order` (só no aparelho). No modo de edição os toques não abrem nada; tocar no fundo ou em Pronto termina.
- Fundo dos menus (`--mbg`): preto com malha de pontinhos (13 px) e brilho suave; em #lp, #sub, #cdp, telas cheias, quadro de voos e detalhe do voo. Nome da companhia nos ícones de Acordos quebra linha (sem reticências).

## Nova pista em alta resolução (dez/2026)
- Mapas refeitos dos originais 8799×4724 (Pista/Final Dia/Noite) com `python3 tools/mapa_build2.py Dia.jpg Noite.jpg`: recorta no mesmo quadro antigo (coordenadas 703×1765 intactas), tira as 20 lâmpadas pintadas da noite, base 2 px/unidade e tiles HR 4 px/unidade (`hr/d|n|t`). Cache: `?v=20261213a` (mapas) e `?v=7` (tiles).
- Portões reajustados: lâmpadas P01–P10/B01–B04, narizes P05/P06/P10, T2 B02–B04 (B03/B04 `br` 1320.4), `DKB` remedido.
- O recorte corta a grama nova do topo e a frente curva do terminal central (dá para ampliar a tela depois).
- Caminhão de combustível: casa (onde espera parado) agora fica dentro do caixote listrado do mapa (`FHOME`, `fuelHomes()`, `s.home`): P02–P10 e B01 (P06 no asfalto à direita do caixote, que é estreito demais; P01 já estava livre). B01 abastece pelo lado sem finger (`fs=-1`, âncora `[142,1250]`). P06 ponto de serviço um pouco à direita (carrinho pintado). Trajeto: `v.lead` (reta antes da curva) 28 em P05/P07 para não passar sobre a lâmpada. Conferido com sobreposição desenhada no `map.jpg` (vermelho casa, ciano/magenta serviço do menor/maior avião).
- Pendente (já existia antes): teste de sobreposição às vezes mostra pushback/partida encostando em chegada na faixa x 329 por volta de 07:35–07:45 (intermitente, depende do tráfego sorteado); versão antiga também teve rodada com 84 pushbacks travados.
- Pushback: caixa de espera (`TUGH` → `s.tug`, aplicado em `fuelHomes()` e no `tugBox`) movida para asfalto livre em pé na frente do bico em P01, P05, P07–P09, R01–R05, B02–B04 (antes encostava em finger/listras/linha). Conferido com máscara de obstáculos feita dos tiles HR (`hr/d`, 4 px/unidade): pintura amarela, listras, branco (finger/prédio), escuro, grama. Pushbacks travados no teste: 0.
- Caminhão de combustível: Jeferson não quer em cima de nada, nem das listras amarelas. Com os maiores aviões estacionados não sobra asfalto livre junto a várias vagas (asas vizinhas a ~6 unidades). Decisão pendente (pátio de combustível compartilhado etc.).
- Pinturas da Aerolíneas (`n13_AR`, `n12_AR*`, `n8_AR`, `k_e19_AR`) com realce de nitidez (unsharp 0,6, σ 1); sprites com `?v=5`/`k4`.
- PÁTIO DE COMBUSTÍVEL (decisão do Jeferson): os 17 caminhões esperam numa coluna livre ao lado da faixa, x 362, `DEPOT_Y` (948–1104 e 1139–1163, abaixo da R01), virados para leste (`dep:1`). Viagem `laneTrip`: sai de ré com arco de 90° até a faixa x 329 (`revArc`), segue pela linha amarela, entra de frente até o ponto de serviço; volta igual e entra de frente na vaga do pátio. `vehDepot` (tempo = distância/240 × pathK). Pontos de serviço limpos com `TFIX` (P06 classes 3–4, R06 classes 1–3). `FHOME`/`s.home` não são mais usados.
- Caminhões rodando sob a asa ficam escondidos (camada `#veh` abaixo de `#planes`). Ainda não esperam avião passando na faixa (podem cruzar por baixo de um avião taxiando).
- CAMINHÕES ESCONDIDOS NO TERMINAL (ideia do Jeferson): P01–P10 e B01 ficam dentro do prédio (não desenhados quando parados, `v.term`). No serviço saem pela fachada (`TPATH[lab][cls]` = {fx, p}: caminho calculado por A* na máscara de estruturas dos tiles HR, com o caminhão inteiro conferido: 0 encosto), vão até o ponto de serviço e voltam de ré pelo mesmo caminho (`vehTerm`). Parte dentro do prédio recortada com `clip-path: inset(...)` a partir de `fx`. Dão passagem a avião em movimento (`trkBlocked`, estados `MOVST`). P01 e P06 com ponto de serviço em linha livre (`TFIX`: y 168,5 e 645,5).
- Remotas R01–R06 ainda usam o pátio ao lado da faixa (6 caminhões, `dep`), aguardando decisão do Jeferson.
- Botão redondo de partida em cada vaga (`.gb`, `gateBtns`) escondido no modo menu (a partida fica no cartão do voo / portão).

## 13/12/2026 — grama, finger e rádio
- Caminhões das remotas (R01–R06) agora ficam na grama entre a pista e a R01 (`GRASS`, `GRX=522`), virados para o pátio; saem de frente (`gOut`) e voltam de ré para a vaga (`gBack`).
- Porta dianteira encosta no finger: `DOORX` (x da cabine do finger por portão P01–P10) e `DOORF=.33`, usados em `parkPos`. Trator espera na frente do bico do maior avião da vaga; `TUGDY` desloca um pouco o trator onde o número pintado encosta na linha (P04/P06/P08).
- P09: linha do avião corrigida para y 975.5 (a linha pintada; antes o avião ficava embaixo do finger).
- Rádio: reconecta sozinha quando cai (`radRecon` + vigia a cada 4 s); depois de 4 falhas tenta as outras transmissões.
- Celular deitado (`body.land`): faixa LED fina em cima (`CBH=46`) com relógio, próxima chegada e os 3 botões; mapa inteiro embaixo (zoom 1). Menu: relógio e calendário lado a lado, 6 apps por linha; Acordos 6 por linha. Aviso fixo de piloto automático removido.
- Terminal 2: porta no finger também no B01 (`DOORX`) e B02–B04 (`DOORY`, y da cabine).
- Pendente (conversar antes): configuração de assentos na compra do avião, ajustável por rota.
- Deitado: LED só com o tamanho da hora + data (data encostada no relógio); chegadas ganham o resto da faixa.
- Deitado, menu: relógio e calendário na coluna da esquerda; apps 3 por linha e a barra de baixo na coluna da direita.

## 13/12/2026 — Passagens e limpeza da pista
- Tratores de pushback e caminhões de combustível fora da pista (`NOVEH=true` em `drawVeh`; o código continua lá se voltar).
- Escolher vaga deitado: 7 vagas por linha, tudo numa tela; contornos tracejados das vagas no mapa removidos (`body.land1 .assign .hit`).
- Mapa Em Rota: zoom até 30× (era 8×). O contorno do mapa-múndi é de baixa resolução e fica quadrado bem de perto.
- App **Passagens** (menu): companhias com rota comprada (A–Z) → destinos → o avião da rota.
  - Cabine por rota (`camp.tix[k].cab`): Primeira (passo 2), Executiva (passo 4), Econômica = espaço que sobra (Executiva = 2 lugares, Primeira = 3; Econômica ≥ 30%). Espaço por modelo em `SEATMAX`. Trocar o avião no Hangar volta para a cabine padrão do modelo.
  - Preço por classe (`camp.tix[k].p`), referência `tkRef` pela duração do voo; procura `tkDem` = lugares × perfil do destino (`BIZAP` negócios, `LEIAP` turismo) × dia/mês/horário/satisfação (`tkMul`) × (ref/preço)^elasticidade.
  - Automático (`t.auto`, preço que enche o avião) ou Manual; no Difícil só Manual.
  - Vendas fecham 2 h antes do pouso (`tkLock`, `f.tx`): passageiros definidos, mais gente = desembarque/limpeza/comida/embarque mais longos (`tkSv`).
  - Receita do aeroporto na partida = `fareOf` × `revMul` × (venda do voo ÷ venda padrão da rota, entre 0,25 e 2).
- Hangar: cabine escolhida na compra (`hgCab`, `HG.cab`), salva em `camp.tix[k]` ao confirmar; deitado em duas colunas.
- Menu: app novo entra no fim da ordem salva; durante o arrasto a tela não rola (touchmove com preventDefault).

## 13/12/2026 — mapa novo em pé (2 pistas, 11 portões)
- Mapa do Jeferson `Pista/Final/DIA.png` e `NOITE.png` (4680×10113, 6 px por unidade): `tools/mapa_build2.py` gera `map*.jpg` (1170×2528), `maph_*.jpg` e `hr/{d,t,n}` (512 px = 85,33 unidades, `LAY.hrT`).
- `LAYS[1]` novo: W 780 × H 1685,5, `port:1` (em pé sem girar; deitado gira e as pistas ficam embaixo), `dual:1`, `anyT:1` (qualquer portão serve nacional e internacional), sem remotas e sem T2.
- Pistas: A = decolagem, de dentro (x 258,8, 10L/28R, conectores 274,6 e 806,3); B = pouso, de fora (x 57,2, 10R/28L). Taxiway entre as pistas x 158,6; faixa do pátio x 446,5.
- Pouso (`landingPathD`): vento 10 sai pelo conector de baixo (1383,6) direto para a faixa; vento 28 sai no conector do meio (791,1): portões ao sul do conector do meio vão pela taxiway entre pistas até o conector de baixo, os do norte sobem e cruzam a pista A no alto (y 262), esperando na linha de espera (`P.xk`, `xingBusy`, espera no `taxiSep`).
- Portões P01–P11: bico em x 597,5 (+x), porta no finger (`DOORX` 590,5; P05 sem finger), lâmpadas e barras `DKB` medidas no mapa; classe máx. 6 (P04, P07 e P11 até 7).
- Hangares embaixo: `hgV` x 446,5 e 548,3, porta y 1580, linha `hgJ` 1521,7; um avião por vez manobra na frente deles.
- Luzes: bordas, cabeceiras, aproximação, obstáculo e azuis das taxiways lidas das lâmpadas pintadas (`G[0].lp`, `G[1].lp`).
- Corrigido: o Hangar deitado cobria a tela (faltava `#hgr[hidden]`).
- Ajuste: lâmpadas dos portões nas posições exatas das pintadas (P05 e P06 ficam mais à esquerda); P05 (sem finger) estaciona com o bico na barra amarela.
- Menu: app cuja tela já está aberta por baixo do menu não é mais clicado de novo (o clique fechava a tela e o menu voltava sozinho); `op` em cada app.
- Air Canada: rota nova GIG–Vancouver (YVR), classe 6, seg/qua/sex 21:50 (em `INTL`).
- Escala técnica: `VIA={AKL:'SCL'}` e `routePt` (linha e avião no Em Rota passam por Santiago, 90 min parado); Auckland agora 'Auckland via Santiago', 18h30 (DUR 1110).
- Alitalia: GIG–Milão (MXP) ter/qui/sáb 07:35 e GIG–Veneza via Roma (VCE, escala em FCO, `VIA`) dom/qua 08:40.
- Partidas: avião não sai mais antes da hora — embarque (malas e passageiros) só começa perto do horário e `isReady` exige no máximo 10 min de antecedência.
- Faixa do pátio sem encontro de frente (19/12): pousos andam pela taxiway entre as pistas e entram no pátio pelo conector mais perto do portão (vento 10: meio ou baixo; vento 28: alto ou baixo); esperam na beira (x 371) se houver alguém no sentido contrário (`laneSpan`/`laneOpp`, `P.lk`). Pushback, hangar (ida e volta) e troca de portão também só começam com a faixa livre no sentido contrário; dois pushbacks opostos: sai o mais antigo. Pouso espera no alto se a saída da pista ainda tem fila (`exitBusy`).

## Abas Todos · Nacionais · Internacionais (dez/2026)
- Quadro lateral (`updateBoard`) e painel de voos (`drawFlt`) têm o filtro `BK` ('all'|'nat'|'int') via `kTabs()`, com contagem. Critério: `isIntl(f)`.
- Selo `kTag(f)`: INT (azul) ou REM (laranja, internacional em posição remota). Some na aba Internacionais, exceto REM.

## Ajustes › Data de hoje (dez/2026)
- `resetDate()` (botão escondido `#dateBtn2`, item no submenu Ajustes › Jogo). Move `camp.t0` para que o dia atual do jogo caia na data real; não mexe em dinheiro, acordos, frota nem histórico (as datas do histórico acompanham). Dois toques para confirmar (5 s).
- Como `runs()` depende do dia da semana, os voos `inbound` com chegada a partir de +1 h são trocados por `old` e a grade de hoje e dos dias já gerados é refeita (`mkRot`). Vagas reservadas por voos removidos são liberadas.

## Foto do aeroporto no mapa-múndi (dez/2026)
- Toque numa bolinha (só aeroportos ativos, `fmApts` guardado no desenho) abre `#aptV` em tela cheia: `aptOpen(k)` / `aptPaint(k)`.
- Foto via `aptFetch`: imagens do artigo do aeroporto na Wikipédia em inglês (imagem principal primeiro, filtro BAD tira mapas, logos e fotos de gente; arquivos NonFree fora). Cache em `localStorage.departure_aptph2` (só guarda quando acha). Botão ↻ troca a foto.
- Embaixo: código IATA em Doto amarelo, nome, cidade, duração desde o Galeão e logos das companhias que operam (`LINES`).
- Imagens próprias: `APTIMG={JFK:1}` → `apt/JFK.jpg` (vem antes das fotos da Wikipédia; ↻ alterna entre as duas).
- (20/12) Jeferson pediu: só as imagens que ele manda (`APTIMG`, hoje JFK e GIG). A busca na Wikipédia (`aptFetch`) ficou no código, mas desligada. Sem imagem: fundo escuro com o código.

## Departure II (22/12/2026)
- Jogo novo na pasta `2/` (mapa-múndi, compra de aeroportos). Não mexe no Departure 1. Guia em `2/LEIA-ME.md`.

### Departure II: fila de pouso (22/12/2026)
- Acordo é do aeroporto, não do portão: até 2 por portão (`limite`). O avião só ocupa portão no chão (`st:'gate'`); sem vaga fica em `st:'fila'`, dando voltas no mapa. `escolher/pousa/prioridade/aloca` em `2/regras.js`.
- Voltas com intervalo sorteado (72% a 128% do ciclo). Voos por dia: P 4, M 3, G 2. Aeroportos custam o dobro e pedem 1,5x os pontos.
- Fechado, o jogo só anda com gerente; salário pago na contratação e à meia-noite. 5 jogos salvos (`departure2_jogo`, `_2`…`_5`). Mapa sem brilho no contorno.

### Departure II: horários fixos (22/12/2026)
- Substitui "2 acordos por portão": acordos sem limite, cada um é um voo com `h` (minuto da chegada) e `ds` (dias, bit 0 = segunda). `horarios(o,d,a)` dá sempre as mesmas opções; `juntos()` conta aviões no chão ao mesmo tempo; `agendaH()` desenha a agenda em Portões.
- Preço por voo diário (P 30, M 45, G 75, GG 95 mil × distância × dias/7), +2,5% por acordo que o aeroporto já tem (`SUBE`).
- `migra()` converte jogos antigos: cada acordo vira os voos que fazia por dia.
- O jogador escolhe o portão de cada avião (`r.pt`), antes ou depois de chegar, como no Departure 1. Portão ocupado pode ser reservado. Só com gerente o pouso é automático.

### Departure II: dia e noite no mapa (22/12/2026)
- `mapa.js`: `sol()` dá a posição do Sol pela hora do jogo (Brasília = UTC-3; dia 1 = solstício de dezembro), `sombra()` multiplica o mapa por uma máscara do mundo de 256x142, `luzes()` desenha as cidades de `cidades.json` (GeoNames, CC BY 4.0; [x, y, mil habitantes] em ordem de tamanho).
- Opções: `O.noi` (liga/desliga) e `O.luz` (0 discretas, 1 cheias, 2 sem luzes).
- O fundo do mapa fica guardado em `Fc`, com folga de 90 px, e só é refeito quando preciso.

### Departure II: planta do terminal (23/12/2026)
- Portões viraram a planta do terminal: `terminal(T)` em `2/tela.js` desenha o SVG e põe botões invisíveis (`data-a="g"`) por cima de cada avião. `mostraCd()` rola até o cartão do avião.
- Classe "Grande" (Galeão) agora tem 12 portões, liberados em 4/6/8/12 por status. Velocidade e Opções ficam na barra de baixo (`navv`, `#pvel`).

### Departure II: reserva de portão e tempos de táxi (23/12/2026)
- `reserva(o,g)`: portão prometido (`r.pt`) aparece na planta e fica bloqueado para outros voos; `semDono(r)` = livres sem reserva.
- Som comanda o tempo: `SOM.tocou()` e `SOM.decola()` devolvem segundos, `eventos()` converte com `ritmo()`. `r.tx` = fim do táxi até o portão; `r.sg` = portão ainda ocupado na saída (4 s); `r.out[0]` começa quando o avião decola (cerca de 15 s depois de liberar). Com gerente não há esses tempos.

## Departure II: aeroporto vivo (23/12/2026)
- A tela Portões virou o aeroporto em traço (`2/patio.js`): pista, táxi, pátio e pontes, com os aviões do jogo pousando, taxiando e saindo. `regras.js` continua mandando; o `patio.js` só leva os aviões da tela até onde o jogo diz e segura `r.tx` até encostar (e compensa `r.dep`, para não gerar atraso).
- Tocar no avião abre o cartão dos serviços; portão vazio recebe o avião que está no ar; calendário abre chegadas, agenda e gerente (`PG.ag`).
- 7 desenhos de avião por família (`tipo()`). O mapa continua com o avião de antes.
- Vale para aeroportos com até 12 portões; acima disso segue a planta antiga (`PG.port`).
- **Voltar para a versão anterior:** ramo `departure2-antes-do-aeroporto-vivo` (`git checkout origin/departure2-antes-do-aeroporto-vivo -- 2` e publicar).

## Departure II: barra de ícones e respiro no topo (23/12/2026)
- Barra de baixo com ícones em metal (`IG` em `tela.js`, estilos `#nav` no fim do `estilo.css`).
- Aeroporto encolhido (`Y0=208,Y1=706`, aviões 8% menores) para a barra não cobrir a cabeceira 28.
- O iPhone desfoca o alto da tela até perto de 78 px: nada de texto acima disso.
- **Regra fixa:** no aeroporto (`patio.js`), pouso, táxi, encosto e decolagem andam sempre no ritmo normal. A velocidade do jogo mexe só no relógio e nos serviços, e o serviço só começa com o avião parado no portão.

## Departure II: aeroporto de dia e de noite (26/12/2026)
- `patio.js`: o dia é o mesmo desenho com as cores trocadas (`DC`, `Z()`); a noite tem luzes azuis na borda do táxi (`azuis()`), discretas.
- Vira com o Sol do mapa (`MAPA.noite`), com a sombra atravessando na diagonal em 9 segundos. Opção `O.pat`: 0 dia e noite, 1 sempre noite, 2 sempre dia.
- De dia há uma faixa escura no alto, porque a hora e a bateria do iPhone são sempre brancas.

## Departure II: vento e troca de pista (26/12/2026)
- `vento(k,t)` em `patio.js`: 100 graus (pista 10) e, na maioria das tardes, 280 (pista 28) por algumas horas. Determinístico por dia e aeroporto.
- O tráfego é sempre calculado como pista 10 (`gc`, `vy`); com `VIR` a tela é espelhada na vertical (914 - y). A troca (`pista()`) espera pista e táxi esvaziarem.
- Segunda saída no meio da pista (`YB`) para o atalho na 28. Biruta em (76,457); tocar mostra o vento.
- 26/12: os botões "Pular até" e "Pular a espera" saíram e voltaram no mesmo dia (o irmão do Jeferson sentiu falta). Ficam.

## Departure II · Galeão com dois terminais (26/12/2026)
- Versão anterior ("a perfeita") guardada na branch `departure2-perfeita-26-12`. Para voltar: `git checkout origin/departure2-perfeita-26-12 -- 2`, commit e push. Os jogos salvos são compatíveis nos dois sentidos.
- Só o GIG usa a planta nova (`planta()`, `GAL`, `baseG`, `plantaG`, `portaoG`, `livreG` em `2/patio.js`): mundo de 393x1300 que rola, T1 portões 1 a 6, T2 portões 7 a 12. Qualquer voo para em qualquer portão.
- Agenda na barra de baixo; velocidade no primeiro cartão das Opções; `O.lin` liga e desliga as linhas das rotas no mapa.
- Rodada seguinte: botões de baixo soltos (sem barra e sem texto; ordem Mapa, Portões, Agenda, Nova rota, Gestão, Opções); no Galeão, o aviso de chegada e os recados ficam na faixa do alto, no lugar do nome; texto abaixo de 95 px por causa do borrão do iPhone; biruta em cima da torre (`SX`,`SY`).
- Logos com fundo próprio (Sky, Austrian, US Airways): `MARCA` em `2/tela.js` dá a cor da caixa e a logo em `logos.json` é só o nome, sem fundo. Companhia nova com logo de fundo cheio: fazer igual.
- Regionais (4 portões): desenho oficial novo (`REG`, `bordaR`, `azuisR`, `plantaR` em `2/patio.js`), uma tela só, sem rolagem. `NOVO` = Galeão ou regional (faixa no alto, botões, torre com biruta). Médios (7) e os demais grandes (12) ainda no desenho antigo.
- **Terminal 3 do Galeão (27/12/2026):** obra de R$ 3 mi (`OBRA` em `2/regras.js`), 3 dias de jogo, libera no status 4 com 12 portões. `air.GIG.t3` = minuto em que fica pronta; `t3(k)` 0 não tem, 1 em obras, 2 pronto. Portões 13 a 18 (`X3`, `L3`, `YP` em `2/patio.js`); mundo vai a 1640 de altura só depois de começar a obra. `livreG`/`frente`/`saida` cuidam das linhas divididas. Versão anterior: branch `departure2-antes-terminal-3`.

## Departure II · 27/12 · Nova rota com voos reais
- `2/voos.js`: quem voa para onde (do Galeão, tirado do primeiro Departure), bases das companhias e `EST` (interior → aeroporto principal do estado).
- Interior só abre com a rota até o principal (`porta`), e o voo passa por ele na ida e na volta. Fechar a última rota ao principal encerra os do interior (`presos`).
- Aviões clássicos com o porte certo; acordos antigos guardam o porte em `r.gr`.
- Dias por toque, hora arrastando no gráfico. `freio()`: na velocidade máxima o relógio alivia quando a pista enche.
- Volta: branch `departure2-antes-voos-reais`.
- Acordos do interior antigos também passam pelo principal do estado (`peloPrincipal`, ao carregar o jogo), com valor e horário iguais. Fechar Guarulhos com Congonhas aberto (ou o contrário) só troca a parada (`outroPai`).
- América do Sul completa em `voos.js` (JetSMART, Flybondi, Austral, LAN Chile, Ecuatoriana, Viasa, AeroPerú e as brasileiras históricas). Sem logo ainda, em texto: JA FO AU LN EU VV. Em Companhias, "Ver mais N ainda fechadas" mostra as bloqueadas com o motivo.
- Logos do Jeferson: JetSMART, Flybondi (caixa escura, amarelo some no creme), Austral, LAN Chile, Ecuatoriana (caixa verde-água), Viasa. Script: d2/logos6.py.
- Dias da semana: os sete sempre livres, em qualquer companhia (pedido do Jeferson).
- Portão com tipo (`air[k].tp`, 0 qualquer, 1 nacional, 2 internacional): tocar no número abre `janelaP`, no avião abre os serviços. É preferência (`certos`, `melhorP`), nunca trava. Volta: branch `departure2-antes-portao-tipo`.
- Mapa com barra única em cima (`#topo`: anel do status, caixa, pontos, hora; tocar abre os portões). `#base` virou botão solto embaixo à direita (à espera / pular até / primeira rota). Volta: branch `departure2-antes-barra-unica`. Aviões pintados no pátio: testado, ele preferiu dourados.
- Caribbean: caixa na cor do logo, logo branco e maior (`ALTA` em tela.js = logo em pé).

## Departure II · 28/12 · Chuva e pushback
- `2/clima.js`: nuvens com posição, rumo (vento) e miolo, tudo pela semente `G.cl` e o relógio. `forca(k,t)` no aeroporto, `nivel` 0 a 4, `fechada`/`abre`. Mapa (`nuvens`) e pátio (`ceu`, `cinza`, `chove`) usam a mesma conta. `perdoa`: atraso por chuva não conta. Com o app fechado não há fechamento.
- Pushback articulado: `reboque`, `engate`, `voltaT` em `patio.js`. O avião só empurra depois do engate (`a.te`).
- Volta: branch `departure2-antes-da-chuva`.
- 28/12: `atualiza(g)` em tela.js roda em TODO jogo que abre (via `comeca`). `confere` só roda ao colar código, então migração nova vai em `atualiza`. Escala: `escala`/`PARA` em mapa.js (pousa 25 min no principal). Trator cortado na beirada do prédio (`beira`, `sobPredio`).

## 29/12 (tarde) · Departure II
- Pátio: ao trocar de tela a cena é guardada (`CENA`, `fecha`) e retomada na volta (`retoma`, `adianta`, até 75 s): quem recuava, taxiava ou decolava continua no lugar certo. Antes sumia e ficava só o som.
- Chuva: sem os círculos no chão; três profundidades de gotas (`chove`), com mais gotas, mais longas e mais inclinadas a cada nível.
- Em desenho: aviões do pátio por modelo (aguardando OK).
- Aviões do pátio por modelo (aprovado): `FORMA` em `patio.js` tem [comprimento real, medidas] dos 55 modelos; `molde(o)` desenha, `estica` faz as versões mais longas/curtas, `tipo(m)` devolve o índice em `MODELOS` (0 = A320, padrão dos portões vazios), `TIPO[i].L` é o tamanho no pátio (meia envergadura limitada a 27,7 para não tocar entre pista e táxi). Modelo novo em `MD` precisa de entrada em `FORMA`. Versão anterior: branch `departure2-antes-avioes-modelo`.
- Desvio por temporal: chegada com a pista fechada por mais de 30 min vai para o aeroporto grande aberto mais próximo (`alterna`, `desvia` em `regras.js`), espera e volta quando abre. `r.dv={k,a,b,c}`; o voo segue `st:'in'` com `arr` novo. `valor(r,at)` calcula o pagamento (metade se `r.dv`); se o outro aeroporto for do jogador, a outra metade entra nele. Mapa: `voos()` usa `f.r`, `f.ida`, `f.chao`. Com o app fechado não há desvio. Versão anterior: branch `departure2-antes-desvio`.
- Finger em L (aprovado): `finger(P,fb,k,a,no,meu,K1)` em `patio.js`, usado por todos os terminais. Corredor e cotovelo fixos; só a sanfona anda, até a lateral do modelo (`MOLDE[t].o.w`). Encosta depois de `a.t0` e recolhe com `a.te`, antes do pushback. Versão anterior: branch `departure2-antes-finger-l`.
- Mapa: avião parado (escala ou desvio) usa `lado(id,q)` para achar um lugar livre junto do ponto, sem cobrir nome; vários desviados no mesmo aeroporto viram um avião com contador (`JUNTO`, `f.qt`); parado não acende a rota.
- Pista fechada: sem os X vermelhos (pedido dele); quem avisa é o quadro "Fechado até".
- 01/01: Eastern (EA) ligada com logo; GIG-Miami com DC-10-30 (real, fim dos anos 80), bases MIA ATL JFK MCO. Companhia com `AL[k][3]=0` fica fora do jogo até ter logo.
