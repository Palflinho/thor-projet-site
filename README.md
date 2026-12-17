# Site do Thor Project

Site estatico (GitHub Pages), sem build obrigatorio. Ingles na raiz, portugues em `/pt/`.

- `index.html`, `talents.html`, `professions.html` e `pt/*.html` sao **gerados** por `tools/build_site.py`.
  Para mudar um texto, edite o dicionario `TXT` nesse arquivo e rode `python3 tools/build_site.py`.
- `js/config.js`: link do Discord, canal do YouTube e o **codigo do trailer** (`trailerId`). Sem trailer, o botao leva ao canal.
- `data/data.js`: talentos e profissoes, gerado no repositorio do jogo por `tools/gen_site_data.py`.
- `data/profs_en.js`: textos das profissoes em ingles (por id de no). Se um no novo nao estiver aqui, aparece o texto em portugues.
- `img/shots/`: capturas em WebP (1280 e 640 px). `img/og_image.jpg` e a previa usada no Discord, WhatsApp e redes.
- Links antigos (`#/talentos/...`, `#/instalar` etc.) sao redirecionados para as paginas novas em portugues.
- O link do instalador **nao** fica no site: so no Discord.
