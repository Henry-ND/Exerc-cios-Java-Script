console.log ("exercicio1");
let nome1 = "Victor";
console.log('Bem-vindo', nome1);

console.log ("exercicio2");
let nome2 = "Victor";
let sobrenome = "Volpi";
let nomecompleto = nome2 + sobrenome
console.log(nomecompleto);

console.log ("exercicio3");
let idade = "16";
let time = "Palmeiras";
let almoçou = true;

console.log("idade:", idade, " = Inteiro");
console.log("Time de futebol:", time, " = String");
if(almoçou){
    console.log("Almoçou? Sim!", almoçou, " = Boleano");

}else{
    console.log("Almoçou? Não!", almoçou, " = Boleano");
}

console.log ("exercicio4")
let numero1= 5;
let numero2= 3;
let numero3= 20;
let numero4= 2;
let numero5= 4;
let soma = numero1 + numero2;
let subtração = numero3 - soma;
let multiplicação = subtração * numero4;
let divisão = multiplicação / numero5;
console.log(divisão);

console.log('Exercício 05');
let numeroA = 7;
let numeroB = 3;

if(numeroA>numeroB){
    console.log(numeroA, "é maior que", numeroB );
}else if(numeroB> numeroA){
    console.log(numeroB, "é maior que", numeroA );
}else{
    console.log(numeroA, "é igual", numeroB );
}


console.log('Exercício 06');
let nota1 = 6;
let nota2= 3;
let nota3= 8;
let media = (nota1+nota2+nota3)/3;
console.log("A média do aluno é:", media);


console.log('Exercício 07');
let numeroC= 10;

if(numeroC%2===0){
    console.log("O número é par");
}else{
    console.log("O número é ímpar");
}

console.log('Exercício 08');
let IdadeEX = 22;

if(IdadeEX > 0, IdadeEX < 12){
    console.log("Você é uma [CRIANÇA]");}

if(IdadeEX > 12, IdadeEX < 18){
    console.log("Você é um [ADOLESCENTE]");

}else if(IdadeEX > 18, IdadeEX < 59){
    console.log("Você é um [ADULTO]");

}else{
    console.log("Você é um [IDOSO]");
}

console.log('Exercício 09');
let Input1 = "avalanche";
let Input2 = "mako123";

if(Input1 == "shinracorp" & Input2 == "mako123"){
    console.log("Login bem-sucedido!");

}else{
    console.log("Usuário ou senha inválidos");
}

console.log('Exercício 10');
let NomeEX = "Cloud";
console.log("Olá," + NomeEX + "!");

console.log('Exercício 11');
function areaRetangulo(base, altura) {
    return base * altura;
}
let base = 5;
let altura = 10;
console.log("Área do retângulo:", areaRetangulo(base, altura));

console.log('Exercício 12');
function celsiusParaFahrenheit(celsius) {
    return celsius * 1.8 + 32;
}
let celsius = 25;
console.log("Temperatura em Fahrenheit:", celsiusParaFahrenheit(celsius));

console.log('Exercício 13');
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log('Exercício 14');
let numero = 7;
console.log("Tabuada do", numero);
for (let i = 1; i <= 10; i++) {
    console.log(numero, "x", i, "=", numero * i);
}
console.log('Exercício 15');
let contador = 10;
while (contador >= 0) {
    console.log(contador);
    contador--;
}

console.log('Exercício 16');
let somaEX = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        somaEX += i;
    }
}
console.log("Soma dos números pares de 1 a 100:", somaEX);

console.log('Exercício 17');
let listaCompras = ["Arroz", "Feijão", "Macarrão", "Leite", "Pão"];
console.log("Terceiro item da lista:", listaCompras[2]);

console.log('Exercício 18');
let frutas = ["Maçã", "Banana", "Laranja", "Uva", "Morango"];
for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

console.log('Exercício 19');
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
if (numeros.includes(7)) {
    console.log("O número 7 existe no vetor!");
} else {
    console.log("O número 7 não existe no vetor!");
}