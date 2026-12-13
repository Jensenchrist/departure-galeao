# MAPA do código · DEPARTURE

Guia rápido para achar as coisas no `index.html` sem ler o arquivo todo. O arquivo tem mais de 4.200 linhas e os números de linha mudam a cada edição. Por isso, ache tudo pelo nome com `grep -n "^function nome\|^var NOME=" index.html`.
Para ver o que foi feito e quando, consulte o `NOTAS.md`.

## Ferramentas (pasta `tools/`, rodar na raiz do repositório)
| comando | para quê |
|---|---|
| `python3 tools/mkdbg.py` | cria o `dbg.html` com `window.__e(código)` para os testes (fica fora do git) |
| `python3 tools/teste_sobreposicao.py 7 900` | piloto automático a 60× a partir das 7h: sobreposição de aviões, voo no terminal errado (BAD) e pushback travado |
| `bash tools/publicar.sh "mensagem"` | sobe APPV e version.txt, confere a sintaxe, faz commit e push (sem versão leve) |
| `python3 tools/mapa_build.py <velhos/> dia.jpg noite.jpg` | monta o mapa novo do Jeferson (tarde e fechado por cor, tiles HR misturando o mapa velho nítido com o novo, e limpeza dos brilhos das lâmpadas pintados no mapa de noite) |

O Playwright usa o Chrome em `/usr/bin/google-chrome`. Padrão de teste: abrir o `dbg.html`, `#play`, `.df[data-d="facil"]`, depois `__e("reset(dia*1440+h*60);setSpeed(60)")`.
Mapa de vez em mudança: troque `?v=AAAAMMDDx` no index . Tiles HR: `hr/${v}/${k}.jpg?v=N`.

## Coordenadas (mapa Pista/Final = `LAYS[1]`)
> **13/12/2026: mapa novo em pé** (W 780 × H 1685,5, 2 pistas, P01–P11, `dual`/`port`). Os números abaixo são do mapa antigo; os novos estão no `NOTAS.md` (13/12) e no próprio `LAYS[1]`. Imagens: `tools/mapa_build2.py`.

- Unidades: W 703 × H 1765. A imagem `map*.jpg` é retrato (1026×2576, 1,4595 px/unidade) e a `maph_*.jpg` é a mesma girada. Na tela aparece deitado (`ROTM`): **tela x = unidade y**, **tela para cima = unidade x maior**.
- Heading: 0 = −y, 90 = +x, 180 = +y, 270 = −x.
- Pista `rx` 629. Faixa do pátio `lane` = `twy` 329. Conectores y 116 e 1119. `nm` troca o nome 10↔28: a ponta interna "28" aparece como **cabeceira 10**.
- Portões (`STANDS` via `mk()`): `x`,`y` = ponto do bico, `max`/`min` = classe, `lamp` = lâmpada `.gl`, `fuel`/`fs` = caminhão, `tug` = caixa do trator, `remote`, `sg`.
  - P01–P10: T1, de lado, bico para oeste (`sg −1`).
  - R01–R06: remotas, bico para a pista (`sg +1`).
  - B01: T2, de lado.
  - B02–B04: T2, de bico para o terminal: `ax:'y'`, `br` = altura da ligação, `sd` = lado da cauda no pushback.
- `parkPos(f,s)` = centro do avião parado (recuado `PBK`=10 da barra). `headOf(s)`.
- Barras de estacionamento pintadas: `DKB` (2 luzes laranja, classes `dkl dgo/don`). **Nunca usar a classe `.go`**: ela é o botão verde.
- Hangar: `hgV` (porta y 26, x 329). O portão já vem recortado no mapa e `hgDoors()` não desenha nada no LAYS[1]. O mapa novo tem uma 2ª baia acima (x≈462), ainda não ligada.
- Luzes da pista: `lp.edge/th/ap/obs/blue`, e `ap2` = linha nova da cabeceira 10, que acende em `apLights()` durante pouso e decolagem.

