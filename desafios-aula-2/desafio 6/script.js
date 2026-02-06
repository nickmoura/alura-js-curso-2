let numeroAleatorio = parseInt(Math.random() * 10 + 1)

function mostrarMulti(num) {
    let resultado = num * num
    console.log(`${numeroAleatorio} ao quadrado é igual a ${resultado}`)
}

mostrarMulti(numeroAleatorio)