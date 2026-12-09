import PromptSync from "prompt-sync";
const prompt = PromptSync();

// Inicializar o Array com 5 animais
let animais = ["Leão", "Elefante", "Girafa", "Macaco", "Zebra"];

// Mostrar o Array
console.log("Animais:", animais);

// Inserir novos animais
let quantidade = Number(prompt("Quantos animais deseja inserir? "));

for (let i = 0; i < quantidade; i++) {
    let nome = prompt("Digite o nome do animal: ");
    animais.push(nome);
}

// Mostrar Array atualizado
console.log("Array atualizado:", animais);

// Mostrar tamanho do Array
console.log("Total de animais:", animais.length);

// Remover animais
let opcao = Number(prompt("1 - Remover primeiro animal\n2 - Remover último animal\nEscolha: "));

if (opcao == 1) {
    animais.shift();
} else if (opcao == 2) {
    animais.pop();
} else {
    console.log("Opção inválida!");
}

console.log("Array após remoção:", animais);

// Buscar animal
let busca = prompt("Digite o nome do animal que deseja buscar: ");

if (animais.includes(busca)) {
    console.log("Animal cadastrado!");
} else {
    console.log("Animal não está cadastrado.");
}
        
     



