# Portfólio de Cleyton Rodrigues Pedroza

Abra a pasta que contém este arquivo no VS Code, selecione `index.html` e clique em **Go Live**. O Live Server abre o navegador e atualiza a página quando você salva. Também dá para abrir `index.html` diretamente, sem instalar dependências.

- `index.html` reúne a apresentação, o currículo, o memorial, os objetivos e os interesses.
- `projetos.html` exibe a galeria AccordionGallery. Cada prévia abre uma página de detalhes (`projeto-dalami.html`, `projeto-berola.html` ou `projeto-caffe54.html`) para a [Dalami Cafeteria](https://github.com/Pingusto193/Dalami_Cafeteria), o [Berola Lanches](https://github.com/Pingusto193/Berola-Ingleses) e o [Caffè 54](https://github.com/Pingusto193/Caffe-54). No Caffè 54, a imagem e o botão abrem a [demonstração pública](https://caffe54-demo-cleyton.vercel.app/).
- `dalami/index.html` abre a vitrine e o cardápio da Dalami em versão estática, com as fotos e os quatro doces de exemplo do commit `89753f5`. Os dados ficam em `dalami/cardapio.js`. Não requer banco de dados ou painel.
- `berola/index.html` abre a demonstração estática do Berola Ingleses, adaptada do site público e dos dados de exemplo do commit `6ad51df`. O cardápio fica em `berola/cardapio.js`. A demonstração dispensa servidor de API, banco e painel administrativo.
- `caffe54/index.html` abre uma cópia local da demonstração. Para testar a entrada pelo portfólio, use `caffe54/?via=portfolio` no Live Server. Os itens ficam em `caffe54/app.js`. Essa versão dispensa API, login e banco de dados.
- `assets/` guarda os estilos, scripts, fontes, imagens e vídeos.

O Netlify executa `npm run build` com Node.js 22 e publica a pasta `dist/`. O build compila os componentes React em `src/` e copia para `dist/` as páginas, estilos, scripts, fontes, imagens, vídeos e as demonstrações `caffe54/`, `berola/` e `dalami/`. Na Vercel, o projeto `caffe54-demo-cleyton` usa somente o conteúdo da pasta `caffe54/`. A publicação da demonstração é independente e manual.

O fundo usa o [LineWaves do React Bits](https://reactbits.dev/backgrounds/line-waves), com React. Os arquivos prontos ficam em `assets/fundo/`, portanto o Go Live continua funcionando diretamente.

Para editar o fundo, altere as propriedades em `src/fundo.jsx`. Instale as ferramentas com `npm.cmd ci` e gere o site com `npm.cmd run build`. Durante a edição, `npm.cmd run watch` recompila o fundo automaticamente. Os arquivos prontos em `assets/fundo/` mantêm o funcionamento direto pelo Go Live. Sem suporte a WebGL 2, a página apresenta um fundo preto.
