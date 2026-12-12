# glaubermoreira.com.br

Portfólio de Glauber Moreira, Product Designer. Site estático (HTML, CSS e JavaScript), sem build e sem dependências.

## Estrutura

```
index.html                         Home
projects/checkout-pitstop/         Case PitStop
projects/weg/                      Case WEMOB
projects/medic-mv/                 Case Medic MV
assets/css/style.css               Visual completo (breakpoints: 1200px e 810px)
assets/js/main.js                  Menu, cursor, animações de scroll, acordeão, barras
assets/fonts/                      Inter, Inter Display, Instrument Serif, Anton, ROUND8
assets/img/                        Imagens WebP, favicons e imagens de compartilhamento
_headers                           Cache dos arquivos (Cloudflare Pages / Netlify)
robots.txt / sitemap.xml
```

As URLs são as mesmas do site antigo no Framer (/projects/weg, /projects/medic-mv etc.).

## Ver localmente

Abra um terminal nesta pasta e rode:

```
python -m http.server 8000
```

Depois acesse http://localhost:8000

## Deploy no Cloudflare Pages (grátis, a cada push)

1. Suba este repositório para o GitHub (pode ser privado).
2. Em https://dash.cloudflare.com abra **Workers & Pages > Create > Pages > Connect to Git** e escolha o repositório.
3. Configuração do build:
   - Framework preset: **None**
   - Build command: *(vazio)*
   - Build output directory: **/**
4. Clique em **Save and Deploy**. O site fica disponível em `<projeto>.pages.dev` para conferir.
5. Em **Custom domains**, adicione `www.glaubermoreira.com.br` e `glaubermoreira.com.br` e crie no Registro.br os registros DNS que a Cloudflare indicar.
6. Só cancele o plano do Framer depois que o domínio estiver abrindo pela Cloudflare.

Daí em diante, todo `git push` na branch principal publica o site automaticamente.

## Observações

- Google Analytics: G-FQ7YCLEDKT (o mesmo do site antigo).
- As páginas PitStop e WEMOB estão com `noindex`, como no Framer. Para indexar, troque `content="noindex"` por `content="max-image-preview:large"` no `<head>` dessas páginas.
- Hero: rastro de imagens (Visual Colection, `assets/img/trail-*.webp`) ao mover o mouse; desativado em telas de toque.
- Telas grandes: o conteúdo fica numa faixa central de no máximo 1280px.
