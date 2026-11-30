# Template de Landing Page para Comércio Local

HTML + CSS + JavaScript puro, mobile-first, **sem frameworks e sem build**. Todo o conteúdo vem do `config.js`.

```
├── index.html          estrutura da página (não precisa editar)
├── config.js           ✏️ TUDO que muda de cliente para cliente
├── css/styles.css      visual (cores vêm do config.js)
├── js/app.js           monta a página a partir do config.js
├── assets/             hero.jpg, story.jpg, og.jpg, favicon.svg  ← troque as fotos
├── scripts/sync-meta.js  copia título/descrição/prévia para o HTML
├── vercel.json         cache e cabeçalhos de segurança
└── docs/               CONTRATO_MODELO.md e ROTEIRO_VENDAS.md
```

## Rodar localmente

Opção 1 (precisa de Node): `npx serve . -l 3000` e abra http://localhost:3000
Opção 2 (precisa de Python): `python3 -m http.server 3000`
Opção 3: dê dois cliques no `index.html` (funciona, só o mapa pode variar).

## Personalizar para um novo cliente (≈ 10 minutos)

1. **Copie a pasta** (ou use "Use this template" no GitHub) e renomeie para o cliente.
2. **Edite o `config.js`** de cima para baixo: nome, nicho, slogan, história, serviços, horários, endereço, WhatsApp (só dígitos, com 55 + DDD) e e-mail.
3. **Troque as fotos** em `assets/` mantendo os nomes:
   - `hero.jpg` (4:3, ~1200×900, até ~150 KB)
   - `story.jpg` (quadrada, ~900×900)
   - `og.jpg` (1200×630, é a imagem que aparece quando o link é enviado no WhatsApp)
   Dica: comprima em squoosh.app antes de usar. Foto leve = site rápido.
4. **Cole 3 avaliações reais** do Google do cliente em `reviews.items` (nunca invente avaliações).
5. **Preencha `seo.url`** com o domínio final e rode `node scripts/sync-meta.js`. Isso grava título, descrição e prévia de link no HTML (o WhatsApp e o Google leem o HTML sem rodar JavaScript) e gera `robots.txt` e `sitemap.xml`.
6. Teste no celular: botão flutuante, WhatsApp, e-mail, mapa e horários.

**Mapa:** por padrão o mapa é gerado a partir do endereço. Para um pino exato, abra o Google Maps > Compartilhar > Incorporar um mapa > copie só o valor do `src="..."` para `location.mapsEmbed`.

**E-mail:** no celular o botão abre o app de e-mail padrão (no Android, em geral o Gmail); no computador abre o Gmail no navegador, com assunto e texto já preenchidos. Para forçar um comportamento, use `contact.emailMode` (`"mailto"` ou `"gmail"`).

## Deploy na Vercel

**Pelo GitHub (recomendado):**
1. Suba a pasta para um repositório no GitHub.
2. Em vercel.com, clique em *Add New → Project*, importe o repositório.
3. Framework: **Other**. Deixe *Build Command* e *Output Directory* vazios. Clique em *Deploy*.
4. A cada `git push`, o site atualiza sozinho.

**Pela linha de comando:**
```
npm i -g vercel
vercel          # primeiro deploy (preview)
vercel --prod   # publicar em produção
```

**Domínio .com.br:** em *Project → Settings → Domains*, adicione o domínio. A Vercel mostra os registros DNS a criar (A para o domínio raiz e CNAME para o `www`); copie os valores exibidos na tela e cadastre no painel do Registro.br (ou onde o domínio estiver). Leva de minutos a algumas horas para propagar.

> ⚠️ **Atenção ao plano:** os Termos da Vercel dizem que o plano **Hobby (gratuito) é só para uso pessoal ou não comercial**. Como você vai cobrar dos clientes pela hospedagem, o correto é usar um plano pago (Pro) ou outro serviço de hospedagem estática cujos termos permitam uso comercial. Confira os termos atuais antes de publicar sites de clientes.

## Desempenho

Sem bibliotecas, fontes externas nem CDN: apenas ~25 KB de código + suas imagens. A imagem do hero é pré-carregada, as demais usam carregamento sob demanda e o mapa só carrega quando o visitante chega perto dele.

## Efeitos visuais

Fundo animado no topo, marca-texto no título, cartões de vidro sobre a foto (nota do Google e "Aberto agora"), cards com brilho que segue o mouse, botão principal com reflexo, números que contam até o valor, elementos que surgem ao rolar e barra de progresso. Tudo é CSS/JS leve (só `transform` e `opacity`) e é desligado automaticamente para quem ativa "reduzir movimento" no aparelho.

- `hero.highlight` no `config.js`: trecho do título que recebe o marca-texto (copie igual ao título; deixe vazio para desligar).
- Para desligar os cartões sobre a foto, deixe `reviews.summary.show: false`.
- As cores `theme.primary` e `theme.accent` geram todos os gradientes sozinhas. Escolha uma cor primária escura o bastante para texto branco ter bom contraste.

## Medir resultados (opcional)

Se o cliente usar Google Analytics/GTM, cada clique em WhatsApp ou e-mail dispara o evento `contact_click` (com `method: whatsapp | email`), útil para mostrar resultado ao cliente.