## Onde mexer (por assunto)
- **Rotas e companhias:**
  - `AIRLINES`, `BRAND` [cor, destaque], `FLEETR`/`FLEETC` (frota clássica e atual), `MCLS` (classe por modelo), `KIT` (sprite).
  - `EXCL`: modelo só em certas rotas (Concorde, Electra).
  - Listas de rotas: `DOMF`/`DOMN`/`DOMX` (nacionais), `INTL`, `XINT` (internacionais extras), `XNEW` (101 novas, sorteio em `unlockMonth`), `XTAG` (escala: Rio→X→hub).
  - Aeroporto novo precisa de `CITY`, `DUR` (min), `APT` [lat,lon,nome,cidade], `LBL` (rótulo no mapa-múndi), `DOMAP` (se for nacional).
  - Logo em `logos/XX.png`: fundo branco e recorte justo. `HASLOGO` serve para as companhias novas.
- **Linhas e voos:** `buildLines()` → `ALL_LINES`/`LINES` (acordos `camp.deals`). `runs(ln,d)` diz se a linha voa no dia. `mkRot`, `genUpTo`, `linkNext`.
- **Escolha de vaga:**
  - `fits(s, f | cls)` já inclui a regra dos terminais `okT(s,f)`: T2 só internacional (`isIntl`); internacional vai para o T2 ou para a remota, nunca para o T1.
  - `assign`, `moveTo`, `autoStep`, `fromHangar`, `#pickDlg`, `tMsg`.
- **Caminhos:**
  - `landingPath`, `taxiOutPath`, `takeoffPath`, `viaApron`, `fillet`, `mkPath`, `segsAlong`.
  - Pushback: `pushArc` (P/R), `pushB` + `bFwd` (T2 eixo y). Chegada no T2: `bIn`. Marca de pushback: `pbMark`.
- **Separação no táxi:** `taxiSep()`. Folga à frente, vez do pushback, e o trecho ao sul do conector 1119 (T2) funciona como mão única por vez.
- **Hangar:** `toHangar`/`toHangarV`, `fromHangar`, `mxTick` (só sai sem táxi), `hgPos`, `hgHd`.
- **Veículos:** `tugStep`/`tugPath` (trator), `vehRunL` + `GSE` (caminhão de combustível, só em vagas com `fuel`), `fuelT`.
- **Desenho:** `drawPlanes`, `drawLights`, `dockBar`, `gateBtns`, `drawFixed` (lâmpadas `.gl` e % `.pct`; no T2 a % fica atrás da cauda em `.gl.gx`), `hrStep` (tiles HR), `MOODF`.
- **Painéis:**
  - `openDeals(on,'gest')`, que chama `drawDeals`. Abas por `dealTab`: `ag` Agenda (`drawAgenda`), `fin` (`drawFin`), `gest` (`drawGest`), `loan` (`drawLoans`).
  - Capa da companhia: `alCover`. Busca: `#dlQ`.
- **Fotos:** `phFetch` (Commons + Openverse, chave de cache `|5`), `phHTML`, `MYPH` (fotos do usuário só no aparelho).
- **Tempo e economia:** `now` em minutos absolutos, `dateOf(d)`, `DOWS`, `fmt`, `camp.money`, `ledStep`, `fareOf`.
- **Som:** `SFX`, `pk()`, `loop`, `radioToggle`.
- **Salvar:** `snapshot`, `loadGame` (migrações de save antigo ficam aqui), `catchUp`, `setAuto`.

## Armadilhas já vistas
- Uma classe CSS genérica com o mesmo nome de outra (`.go`, `.sl`, `.on`) herda o estilo errado. Prefira nomes próprios.
- `#dlQ` tem `display:block`, então o atributo `hidden` precisa do `#dlQ[hidden]{display:none}`.
- No Safari do iPhone, uma imagem dentro de flex com `max-width/max-height` encolhe errado. Use largura e altura fixas com `object-fit:contain`.
- O mapa de noite do Jeferson pode vir com as luzes do jogo pintadas (print de tela). O `tools/mapa_build.py` limpa as lâmpadas da lista `LAMPS`.
- Antes de publicar, rodar o teste de sobreposição e olhar um print do lugar mexido.
