const produtos = [
    {id: 1, nome: "Blusa", preco: 39.99},
    {id: 2, nome: "Calça", preco: 39.99},
    {id: 3, nome: "Tênis", preco: 39.99},
];

const produtosJson = JSON.stringify(produtos);/*converte uma lista em JSON */

console.log(produtos);
console.log(produtosJson);

const produtosObj = JSON.parse(produtosJson);/*converte um JSON em uma lista */
console.log(produtosObj);