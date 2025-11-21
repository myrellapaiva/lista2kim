function q1() {
    let A = Number(prompt("Valor de A:"));
    let B = Number(prompt("Valor de B:"));
    let C = Number(prompt("Valor de C:"));

    if (A + B < C) {
        alert("A soma de A + B é menor que C");
    } else {
        alert("A soma de A + B NÃO é menor que C");
    }
}

function q2() {
    let num = Number(prompt("Digite um número:"));

    if (num % 2 === 0) {
        alert("O número é PAR");
    } else {
        alert("O número é ÍMPAR");
    }
}

function q3() {
    let A = Number(prompt("Valor de A:"));
    let B = Number(prompt("Valor de B:"));
    let C;

    if (A === B) {
        C = A + B;
    } else {
        C = A * B;
    }

    alert("O valor de C é: " + C);
}

function q4() {
    let num = Number(prompt("Digite um número:"));
    let resultado;

    if (num > 0) {
        resultado = num * 2;
        alert("O dobro é: " + resultado);
    } else {
        resultado = num * 3;
        alert("O triplo é: " + resultado);
    }
}

function q5() {
    let x = Number(prompt("Digite um número:"));
    let resultado;

    if (x % 2 === 0) {
        resultado = x + 5;
    } else {
        resultado = x + 8;
    }

    alert("Resultado: " + resultado);
}

function q6() {
    let altura = Number(prompt("Digite a altura (em metros):"));
    let sexo = prompt("Digite o sexo (M/F):").toUpperCase();
    let pesoIdeal;

    if (sexo === "M") {
        pesoIdeal = (72.7 * altura) - 58;
    } else if (sexo === "F") {
        pesoIdeal = (62.1 * altura) - 44.7;
    } else {
        alert("Sexo inválido!");
        return;
    }

    alert("Peso ideal: " + pesoIdeal.toFixed(2) + " kg");
}

function q7() {
    let peso = Number(prompt("Digite o peso (kg):"));
    let altura = Number(prompt("Digite a altura (m):"));

    let imc = peso / (altura * altura);
    let condicao = "";

    if (imc < 18.5) {
        condicao = "Abaixo do peso";
    } else if (imc < 25) {
        condicao = "Peso normal";
    } else if (imc < 30) {
        condicao = "Acima do peso";
    } else {
        condicao = "Obeso";
    }

    alert("IMC: " + imc.toFixed(2) + "\nCondição: " + condicao);
}
