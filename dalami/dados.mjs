// Dados de exemplo da demonstração. Nenhum vínculo com o banco do estabelecimento.
export default {
  "categorias": [
    {
      "id": 1,
      "ativo": true,
      "ordem": 1,
      "nome": "Doces",
      "descricao": ""
    }
  ],
  "produtos": [
    {
      "id": 1,
      "ativo": true,
      "disponivel": true,
      "ordem": 1,
      "destaque": false,
      "nome": "Torta de brigadeiro",
      "descricao": "Brigadeiro cremoso sobre base crocante.",
      "preco": 16,
      "promocao": 13.5,
      "categoriaId": 1,
      "imagem": "torta-brigadeiro.jpeg"
    },
    {
      "id": 2,
      "ativo": true,
      "disponivel": true,
      "ordem": 2,
      "destaque": false,
      "nome": "Fatia de bolo de morango",
      "descricao": "Creme, morango fresco e merengue maçaricado.",
      "preco": 15,
      "categoriaId": 1,
      "imagem": "bolo-morango.jpeg"
    },
    {
      "id": 3,
      "ativo": true,
      "disponivel": true,
      "ordem": 3,
      "destaque": false,
      "nome": "Brigadeiro gourmet",
      "descricao": "Unidade. Nove sabores no balcão todo dia.",
      "preco": 6,
      "categoriaId": 1,
      "imagem": "docinhos.jpeg"
    },
    {
      "id": 4,
      "ativo": true,
      "disponivel": true,
      "ordem": 4,
      "destaque": false,
      "nome": "Fatia de bolo de chocolate",
      "descricao": "Massa úmida de chocolate com recheio cremoso e cereja.",
      "preco": 14,
      "categoriaId": 1,
      "imagem": "bolo-chocolate.jpeg"
    }
  ],
  "destaques": [
    {
      "id": 1,
      "ordem": 1,
      "ativo": true,
      "produtoId": 1
    },
    {
      "id": 2,
      "ordem": 2,
      "ativo": true,
      "produtoId": 2
    },
    {
      "id": 3,
      "ordem": 3,
      "ativo": true,
      "produtoId": 3
    },
    {
      "id": 4,
      "ordem": 4,
      "ativo": true,
      "produtoId": 4
    }
  ]
}
