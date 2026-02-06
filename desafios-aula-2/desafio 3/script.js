let numeroAleatorio = parseInt (Math.random() * 5 + 1)

let numeroSecreto = numeroAleatorio * 2

function mostrarNumero(numero) {
    console.log(`O número secreto é ${numeroSecreto}`)
}

mostrarNumero(numeroAleatorio)