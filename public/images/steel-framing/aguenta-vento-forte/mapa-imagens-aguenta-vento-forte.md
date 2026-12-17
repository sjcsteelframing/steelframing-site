# Mapa de Imagens — Página "Steel Frame aguenta vento forte?"
**URL da página:** `https://www.steelframing.com.br/steel-framing/aguenta-vento-forte/`
**Pasta local:** `C:\Claude\SteelFraming\Site\public\images\steel-framing\aguenta-vento-forte\`

---

## IDENTIDADE VISUAL DE REFERÊNCIA

| Elemento | Valor |
|---|---|
| Azul principal (áreas maiores) | `#0d2740` (navy) |
| Azul secundário | `#173d5f` (navy2) |
| Âmbar/dourado (destaques) | `#c99a3d` (amber) |
| Texto escuro | `#1d2935` (ink) |
| Fundo claro | `#f5f7f8` (bg) |
| Tipografia | Inter / Poppins (bold nos destaques) |

**Estética geral:** Técnica e limpa. Fotografia real preferível a ilustração genérica. Luz natural. Estruturas de aço visíveis. Sem elementos "faça-você-mesmo" ou materiais precários — transmitir engenharia de precisão.

---

## BLOCO 1 — HERO DO SITE (obrigatórias)

### IMG-01 — Hero Desktop
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `hero-steel-frame-aguenta-vento-forte.webp` |
| **Dimensões** | 1920 × 1080 px (mínimo), preferencialmente 2560 × 1080 |
| **Proporção** | 16:9 |
| **Formato** | WebP (com PNG como fallback) |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/hero-steel-frame-aguenta-vento-forte.webp` |
| **Caminho alternativo (PNG)** | `/images/steel-framing/aguenta-vento-forte/hero-steel-frame-aguenta-vento-forte.png` |
| **Peso máximo** | 300 KB |

**O que mostrar:**
Estrutura metálica de Light Steel Framing em construção, capturada em ângulo dramático (contra-plongée ou perspectiva ampla). Idealmente ao ar livre, com céu com nuvens pesadas ou ventos visíveis ao fundo. Os perfis galvanizados devem ser o foco central — mostrar a rigidez e a precisão da estrutura. Não precisa haver vento real na foto; a ideia é transmitir solidez estrutural frente a um ambiente climático.

**Tratamento fotográfico:**
- Lado esquerdo da imagem: escuro a 92% de opacidade (o overlay do hero já está no CSS — `rgba(5,20,33,.92)` na esquerda até `rgba(5,20,33,.08)` na direita)
- Foto pode ser levemente mais clara e saturada no lado direito, onde fica a estrutura
- Não colocar texto na foto — o texto é sobreposto via HTML
- Sem marcas d'água ou logos visíveis na estrutura

**Referências de busca (stock / IA):**
- `light steel framing construction site wide angle dramatic sky`
- `steel frame building structure under construction open sky`
- `galvanized steel studs frame assembly construction`

---

### IMG-02 — Hero Mobile
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `Mobile_hero-steel-frame-aguenta-vento-forte.webp` |
| **Dimensões** | 800 × 900 px |
| **Proporção** | ~9:10 (quase quadrado, levemente vertical) |
| **Formato** | WebP (com PNG como fallback) |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/Mobile_hero-steel-frame-aguenta-vento-forte.webp` |
| **Peso máximo** | 150 KB |

**O que mostrar:**
Pode ser recorte central/superior da mesma foto do desktop, ou foto diferente com enquadramento vertical mostrando a estrutura de baixo para cima — transmite altura e solidez. O ponto de interesse principal deve estar no terço central da imagem (não no canto) pois o overlay escurecerá os bordos.

---

## BLOCO 2 — IMAGENS DE CONTEÚDO (dentro do artigo)

As imagens de conteúdo são opcionais, mas as marcadas ⭐ têm maior impacto na compreensão do leitor e no SEO por imagem.

---

