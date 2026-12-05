# Grupo Folclórico Ucraniano Tchóven — site institucional

Redesign do site estático em Jekyll, preparado para publicação no GitHub Pages. O conteúdo histórico, as notícias de arquivo, as fotografias, os contatos e os apoiadores do projeto original foram mantidos. Os registros da comemoração de 2025 continuam no arquivo histórico; a identidade atual do site não usa a campanha comemorativa.

## Executar localmente

Com Ruby e Jekyll instalados:

```sh
gem install jekyll
jekyll serve --livereload
```

Acesse `http://127.0.0.1:4000`. Para conferir subdiretórios de publicação, configure `baseurl` em `_config.yml` antes de gerar o site. Os links do projeto usam o filtro `relative_url`.

## Publicar no GitHub Pages

Envie os arquivos deste repositório para a branch de publicação e configure **Settings → Pages** para publicar a partir da branch e pasta desejadas (normalmente `main` / `/ (root)` para o repositório de usuário `tchoven.github.io`). O Pages executa o build do Jekyll; o site não requer Node.js, servidor ou backend em tempo de execução.

## Arquivos da identidade visual

- `assets/brand/tchoven-primary.svg` — composição principal.
- `assets/brand/tchoven-horizontal.svg` — assinatura horizontal usada no cabeçalho e rodapé.
- `assets/brand/tchoven-symbol.svg` — símbolo isolado.
- `assets/brand/tchoven-mono.svg` — aplicação monocromática.
- `assets/brand/favicon.svg` — favicon.
- `assets/img/barco-tchoven-hero.jpg` — arte do barco usada no hero, otimizada para web.
- `assets/img/barco-tchoven-hero-v2.png` — prévia em alta resolução da ilustração.

As pastas e arquivos fotográficos originais foram mantidos em seus caminhos existentes.
