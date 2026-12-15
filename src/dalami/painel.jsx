import { createRoot } from 'react-dom/client';
import { demo } from './acoes';
import originais from '../../dalami/dados.mjs';
import AdminCardapio from './cardapio';
import { FormularioItem } from './formulario-item';
import { PainelDestaques } from './destaques';
import { Titulo } from './componentes';

const root = createRoot(document.querySelector('#painel'));

function render() {
  const { categorias, produtos, destaques } = demo.dados;
  const rota = location.hash;
  if (rota === '#destaques') {
    const lista = destaques.map((d) => {
      const p = produtos.find((p) => p.id === d.produtoId);
      return { ...d, nome: p.nome, imagem: demo.imagem(p.imagem), disponivel: p.disponivel };
    });
    root.render(
      <>
        <Titulo>Destaques</Titulo>
        <PainelDestaques
          destaques={lista}
          produtos={produtos.map((p) => ({ valor: p.id, rotulo: p.nome }))}
        />
      </>
    );
  } else if (rota === '#novo' || rota.startsWith('#editar-')) {
    const p = produtos.find((p) => p.id === Number(rota.slice(8)));
    const imagens = [
      ...new Map(
        [...originais.produtos, ...produtos]
          .filter((x) => x.imagem)
          .map((x) => [x.imagem, { id: x.imagem, url: demo.imagem(x.imagem), alt: x.nome }])
      ).values(),
    ];
    const item = p && { ...p, precoPromo: p.promocao, imagem: imagens.find((x) => x.id === p.imagem) };
    root.render(
      <>
        <Titulo>{item ? 'Editar item' : 'Novo item'}</Titulo>
        {categorias.length ? (
          <FormularioItem
            key={rota}
            item={item}
            imagens={imagens}
            categorias={categorias.map((c) => ({ valor: c.id, rotulo: c.nome }))}
          />
        ) : (
          <a href="#cardapio">Crie uma categoria antes de cadastrar um item.</a>
        )}
      </>
    );
  } else {
    const lista = categorias.map((c) => {
      const items = produtos
        .filter((p) => p.categoriaId === c.id)
        .map((p) => ({
          id: p.id,
          name: p.nome,
          price: p.preco,
          promoPrice: p.promocao ?? null,
          available: p.disponivel,
          featured: p.destaque,
          media: { url: demo.imagem(p.imagem) },
        }));
      return {
        id: c.id,
        name: c.nome,
        description: c.descricao,
        active: c.ativo,
        products: items,
        _count: { products: items.length },
      };
    });
    root.render(<AdminCardapio categorias={lista} />);
  }
}
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0, 0);
});
window.addEventListener('cardapio', render);
render();
