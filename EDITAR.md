# Agrovet Indianópolis: o que editar antes de publicar

Site de uma página (HTML + CSS + JS, sem build). Abra `index.html` por um servidor local
(ex.: `python -m http.server`) ou publique a pasta inteira em qualquer hospedagem.

**Quase tudo se edita em `js/config.js`:** textos, preços, vagas, WhatsApp, benefícios, FAQ, simulador.
Os valores marcados com `⚠ CONFIRMAR` são exemplos que eu inventei, troque pelos reais.

## Dados que preciso que você confirme
| O que | Está assim (exemplo) | Onde |
|---|---|---|
| Cidade/UF | Indianópolis/MG | `empresa.cidade/uf` + `<title>`, `meta description` e JSON-LD no `index.html` |
| Nome do clube | Clube Pet Agrovet | `empresa.clube` |
| WhatsApp | (34) 99999-0000 | `empresa.whatsapp` (só números, com 55) + `telephone` no JSON-LD do `index.html` |
| Endereço, horários, Instagram | exemplos | `empresa.*` (o mapa usa `mapaBusca`) |
| Vagas de fundador | 100 no total, restam 37 | `vagas.total` e `vagas.restam` (atualize a cada assinante) |
| Brinde | Kit Fundador (caneca, ecobag, 1 banho) | `vagas.brinde` |
| 3 planos | Bem-Estar R$ 79,90 · Cuidado Total R$ 139,90 · Super Pet R$ 219,90 | `planos[]` (preço, avulso e benefícios) |
| Preço do banho por porte e acréscimo do plano | P 45 / M 60 / G 80 | `simulador.*` |
| "Economia de até X%" | calculada sozinha pelos planos (hoje 50%) | `textos.porque.economiaMax` (ponha um número para fixar) |
| Números da história | 15 anos, 12.000+ pets, 6 serviços | `textos.historia.numeros` |
| Texto "Nossa história" | texto genérico | `textos.historia.texto` |
| Respostas do FAQ | sugestões (sem fidelidade, cancela pelo WhatsApp, etc.) | `textos.faq.itens` |
| Depoimentos | **espaços em branco de propósito** | `textos.depoimentos.itens` (não inventei depoimento: coloque os reais e autorizados) |

## Compartilhamento (Open Graph)
- A imagem `imagens/og-image.jpg` (1200x630) já existe, mas as tags `og:image` e `twitter:image` do `index.html`
  usam caminho relativo. **Quando o site estiver no ar, troque pelo endereço completo**
  (ex.: `https://www.seudominio.com.br/imagens/og-image.jpg`), senão WhatsApp/Facebook não mostram a prévia.

## Fotos
- Não existia a pasta `/imagens` com as fotos da clínica, equipe, creche e loja. Só recebi a foto do **Tommy** e o **logo**
  (recortado de um print do Instagram, por isso é pequeno). Todo o resto é foto de banco (Pexels/Unsplash), listada em `CREDITOS.md`.
- **Troque por fotos reais assim que puder:** é só salvar em `imagens/banco/` com o mesmo nome e os 3 tamanhos
  (`nome-480.webp`, `nome-960.webp`, `nome-1600.webp`), ou apontar outro nome em `config.js` (`fotos` e `textos.*.foto`).
- Prioridade de troca: **equipe** (seção Nossa história usa uma tosadora de banco), **clínica**, **centro cirúrgico**, **creche**, **hotel** e **loja**.
- **Tommy:** o arquivo original tem só 167x249 px. Por isso ele aparece num quadro pequeno (não em tela cheia). Mande a foto em alta
  resolução e ele pode virar a imagem principal da abertura com o zoom lento.
- **Logo:** mande o arquivo original (PNG/SVG) para substituir `imagens/logo/logo.webp` e `logo.png`.

## Detalhes técnicos
- Bibliotecas locais em `vendor/` (GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13) e fontes em `fonts/` (Fredoka e Nunito): funciona sem internet, exceto o mapa.
- Quem pede "reduzir movimento" no aparelho recebe o site sem animações (a jornada vira uma lista de cenas).
- Botão flutuante do WhatsApp usa a mesma mensagem de `mensagemGeral`; botões dos planos usam `mensagemPlano`.
