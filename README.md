# Portfólio de Cleyton Rodrigues Pedroza

Abra a pasta que contém este arquivo no VS Code, selecione `index.html` e clique em **Go Live**. O Live Server abre o navegador e atualiza a página quando você salva. Também dá para abrir `index.html` diretamente, sem instalar dependências.

- `index.html` reúne a apresentação, o currículo, o memorial, os objetivos e os interesses.
- `evolucao.html` conta a história do portfólio, da apresentação no Canva à versão profissional. Abra pelo menu **Evolução**, pelo Live Server ou diretamente no navegador.
- `projetos.html` exibe a galeria AccordionGallery. Cada prévia abre uma página de detalhes (`projeto-dalami.html`, `projeto-berola.html` ou `projeto-caffe54.html`) para a [Dalami Cafeteria](https://github.com/Pingusto193/Dalami_Cafeteria), o [Berola Lanches](https://github.com/Pingusto193/Berola-Ingleses) e o [Caffè 54](https://github.com/Pingusto193/Caffe-54). No Caffè 54, a imagem e o botão abrem a [demonstração pública](https://caffe54-demo-cleyton.vercel.app/).
- `dalami/index.html` abre a vitrine e o cardápio da Dalami em versão estática, com as fotos e os quatro doces de exemplo do commit `89753f5`. Os dados ficam em `dalami/cardapio.js`. Não requer banco de dados ou painel.
- `berola/index.html` abre a demonstração estática do Berola Ingleses, adaptada do site público e dos dados de exemplo do commit `6ad51df`. O cardápio fica em `berola/cardapio.js`. A demonstração dispensa servidor de API, banco e painel administrativo.
- `caffe54/index.html` abre uma cópia local da demonstração. Para testar a entrada pelo portfólio, use `caffe54/?via=portfolio` no Live Server. Os itens ficam em `caffe54/app.js`. Essa versão dispensa API, login e banco de dados.
- `assets/` guarda os estilos, scripts, fontes, imagens e vídeos.

O Netlify executa `npm run build` com Node.js 22 e publica a pasta `dist/`. O build compila os componentes React em `src/` e copia para `dist/` as páginas, estilos, scripts, fontes, imagens, vídeos e as demonstrações `caffe54/`, `berola/` e `dalami/`. Na Vercel, o projeto `caffe54-demo-cleyton` usa somente o conteúdo da pasta `caffe54/`. A publicação da demonstração é independente e manual.

O fundo usa o [LineWaves do React Bits](https://reactbits.dev/backgrounds/line-waves), com React. Os arquivos prontos ficam em `assets/fundo/`, portanto o Go Live continua funcionando diretamente.

Para editar o fundo, altere as propriedades em `src/fundo.jsx`. Instale as ferramentas com `npm.cmd ci` e gere o site com `npm.cmd run build`. Durante a edição, `npm.cmd run watch` recompila o fundo automaticamente. Os arquivos prontos em `assets/fundo/` mantêm o funcionamento direto pelo Go Live. Sem suporte a WebGL 2, a página apresenta um fundo preto.

## Como atualizar a história do site

Edite os textos em [evolucao.html](evolucao.html). A abertura fica em `.abertura`, os capítulos em `.capitulos`. Cada `<article>` reúne os dados de uma etapa, inclusive as tecnologias, a captura e o vídeo de navegação. O conteúdo continua disponível sem JavaScript.

Os títulos `.relato h2` usam o [StrokeText](src/StrokeText.jsx) do React Bits, adaptado para várias linhas. Ajuste a cor do contorno, a duração e o intervalo entre letras em [src/fundo.jsx](src/fundo.jsx). Cada título é desenhado uma única vez por carregamento da página, quando entra na área de leitura. Com movimento reduzido, o título permanece estático.

Para adicionar uma versão, siga estes passos.

1. Salve a captura em `assets/imagens/evolucao/` com um nome novo. Use WebP, 1920 × 1080 e o mesmo enquadramento da página inicial. Confira se há dados pessoais antes de incluí-la.
2. Duplique o artigo `id="experimentos"` dentro de `.capitulos`, na ordem cronológica. Escolha um `id` único, sem espaços. Atualize `time datetime="AAAA-MM-DD"` com o dia da captura histórica, o período visível, o título, os parágrafos e a lista de tecnologias. Se a etapa representa um ano inteiro, use apenas o ano e um rótulo curto, como `<time datetime="2024" data-rotulo="Canva">2024</time>`.
3. Salve o vídeo MP4 em `assets/videos/`. No elemento `<video>`, atualize `src` (vídeo), `poster` (captura), `aria-label` e `data-alt`. Para incluir uma segunda tela, use como modelo um link `.extra` do capítulo profissional. O atributo opcional `data-data` indica a data da captura extra.
4. Reabra a página e verifique as datas, a ampliação e o vídeo. O script [evolucao.js](assets/js/evolucao.js) usa a ordem dos artigos para numerar as etapas e montar a navegação por datas. Os estilos ficam em [evolucao.css](assets/css/evolucao.css).

As capturas e os vídeos são locais. Os dois primeiros vídeos mostram o Canva de 2024 e o Google Sites de 2025, identificados pelos links na página `Portifolio.HTML` do portfólio escolar. Os quatro seguintes mostram os commits `5ccc2e34`, `eadb180f`, `2e216662` e `51a82e4b`, nessa ordem.

O arquivo de vídeo citado no HTML de dezembro de 2025 não consta naquele commit, por isso o fundo original aparece cinza. A página inicial escolar permaneceu igual de agosto a novembro de 2026. A captura de novembro aparece no link **as atividades dos três trimestres**.

Alterações em HTML, CSS e JavaScript estático dispensam compilação para a prévia local. O build recria `dist/` a partir dos arquivos de origem, por isso mantenha as edições fora dessa pasta.
