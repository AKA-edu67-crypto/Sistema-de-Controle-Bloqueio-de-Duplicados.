// Uma lista na memória (array) para guardar os nomes dos produtos
//que vc tem no carrinho
let produtosNoEstoque = ["arroz", "feijao", "macarrao", "pipoca"]


const itemInput = document.querySelector(".itemInput")
const btnAdicionar = document.querySelector(".btnAdicionar")
const listaEstoque = document.querySelector('ul');


btnAdicionar.addEventListener ("click", () => {
// Guardamos o texto digitado na variável 'texto'
    const textoDigitado = itemInput.value
    const textoLimpo = textoDigitado.trim();// Remove espaços extras antes de testar

    // Se o texto limpo for igual a nada (""), para tudo!
    if (textoLimpo === "") {
        alert ("por favor, digite o nome do produto!")
        return // Esse 'return' faz o JavaScript parar aqui e NÃO criar o <li>
    }

     // --- NOVA VALIDAÇÃO DO PASSO 4 ---
    if(produtosNoEstoque.includes(textoLimpo)) {
        alert ("esse produto ja esta no estoque")
        itemInput.value = ""
        return
    }

    const novoItem = document.createElement("li")
    novoItem.textContent = textoLimpo
    listaEstoque.appendChild(novoItem)
// 1. Cria a tag <li> na memória
// 2. Coloca o texto digitado dentro da tag <li>
// 3. Joga o <li> para dentro da sua <ul> na tela

    produtosNoEstoque.push(textoLimpo)

// Limpamos o campo de texto na tela
    itemInput.value = ""
})