let nota1 = 10;
let nota2 = 10;
let nota3 = 10;
let nota4 = 5;

function calcularMedia(nota1, nota2, nota3, nota4) {
  let media = (nota1 + nota2 + nota3 + nota4) / 4;
};

function verificarAprovacao(media) {
    return media >= 5 ? "Aprovado" : "Reprovado";
}

calcularMedia(nota1, nota2, nota3, nota4);