// 1. Lista predefinida de carros
const carros = ["Fusca", "Civic", "Corolla", "Mustang", "Onix"];

const conteudo = document.getElementById("conteudo");

let i = 0;         // Índice para controlar qual carro estamos mostrando
let continuar;     // Variável que vai guardar a resposta do usuário (true ou false)

// Estrutura do-while
do {
    // 2. Mostrar um carro por iteração (usando console.log ou alert)
    conteudo.innerHTML += "<p>Carro atual: " + carros[i] + "</p>";
    
    // Perguntar se deseja continuar para o próximo
    // O confirm() retorna true (Ok) ou false (Cancelar)
    continuar = confirm("Você viu o veículo " + carros[i] + ". Deseja continuar para o próximo carro?");
    
    // Avança para o próximo índice da lista
    i++;

    // 3. O loop para se o usuário clicar em "Cancelar" OU se a lista de carros acabar
} while (continuar && i < carros.length);

alert("Loop finalizado.");