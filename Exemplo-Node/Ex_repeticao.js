import Promptsync from "prompt-sync"
const prompt = Promptsync()

let num = Number(prompt('Digite um número para a tabuada'))
let op = prompt('Digite a operação: + soma, - Subtração, * Multiplicação, / Divisão: \n ')
for(let i = 1; i<=10; i++ ){
    switch(op){
        case '+':
         console.log(num, op, i, '=', num + i)
        break

        case '-':
         console.log(num, op, i, '=', num - i)
        break

        case '*':
         console.log(num, op, i, '=', num * i)
        break

        case '/':
         console.log(num, op, i, '=', num / i)
        break
        default:
            console.log('operador Inválido!')
    }

}