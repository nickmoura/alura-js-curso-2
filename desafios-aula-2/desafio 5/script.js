const gerarAleatorio = () => Math.floor(Math.random() * 100)
let aleatorio1 = gerarAleatorio()
let aleatorio2 = gerarAleatorio()

function devolverMaior(num1, num2) {
    if (num1 > num2) {
        console.log(`${num1} é, obviamente, maior que ${num2}`);
    } else {
        console.log(`${num2} é, obviamente, maior que ${num1}`);
    }
}

devolverMaior(aleatorio1, aleatorio2)