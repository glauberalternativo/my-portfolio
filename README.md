# glaubermoreira.com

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
404.html                           Página de erro
robots.txt / sitemap.xml           Indexação no Google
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
5. Em **Custom domains**, adicione `glaubermoreira.com` (endereço principal) e `www.glaubermoreira.com`, e crie uma regra de redirecionamento 301 do www para o domínio sem www.
6. Só cancele o plano do Framer depois que o domínio estiver abrindo pela Cloudflare.

Daí em diante, todo `git push` na branch principal publica o site automaticamente.

## SEO

- Cada página tem title, description, canonical, Open Graph (WhatsApp, LinkedIn) e Twitter Card.
- Dados estruturados (JSON-LD): `Person` e `WebSite` na home, `CreativeWork` nos cases.
- `sitemap.xml` lista só as páginas indexáveis. Ao liberar uma página para o Google, adicione a URL dela lá.
- As URLs canônicas dos cases terminam com barra (`/projects/weg/`), que é como a Cloudflare serve pastas.

## Observações

- Google Analytics 4: tag do Google G-FQ7YCLEDKT no início do `<head>` de todas as páginas.
- As páginas PitStop e WEMOB estão com `noindex`, como no Framer. Para indexar, troque `content="noindex"` por `content="max-image-preview:large"` no `<head>` dessas páginas.
- Hero: rastro de imagens (Visual Colection, `assets/img/trail-*.webp`) ao mover o mouse; desativado em telas de toque.
- Telas grandes: o conteúdo fica numa faixa central de no máximo 1280px.
