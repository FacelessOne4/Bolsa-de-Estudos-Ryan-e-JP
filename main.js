let nome = prompt("Escreva seu Nome");
let nota = Number(prompt("Informe sua nota"));
let renda = 0;
let resultado = "";
 
if (nota >= 7) {
    renda = Number(prompt("Digite sua renda:"));
 
    if (renda > 3000) {
        resultado = "Reprovado: renda acima do limite";
    } else if (renda > 1500) {
        resultado = "Aprovado com bolsa de 50%";
    } else {
        resultado = "Aprovado com bolsa de 100%";
    }
 
} else {
    resultado = "Reprovado: nota insuficiente";
}
 
alert(
    "Aluno: " + nome + "\n" +
    "Nota: " + nota + "\n" +
    "Renda: " + renda + "\n" +
    "Situação: " + resultado
);