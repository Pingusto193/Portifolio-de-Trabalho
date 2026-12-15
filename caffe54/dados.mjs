// Dados de exemplo da demonstração. Nenhum vínculo com o banco do estabelecimento.
export default {
  "categorias": [
    {
      "id": 1,
      "ativo": true,
      "ordem": 1,
      "nome": "Breakfast"
    },
    {
      "id": 2,
      "ativo": true,
      "ordem": 2,
      "nome": "Sanduíches"
    },
    {
      "id": 3,
      "ativo": true,
      "ordem": 3,
      "nome": "Doces"
    },
    {
      "id": 4,
      "ativo": true,
      "ordem": 4,
      "nome": "Caffès Quentes"
    },
    {
      "id": 5,
      "ativo": true,
      "ordem": 5,
      "nome": "Caffès Gelados"
    },
    {
      "id": 6,
      "ativo": true,
      "ordem": 6,
      "nome": "Bebidas Especiais"
    }
  ],
  "produtos": [
    {
      "id": 1,
      "ativo": true,
      "disponivel": true,
      "ordem": 1,
      "destaque": true,
      "nome": "Colazione del Mattino",
      "preco": 46,
      "descricao": "Café da manhã completo com ovos fritos, bacon, creme de abacate, toast e manteiga da casa, servido em uma composição clássica de brunch.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_colazione-del-mattino.webp"
    },
    {
      "id": 2,
      "ativo": true,
      "disponivel": true,
      "ordem": 2,
      "destaque": false,
      "nome": "Uova in Purgatorio Spinaci",
      "preco": 54,
      "descricao": "Ovos pochés servidos sobre creme de espinafre e finalizados com ervas frescas, em uma proposta leve e elegante.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_uova-in-purgatorio-spinaci.webp"
    },
    {
      "id": 3,
      "ativo": true,
      "disponivel": true,
      "ordem": 3,
      "destaque": false,
      "nome": "Uova in Purgatorio",
      "preco": 50,
      "descricao": "Ovos pochés em molho de tomate da casa, com mozzarella e pesto, combinando sabores italianos em um prato acolhedor.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_uova-in-purgatorio.webp"
    },
    {
      "id": 4,
      "ativo": true,
      "disponivel": true,
      "ordem": 4,
      "destaque": false,
      "nome": "Classico",
      "preco": 36,
      "descricao": "Ovos mexidos acompanhados de toast, apresentados de forma simples e tradicional para um café da manhã direto e saboroso.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_classico.webp"
    },
    {
      "id": 5,
      "ativo": true,
      "disponivel": true,
      "ordem": 5,
      "destaque": true,
      "nome": "Waffle Salmone",
      "preco": 59,
      "descricao": "Waffle servido com salmão defumado, abacate e sour cream, equilibrando crocância, cremosidade e frescor.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_waffle-salmone.webp"
    },
    {
      "id": 6,
      "ativo": true,
      "disponivel": true,
      "ordem": 6,
      "destaque": false,
      "nome": "Panini Misto",
      "preco": 32,
      "descricao": "Sanduíche quente em pão de fermentação natural, com presunto artesanal, queijo e manteiga da casa.",
      "categoriaId": 2,
      "imagem": "imagens/sandwiches_panini-misto.webp"
    },
    {
      "id": 7,
      "ativo": true,
      "disponivel": true,
      "ordem": 7,
      "destaque": true,
      "nome": "Croissant Sanduíche Parma",
      "preco": 48,
      "descricao": "Croissant recheado com tomate assado, maionese da casa, mussarela de búfala, agrião e presunto Parma.",
      "categoriaId": 2,
      "imagem": "imagens/sandwiches_croissant-sanduiche-parma.webp"
    },
    {
      "id": 8,
      "ativo": true,
      "disponivel": true,
      "ordem": 8,
      "destaque": false,
      "nome": "Croissant Sanduíche Caprese",
      "preco": 44,
      "descricao": "Croissant recheado com queijo Brie, tomates assados e pesto, inspirado na combinação clássica de sabores italianos.",
      "categoriaId": 2,
      "imagem": "imagens/sandwiches_croissant-sanduiche-caprese.webp"
    },
    {
      "id": 9,
      "ativo": true,
      "disponivel": true,
      "ordem": 9,
      "destaque": false,
      "nome": "Waffle del Mattino",
      "preco": 36,
      "descricao": "Waffle acompanhado de ovos fritos, bacon e molho especial da casa, pensado como uma opção completa de brunch.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_waffle-del-mattino.webp"
    },
    {
      "id": 10,
      "ativo": true,
      "disponivel": true,
      "ordem": 10,
      "destaque": false,
      "nome": "Toast Pomodoro",
      "preco": 24,
      "descricao": "Pão de fermentação natural coberto com tomates assados e parmesão, valorizando ingredientes simples e sabores marcantes.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_toast-pomodoro.webp"
    },
    {
      "id": 11,
      "ativo": true,
      "disponivel": true,
      "ordem": 11,
      "destaque": false,
      "nome": "Toast Pesto",
      "preco": 34,
      "descricao": "Pão de fermentação natural com creme de ricota, pesto e ovo, unindo cremosidade, ervas e textura crocante.",
      "categoriaId": 1,
      "imagem": "imagens/breakfast_toast-pesto.webp"
    },
    {
      "id": 12,
      "ativo": true,
      "disponivel": true,
      "ordem": 12,
      "destaque": false,
      "nome": "Waffle Ciocolatto",
      "preco": 46,
      "descricao": "Waffle doce com creme de castanha e chocolate, morangos e castanhas, combinando intensidade, fruta e crocância.",
      "categoriaId": 3,
      "imagem": "imagens/doces_waffle-ciocolatto.webp"
    },
    {
      "id": 13,
      "ativo": true,
      "disponivel": true,
      "ordem": 13,
      "destaque": false,
      "nome": "Tost Pistacchio",
      "preco": 28,
      "descricao": "Toast de fermentação natural com creme de ricota e creme praliné de pistache, em uma combinação cremosa e delicada.",
      "categoriaId": 3,
      "imagem": "imagens/doces_tost-pistacchio.webp"
    },
    {
      "id": 14,
      "ativo": true,
      "disponivel": true,
      "ordem": 14,
      "destaque": false,
      "nome": "Croissant com Marmellata e Burro",
      "preco": 24,
      "descricao": "Croissant servido com geleia de frutas vermelhas e manteiga, uma combinação clássica para acompanhar o café.",
      "categoriaId": 3,
      "imagem": "imagens/doces_croissant-com-marmellata-e-burro.webp"
    },
    {
      "id": 15,
      "ativo": true,
      "disponivel": true,
      "ordem": 15,
      "destaque": true,
      "nome": "Tiramisu",
      "preco": 38,
      "descricao": "Sobremesa italiana preparada com biscoito savoiardi, espresso da casa, creme de mascarpone e cacau.",
      "categoriaId": 3,
      "imagem": "imagens/doces_tiramisu.webp"
    },
    {
      "id": 16,
      "ativo": true,
      "disponivel": true,
      "ordem": 16,
      "destaque": false,
      "nome": "Cinnamon Roll",
      "preco": 28,
      "descricao": "Brioche coberta com creme aerado de manteiga e canela, enrolada como rocambole.",
      "categoriaId": 3,
      "imagem": "imagens/doces_cinnamon-roll.webp"
    },
    {
      "id": 17,
      "ativo": true,
      "disponivel": true,
      "ordem": 17,
      "destaque": false,
      "nome": "Cookies",
      "preco": 18,
      "descricao": "Seleção de cookies artesanais; os sabores disponíveis devem ser consultados na vitrine.",
      "categoriaId": 3,
      "imagem": "imagens/vitrine_cookies.webp"
    },
    {
      "id": 18,
      "ativo": true,
      "disponivel": true,
      "ordem": 18,
      "destaque": false,
      "nome": "Brownie com sorvete",
      "preco": 38,
      "descricao": "Brownie do cardápio com uma bola de sorvete Monte Pelmo. O valor indicado soma o brownie (R$ 24) ao adicional de sorvete (R$ 14).",
      "categoriaId": 3,
      "imagem": "imagens/doces_brownie-com-sorvete.webp"
    },
    {
      "id": 19,
      "ativo": true,
      "disponivel": true,
      "ordem": 19,
      "destaque": false,
      "nome": "Caffè preparato",
      "preco": 10,
      "descricao": "Café coado na Moccamaster, com café do dia consultado no balcão.",
      "categoriaId": 4,
      "imagem": "imagens/caffes-quentes_caffe-preparato.webp"
    },
    {
      "id": 20,
      "ativo": true,
      "disponivel": true,
      "ordem": 20,
      "destaque": true,
      "nome": "Capuccino Italiano",
      "preco": 26,
      "descricao": "Espresso com leite vaporizado e espuma cremosa, em uma apresentação clássica.",
      "categoriaId": 4,
      "imagem": "imagens/caffes-quentes_capuccino-italiano.webp"
    },
    {
      "id": 21,
      "ativo": true,
      "disponivel": true,
      "ordem": 21,
      "destaque": false,
      "nome": "Espresso",
      "preco": 14,
      "descricao": "Dose de espresso de 40 ml, servida em xícara pequena.",
      "categoriaId": 4,
      "imagem": "imagens/caffes-quentes_espresso.webp"
    },
    {
      "id": 22,
      "ativo": true,
      "disponivel": true,
      "ordem": 22,
      "destaque": false,
      "nome": "Lungo",
      "preco": 14,
      "descricao": "Espresso prolongado em água, com 90 ml.",
      "categoriaId": 4,
      "imagem": "imagens/caffes-quentes_lungo.webp"
    },
    {
      "id": 23,
      "ativo": true,
      "disponivel": true,
      "ordem": 23,
      "destaque": true,
      "nome": "Mocha Freddo",
      "preco": 33,
      "descricao": "Bebida gelada com espresso, leite vaporizado e chocolate nobre.",
      "categoriaId": 5,
      "imagem": "imagens/caffes-gelados_mocha-freddo.webp"
    },
    {
      "id": 24,
      "ativo": true,
      "disponivel": true,
      "ordem": 24,
      "destaque": false,
      "nome": "Latte Freddo",
      "preco": 28,
      "descricao": "Cold brew combinado com leite vaporizado, servido gelado.",
      "categoriaId": 5,
      "imagem": "imagens/caffes-gelados_latte-freddo.webp"
    },
    {
      "id": 25,
      "ativo": true,
      "disponivel": true,
      "ordem": 25,
      "destaque": false,
      "nome": "Orange Espresso",
      "preco": 26,
      "descricao": "Bebida refrescante com suco de laranja, espresso e gelo.",
      "categoriaId": 5,
      "imagem": "imagens/caffes-gelados_orange-espresso.webp"
    },
    {
      "id": 26,
      "ativo": true,
      "disponivel": true,
      "ordem": 26,
      "destaque": false,
      "nome": "Matcha Freddo",
      "preco": 30,
      "descricao": "Matcha gelado com calda de baunilha e gelo.",
      "categoriaId": 5,
      "imagem": "imagens/caffes-gelados_matcha-freddo.webp"
    },
    {
      "id": 27,
      "ativo": true,
      "disponivel": true,
      "ordem": 27,
      "destaque": true,
      "nome": "Espresso Martini",
      "preco": 42,
      "descricao": "Drink preparado com vodka, espresso e licor de café.",
      "categoriaId": 6,
      "imagem": "imagens/bebidas-especiais_espresso-martini.webp"
    },
    {
      "id": 28,
      "ativo": true,
      "disponivel": true,
      "ordem": 28,
      "destaque": false,
      "nome": "Bebidas geladas da casa",
      "preco": 22,
      "descricao": "Duas bebidas refrescantes da casa. No cardápio, a Soda Italiana da Casa custa R$ 22 e pode ser de limão siciliano ou frutas vermelhas.",
      "categoriaId": 6,
      "imagem": "imagens/bebidas-especiais_bebidas-geladas-da-casa.webp"
    }
  ],
  "config": {}
}
