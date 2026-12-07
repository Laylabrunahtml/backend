import Promptsync from "prompt-sync"
const prompt = Promptsync()

console.log(`## CARDÀPIO ##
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
    switch(opcao){
        case 1:
            console.log('Pedido: ', qtdade, 'Burguer Total:', qtdade*19.50)
            break
        case 2:
            console.log('Pedido: ', qtdade, 'X-Burguer Total:', qtdade*21.50)
            break
        case 3:
            console.log('Pedido: ', qtdade, 'X-Salada Total:', qtdade*23.50)
            break
        case 4:
            console.log('Pedido: ', qtdade, 'X-Bacon Total:', qtdade*24.50)
            break
        case 5:
            console.log('Pedido: ', qtdade, 'X-Bacon Egg Total:', qtdade*25.50)
            break
        case 6:
            console.log('Pedido: ', qtdade, 'X-Tudo Total:', qtdade*25.50)
            break
        case 7:
            console.log('Pedido: ', qtdade, 'Caipira Total:', qtdade*22.50)
            break

        default:
            console.log('Número invalido! Escolha de 1 a 7.')
    }
        