### IMG-03 — Mapa de Zonas de Vento do Brasil ⭐
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `mapa-zonas-vento-nbr6123-brasil.webp` |
| **Dimensões** | 960 × 640 px |
| **Proporção** | 3:2 |
| **Formato** | WebP |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/mapa-zonas-vento-nbr6123-brasil.webp` |
| **Alt text (HTML)** | `Mapa do Brasil com as zonas de velocidade básica do vento conforme NBR 6123:2023` |
| **Legenda no artigo** | `As isópletas da NBR 6123:2023 dividem o Brasil em faixas de velocidade básica do vento (Vo), de 30 m/s no litoral interior ao Sul até 50 m/s em regiões do Nordeste.` |
| **Seção onde aparece** | Seção "Onde você mora importa" |

**O que mostrar:**
Mapa simplificado do território brasileiro com gradiente de cores por região indicando as faixas de Vo (velocidade básica do vento) da NBR 6123:2023. Escala aproximada:
- Verde (30 m/s): interior sul, partes de SP, MG
- Amarelo (35–40 m/s): nordeste interior, partes do litoral
- Laranja (45 m/s): litoral nordestino
- Vermelho (50 m/s): pontas do nordeste, litoral norte

Incluir legenda de cores e referência "NBR 6123:2023" no rodapé do mapa. Paleta do mapa pode ser independente da paleta do site, desde que seja legível.

**Produção:**
Este mapa existe em versão simplificada na própria NBR 6123. Pode ser redesenhado como infográfico limpo usando ferramentas como Canva, Figma, ou gerado via IA com prompt preciso.

---

### IMG-04 — Diagrama de Contraventamento em X ⭐
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `diagrama-contraventamento-x-steel-frame.webp` |
| **Dimensões** | 960 × 640 px |
| **Proporção** | 3:2 |
| **Formato** | WebP |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/diagrama-contraventamento-x-steel-frame.webp` |
| **Alt text** | `Diagrama mostrando contraventamento em X em painel de Light Steel Framing` |
| **Legenda** | `O contraventamento em X — fitas de aço em diagonal — absorve as forças horizontais do vento e impede a deformação do painel estrutural.` |
| **Seção onde aparece** | Seção "Contraventamento: o que mantém a estrutura de pé" |

**O que mostrar:**
Diagrama técnico/isométrico de um painel de LSF (wall panel) mostrando:
- Montantes verticais (studs) em aço galvanizado
- Guias horizontais (tracks) no topo e na base
- Fitas de aço em diagonal formando um X entre os montantes
- Setas indicando a direção da força do vento lateral

Estilo: técnico mas acessível. Fundo neutro (branco ou `#f5f7f8`). Cores dos elementos: azul `#0d2740` para perfis, âmbar `#c99a3d` para as fitas de contraventamento. Labels opcionais em português.

---

### IMG-05 — Diagrama de Ancoragem na Fundação
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `diagrama-ancoragem-steel-frame-fundacao.webp` |
| **Dimensões** | 960 × 640 px |
| **Proporção** | 3:2 |
| **Formato** | WebP |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/diagrama-ancoragem-steel-frame-fundacao.webp` |
| **Alt text** | `Detalhe técnico da ancoragem da estrutura de Steel Frame na fundação de concreto` |
| **Legenda** | `O hold-down e os chumbadores transferem as forças de tração e cisalhamento do vento diretamente para a fundação — sem esse vínculo, a estrutura pode deslizar ou tombar.` |
| **Seção onde aparece** | Seção "Ancoragem: onde a estrutura encontra a fundação" |

**O que mostrar:**
Corte transversal (seção) mostrando a transição entre fundação de concreto e a base da parede de LSF:
- Radier ou viga baldrame em concreto
- Guia inferior (track) parafusada sobre impermeabilização
- Chumbadores/hold-downs conectando a guia ao concreto
- Montante em aço galvanizado apoiado sobre a guia
- Setas indicando forças: horizontal (vento) e vertical (tração)

Estilo: corte técnico com hachuras para o concreto, elementos de aço em azul. Rótulos em português.

---

### IMG-06 — Foto de Cobertura com Estrutura LSF Visível
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `cobertura-steel-frame-estrutura.webp` |
| **Dimensões** | 960 × 600 px |
| **Proporção** | 8:5 |
| **Formato** | WebP |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/cobertura-steel-frame-estrutura.webp` |
| **Alt text** | `Estrutura de cobertura em Light Steel Framing com ripas de aço galvanizado antes da telha` |
| **Legenda** | `A cobertura é o ponto mais vulnerável ao vento. A ancoragem de cada terça ao frechal, e do frechal à estrutura da parede, precisa ser projetada para a velocidade do vento local.` |
| **Seção onde aparece** | Seção "Cobertura: o ponto mais vulnerável" |

