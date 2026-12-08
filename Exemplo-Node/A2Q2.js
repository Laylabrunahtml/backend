import Promptsync from "prompt-sync"
const prompt = Promptsync()

let continuar
let itensPedido = 0
let total = 0
let totalPedido = 0

do {
    console.log(`## CARDÁPIO ##
    1-Burguer - R$ 19,50
    2-X-Burguer - R$ 21,50
    3-X-Salada - R$ 23,50
    4-X-Bacon - R$ 24,50
    5-X-Bacon Egg - R$ 25,50
    6-X-Tudo - R$ 25,50
    7-Caipira - R$ 22,50
    `)

    let opcao = Number(prompt(`Digite de 1 a 7 para escolher seu pedido: `))
    let qtdade = Number(prompt(`Digite a quantidade: `))
    switch (opcao) {
        case 1:
            console.log('Pedido: ', qtdade, 'Burguer\n Total:', qtdade * 19.50)
            total = qtdade * 19.50
            break
        case 2:
            console.log('Pedido: ', qtdade, 'X-Burguer\n Total:', qtdade * 21.50)
            total = qtdade * 21.50
            break
        case 3:
            console.log('Pedido: ', qtdade, 'X-Salada\n Total:', qtdade * 23.50)
            total = qtdade * 23.50
            break
        case 4:
            console.log('Pedido: ', qtdade, 'X-Bacon\n Total:', qtdade * 24.50)
            total = qtdade * 24.50
            break
        case 5:
            console.log('Pedido: ', qtdade, 'X-Bacon Egg\n Total:', qtdade * 25.50)
            total = qtdade * 25.50
            break
        case 6:
            console.log('Pedido: ', qtdade, 'X-Tudo\n Total:', qtdade * 25.50)
            total = qtdade * 25.50
            break
        case 7:
            console.log('Pedido: ', qtdade, 'Caipira\n Total:', qtdade * 22.50)
            total = qtdade * 22.50
            break

        default:
            console.log('Número invalido! Escolha de 1 a 7.')
    }
    totalPedido = totalPedido + total
    itensPedido = itensPedido + qtdade
    continuar = prompt('Desejar continuar S ou N?').toLowerCase() //toUpper
} while (continuar === 's')
    console.log('## Nota do Pedido ##\nQuantidade de itens: ', itensPedido, "\ntotal do Pedido: ", totalPedido)
