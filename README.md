# Portfólio de Cleyton Rodrigues Pedroza

O site usa HTML, CSS e JavaScript, com React, React Bits e Vite para o fundo, a navegação, os títulos e a galeria. Os serviços em Node.js ficam em [servidor/](servidor/) e a entrada do Netlify em [netlify/functions/portfolio.mjs](netlify/functions/portfolio.mjs). Não há serviços dos estabelecimentos conectados às demonstrações.

## Executar no Windows

Use Node.js 22.12 ou superior e npm. Em uma cópia nova, execute `npm.cmd ci` uma vez. Se o projeto já tem as dependências, pule esse passo.

- `npm.cmd run dev` gera o site e serve [a prévia local](http://127.0.0.1:4173/) com a API em memória, restrita a este computador. Reinicie o comando após alterar o código. Encerrar o processo apaga o estado do servidor local.
- `npm.cmd test` verifica isolamento, valida??o, origem e opera??es nos card?pios.
- `npm.cmd run build` gera `dist/`. O build local também atualiza os arquivos prontos em `assets/fundo/` e `dalami/painel.js` para o Go Live. Edite as fontes em `src/`. O comando `npm.cmd run watch` acompanha os componentes do fundo.
- O Live Server na raiz abre a versão estática, com dados de demonstração na aba. Use HTTP para os cardápios, pois o navegador pode bloquear módulos em `file://`. As sete páginas principais mantêm o conteúdo em português no HTML.

## Páginas e idiomas

A apresentação, o currículo resumido e a trajetória ficam em [index.html](index.html). O certificado fica em [curriculo.html](curriculo.html). A galeria em [projetos.html](projetos.html) abre as três páginas `projeto-*.html`. A linha do tempo fica em [evolucao.html](evolucao.html).

O seletor PT-BR / EN salva a escolha em `localStorage` e recarrega a página para montar os componentes animados no idioma escolhido. [idiomas.js](assets/js/idiomas.js) mapeia o texto em português para o inglês, inclusive nos atributos e no conteúdo dos modelos HTML. Ao editar um trecho, atualize também sua entrada no dicionário. O painel privado lê a mesma preferência. As imagens, vídeos históricos, o certificado e as interfaces dos estabelecimentos conservam o idioma original.

## Demonstrações

Abra uma página de projeto e clique em **Abrir cardápio**. O botão **Painel administrativo** fica no cabeçalho do estabelecimento. Use dados fictícios. Crie ou edite um item e volte ao cardápio na mesma aba. Em Caffè 54, feche o painel pelo X. Voltar ao portfólio encerra a sessão. Fechar o painel para conferir o cardápio mantém as alterações. O botão **Restaurar dados** descarta as mudanças apenas da demonstração atual.

| Demonstração | Código de origem e adaptações |
| --- | --- |
| [Caffè 54](caffe54/) | [8cabfbf](https://github.com/Pingusto193/Caffe-54/tree/8cabfbf/frontend) · site e painel integrados em `app.js`. Itens, categorias, destaque da capa, informações, localização e horários. Sem login comercial. O mapa abre por link, sem enviar o endereço a um mapa incorporado. |
| [Berola Lanches](berola/) | [6ad51df](https://github.com/Pingusto193/Berola-Ingleses/tree/6ad51df/frontend) · `painel.html`, estilos, `admin.js` e `dragorder.js`. Produtos, disponibilidade, categorias, destaques, informações, contatos, horários e conteúdo. A camada `api.js` aponta para a sessão temporária. |
| [Dalami Cafeteria](dalami/) | [89753f5](https://github.com/Pingusto193/Dalami_Cafeteria/tree/89753f5/src/app/admin) · componentes de cardápio e destaques convertidos de TSX para JSX em `src/dalami/`. Categorias, itens, disponibilidade, promoções, escolha de imagens e vitrine. Navegação, estilos e ações adaptados ao Vite. A lista usa arraste e botões de ordem. As áreas de encomendas, mídia geral, contato, horários, Sobre e configuração global do site original não fazem parte da vitrine de quatro doces. |

Os dados iniciais ficam em `dados.mjs` de cada pasta. O código original de interface foi adaptado para usar uma API de demonstração própria. Os servidores Express/Next.js, Prisma, logins, bancos e armazenamento de mídia comerciais não são executados. Em [cardapio.mjs](assets/js/cardapio.mjs), o servidor aplica as regras dos produtos e categorias a uma cópia do cardápio. Cada lista aceita até 100 registros. O servidor limita o tamanho da sessão e a frequência das operações e rejeita versões desatualizadas.

Em produção configurada, cada aba cria um identificador aleatório separado por projeto, enviado no corpo da requisição. O servidor associa o identificador a uma chave HMAC e persiste a cópia em PostgreSQL por duas horas após a última alteração. A restauração remove a cópia. Se o servidor não estiver configurado, as alterações são locais, conforme o aviso no painel. As fotos selecionadas ficam sempre em `sessionStorage`, com conversão para WebP, lado máximo de 1000 px e entrada JPG, PNG ou WebP de até 8 MB. O limite de armazenamento do navegador pode ser atingido antes do limite de itens.

## Publicar no Netlify

1. Use um projeto Supabase **exclusivo do portfólio**. Não use chaves, URLs ou bancos dos estabelecimentos. Confira as cotas e o plano antes de provisionar. Habilite a Data API para `public` e a extensão Cron. Execute [servidor/portfolio.sql](servidor/portfolio.sql) uma vez no SQL Editor. O script cria tabelas com RLS, restringe as permissões e agenda a limpeza. Confira as permissões e o agendamento no painel.
2. Configure as tr?s vari?veis abaixo no Netlify com escopo de Functions em produ??o. Mantenha os segredos fora do reposit?rio.

| Variável | Origem |
| --- | --- |
| `PORTFOLIO_SECRET` | Segredo HMAC aleat?rio de 32 bytes em hexadecimal. |
| `PORTFOLIO_SUPABASE_URL` | URL HTTPS do novo projeto, terminada em `.supabase.co`. |
| `PORTFOLIO_SUPABASE_SECRET` | Chave secreta de servidor do novo projeto, no formato `sb_secret_`. |

3. Publique o repositório do portfólio pela integração Git do Netlify. [netlify.toml](netlify.toml) usa `npm run build`, diretório `dist` e Functions em `netlify/functions`. O build no Netlify ativa a integração da API. O envio manual apenas de `dist/` não publica a função. Faça novo deploy após mudar variáveis.
5. A demonstração independente antiga do Caffè 54 na Vercel não é atualizada pelo Netlify. Se quiser publicá-la separadamente, gere `npm.cmd run build` localmente e publique somente `dist/caffe54/`. Essa cópia é estática, com sessões locais. O portfólio usa a cópia do próprio domínio para manter o fluxo.

Referências de configuração disponíveis na documentação de [rotas das Netlify Functions](https://docs.netlify.com/build/functions/configuration/), [chaves de servidor do Supabase](https://supabase.com/docs/guides/api/api-keys) e [permissões da Data API](https://supabase.com/docs/guides/api/securing-your-api).

## Componentes visuais

O fundo usa o [LineWaves do React Bits](https://reactbits.dev/backgrounds/line-waves). Ajuste as propriedades em [src/fundo.jsx](src/fundo.jsx). Sem suporte a WebGL 2, a página apresenta um fundo preto. A navegação, a galeria, os textos e os links magnéticos usam os componentes existentes em `src/`.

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
