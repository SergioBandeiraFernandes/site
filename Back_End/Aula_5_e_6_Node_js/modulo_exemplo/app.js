var pessoa = require('./commons/pessoa');
var soma = require('./commons/soma');
var imposto = require('./commons/calculoImposto');

eu = pessoa();

console.log(JSON.stringify(eu));
console.log(soma(2,6));

console.log('Valor do produto com imposto: ' + imposto.adicionar(10));
console.log('Valor do imposto: ' + imposto.valor(10));
console.log('Taxa do imposto: ' + imposto.taxa);