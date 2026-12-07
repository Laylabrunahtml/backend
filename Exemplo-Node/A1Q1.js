import Promptsync from "prompt-sync"
const prompt = Promptsync()

console.log('Responda as perguntas com SIM ou NÂO')
let p1 = Number(prompt('Você telefonou para a vítima?'))
let p2 = Number(prompt('Você esteve no local do crime?'))
let p3 = Number(prompt('Você mora perto da vítima?'))
let p4 = Number(prompt('Você devia vítima?'))
let p5 = Number(prompt('Você já trabalhou com a vítima?'))
let sim = 0
 
if(p1 === 1){
    sim = sim + 1
}
if(p2 === 1){
    sim = sim + 1
}
if(p3 === 1){
    sim = sim + 1
}
if(p4 === 1){
    sim = sim + 1
}
if(p5 === 1){
    sim = sim + 1
}
if(sim === 2){
    console.log('VOCÊ é SUSPEITO no crime!')
}else if(sim === 3 || sim === 4){
    console.log('VOCÊ é CÚMPLICE no crime!')
}else if(sim === 5){
    console.log('VOCÊ é CULPADO no crime!')
}else{
    console.log('VOCÊ é INOCENTE no crime!')
}