**O que mostrar:**
Foto ou renderização de estrutura de telhado em LSF, mostrando as térceas (ripas) de aço galvanizado sobre as paredes, antes da instalação das telhas. Ângulo que permita ver a geometria da cobertura e os elementos de fixação (parafusos, conectores). Céu ao fundo (pode ser limpo ou com nuvens).

---

## BLOCO 3 — IMAGENS PARA INSTAGRAM

Paleta e estilo para Instagram: mais impactante visualmente que o site. Texto em destaque. Fundo `#0d2740` ou foto escurecida. Âmbar `#c99a3d` para elementos de destaque. Tipografia Poppins Bold.

---

### INSTA-01 — Post Feed (Carrossel — Capa)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-feed-capa-aguenta-vento-forte.png` |
| **Dimensões** | 1080 × 1080 px |
| **Proporção** | 1:1 (quadrado) |
| **Formato** | PNG |

**Layout:**
- Fundo: foto escura de estrutura LSF em construção (a mesma do hero, recortada e escurecida)
- Overlay: gradiente escuro `rgba(5,20,33,0.80)` cobrindo toda a imagem
- Texto principal (centro-superior): `"Steel Frame aguenta vento forte?"` em Poppins Bold, branco, ~60px
- Subtexto (centro): `"Sim. E tem norma e engenharia para provar."` em Inter Regular, branco 80% opacidade, ~28px
- Ícone âmbar: pequeno ícone de vento ou seta diagonal no canto superior esquerdo
- Rodapé: faixa em `#c99a3d` com `steelframing.com.br` em branco, 18px
- Logo SF discreto (marca d'água) no canto superior direito

---

### INSTA-02 — Post Feed (Carrossel — Slide 2: A pergunta)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-feed-slide2-pergunta.png` |
| **Dimensões** | 1080 × 1080 px |
| **Formato** | PNG |

**Layout:**
- Fundo sólido `#0d2740`
- Texto grande (2/3 superior): `"Vento de 120 km/h destrói uma casa em Steel Frame?"` em Poppins Bold branco, ~52px, centralizado
- Texto resposta (1/3 inferior): `"Depende. Do projeto, da ancoragem e de onde você mora."` em Inter Regular, cor âmbar `#c99a3d`, ~30px
- Divisória: linha horizontal fina em âmbar separando pergunta da resposta
- Rodapé: `steelframing.com.br` em cinza claro

---

### INSTA-03 — Post Feed (Carrossel — Slide 3: Zonas de Vento)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-feed-slide3-zonas-vento.png` |
| **Dimensões** | 1080 × 1080 px |
| **Formato** | PNG |

**Layout:**
- Fundo `#f5f7f8` (claro — slide de contraste no meio do carrossel)
- Título: `"Onde você mora define o vento de projeto"` em Poppins Bold `#0d2740`, ~44px, topo
- Mini-mapa do Brasil simplificado no centro, com gradiente de cores por zona de vento (similar ao IMG-03 mas mais estilizado)
- Legenda com 3 faixas: 30 m/s / 40 m/s / 50 m/s com retângulo de cor correspondente
- Fonte da norma: `"NBR 6123:2023"` em label âmbar
- Rodapé: `steelframing.com.br` em `#0d2740`

---

### INSTA-04 — Post Feed (Carrossel — Slide 4: Contraventamento)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-feed-slide4-contraventamento.png` |
| **Dimensões** | 1080 × 1080 px |
| **Formato** | PNG |

**Layout:**
- Fundo `#0d2740`
- Título: `"O X que salva a estrutura"` em Poppins Bold branco, ~52px, topo
- Diagrama central: versão simplificada do diagrama de contraventamento em X (IMG-04) — versão clean, com fitas em âmbar sobre painel azul escuro
- Texto abaixo do diagrama: `"Fitas de aço em diagonal absorvem a força horizontal do vento. Sem elas, o painel cede."` em Inter Regular branco, ~26px
- Rodapé: `steelframing.com.br`

---

### INSTA-05 — Post Feed (Carrossel — Slide 5: CTA Final)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-feed-slide5-cta.png` |
| **Dimensões** | 1080 × 1080 px |
| **Formato** | PNG |

**Layout:**
- Fundo: foto de estrutura LSF concluída (casa pronta, exterior), escurecida com overlay `rgba(5,20,33,0.75)`
- Texto principal: `"Estrutura calculada resiste. Estrutura mal projetada cede."` em Poppins Bold branco, ~48px, centralizado
- Subtexto: `"Leia o artigo completo com NBR 6123, zonas de vento e checklist de projeto."` em Inter Regular, branco 80%, ~24px
- Botão falso (rectangle): `#c99a3d` com texto `"steelframing.com.br/steel-framing/aguenta-vento-forte/"` em branco Bold
- Logo SF no topo

---

### INSTA-06 — Stories / Reels (Vertical)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-stories-aguenta-vento-forte.png` |
| **Dimensões** | 1080 × 1920 px |
| **Proporção** | 9:16 (vertical) |
| **Formato** | PNG |

**Layout:**
- Fundo: foto de estrutura LSF em construção, vertical (recortada ou diferente do hero), escurecida
- Zona segura (evitar 250px do topo e 400px do rodapé para não cobrir interface do Instagram)
- Área de segurança central (1080 × 1270 px):
  - Topo da zona segura: `"NOVA PUBLICAÇÃO"` em Inter 600, âmbar, 24px, maiúsculas
  - Título: `"Steel Frame aguenta vento forte?"` em Poppins Bold, branco, ~72px, centralizado
  - Corpo: `"NBR 6123:2023 · Zonas de vento · Contraventamento · Ancoragem"` em Inter Regular, branco 70%, 28px
  - Ícone de arrastar para cima (↑) em âmbar
  - URL: `steelframing.com.br/aguenta-vento-forte` em Inter SemiBold branco, 26px
- Logo SF no centro-alto da zona segura

---

### INSTA-07 — Post Único (Alternativo ao Carrossel)
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `instagram-post-unico-aguenta-vento-forte.png` |
| **Dimensões** | 1080 × 1350 px |
| **Proporção** | 4:5 (vertical — máximo permitido no feed) |
| **Formato** | PNG |

**Layout:**
- Fundo: foto de estrutura em construção com céu dramático, escurecida
- Texto topo: `"Steel Frame resiste"` em Poppins Light branco, 40px (peso leve — contraste com bold abaixo)
- Texto destaque: `"a vento forte?"` em Poppins Black branco, 80px
- Linha âmbar horizontal (2px, 200px de largura, centralizada)
- Corpo central: `"Sim — quando o projeto respeita a NBR 6123:2023, o contraventamento é calculado e a ancoragem é executada corretamente."` em Inter Regular branco 85%, 26px, max-width 80%
- Rodapé: faixa âmbar com `"Leia o artigo em steelframing.com.br"` em branco Bold

---

## BLOCO 4 — OG IMAGE (Compartilhamento social)

### IMG-07 — Open Graph / Social Card
| Campo | Valor |
|---|---|
| **Nome do arquivo** | `og-aguenta-vento-forte.png` |
| **Dimensões** | 1200 × 630 px |
| **Proporção** | ~1.91:1 |
| **Formato** | PNG |
| **Caminho no site** | `/images/steel-framing/aguenta-vento-forte/og-aguenta-vento-forte.png` |

**O que mostrar:**
Similar ao hero do site, mas com texto sobreposto diretamente na imagem (pois o OG card não tem CSS). Fundo foto escurecida. Texto:
- `"Steel Frame aguenta vento forte e tempestade?"` em Bold branco, lado esquerdo
- Subtítulo: `"NBR 6123, contraventamento e ancoragem — o que o projeto precisa ter"` em Regular branco 80%
- Logo SF pequeno canto superior esquerdo
- URL `steelframing.com.br` canto inferior direito, cinza claro

**Nota:** Esta imagem já está referenciada no `<meta property="og:image">` do HTML da página. O caminho exato é `/images/steel-framing/aguenta-vento-forte/og-aguenta-vento-forte.png`.

---

## RESUMO GERAL

| # | Nome do arquivo | Tipo | Dimensões | Prioridade |
|---|---|---|---|---|
| IMG-01 | `hero-steel-frame-aguenta-vento-forte.webp` | Hero site desktop | 1920×1080 | 🔴 Obrigatória |
| IMG-02 | `Mobile_hero-steel-frame-aguenta-vento-forte.webp` | Hero site mobile | 800×900 | 🔴 Obrigatória |
| IMG-03 | `mapa-zonas-vento-nbr6123-brasil.webp` | Conteúdo artigo | 960×640 | 🟡 Recomendada |
| IMG-04 | `diagrama-contraventamento-x-steel-frame.webp` | Conteúdo artigo | 960×640 | 🟡 Recomendada |
| IMG-05 | `diagrama-ancoragem-steel-frame-fundacao.webp` | Conteúdo artigo | 960×640 | 🟢 Opcional |
| IMG-06 | `cobertura-steel-frame-estrutura.webp` | Conteúdo artigo | 960×600 | 🟢 Opcional |
| IMG-07 | `og-aguenta-vento-forte.png` | OG / Social card | 1200×630 | 🔴 Obrigatória |
| INSTA-01 | `instagram-feed-capa-aguenta-vento-forte.png` | Instagram Feed — Capa carrossel | 1080×1080 | 🟡 Recomendada |
| INSTA-02 | `instagram-feed-slide2-pergunta.png` | Instagram Feed — Slide 2 | 1080×1080 | 🟡 Recomendada |
| INSTA-03 | `instagram-feed-slide3-zonas-vento.png` | Instagram Feed — Slide 3 | 1080×1080 | 🟡 Recomendada |
| INSTA-04 | `instagram-feed-slide4-contraventamento.png` | Instagram Feed — Slide 4 | 1080×1080 | 🟡 Recomendada |
| INSTA-05 | `instagram-feed-slide5-cta.png` | Instagram Feed — CTA | 1080×1080 | 🟡 Recomendada |
| INSTA-06 | `instagram-stories-aguenta-vento-forte.png` | Instagram Stories/Reels | 1080×1920 | 🟢 Opcional |
| INSTA-07 | `instagram-post-unico-aguenta-vento-forte.png` | Instagram Post único 4:5 | 1080×1350 | 🟢 Opcional |

**Prioridade mínima para publicação da página:** IMG-01, IMG-02, IMG-07
**Prioridade mínima para campanha no Instagram:** INSTA-01 a INSTA-05 (carrossel completo)

---

## PASTA DE DESTINO NO PROJETO

```
C:\Claude\SteelFraming\Site\public\images\steel-framing\aguenta-vento-forte\
├── hero-steel-frame-aguenta-vento-forte.webp          ← IMG-01
├── Mobile_hero-steel-frame-aguenta-vento-forte.webp   ← IMG-02
├── mapa-zonas-vento-nbr6123-brasil.webp               ← IMG-03
├── diagrama-contraventamento-x-steel-frame.webp       ← IMG-04
├── diagrama-ancoragem-steel-frame-fundacao.webp       ← IMG-05
├── cobertura-steel-frame-estrutura.webp               ← IMG-06
└── og-aguenta-vento-forte.png                         ← IMG-07

[Instagram — podem ficar em pasta separada fora do /public]
C:\Claude\SteelFraming\Marketing\Instagram\aguenta-vento-forte\
├── instagram-feed-capa-aguenta-vento-forte.png        ← INSTA-01
├── instagram-feed-slide2-pergunta.png                 ← INSTA-02
├── instagram-feed-slide3-zonas-vento.png              ← INSTA-03
├── instagram-feed-slide4-contraventamento.png         ← INSTA-04
├── instagram-feed-slide5-cta.png                      ← INSTA-05
├── instagram-stories-aguenta-vento-forte.png          ← INSTA-06
└── instagram-post-unico-aguenta-vento-forte.png       ← INSTA-07
```
