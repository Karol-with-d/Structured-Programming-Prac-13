// EJERCICIO 1 
let n = 5;
let triangulo = []
for (let i = 0; i < n; i++) {
    let fila = [];
    for (let j = 0; j <= i; j++) {
        if (j === 0 || j === i) {
            fila.push(1);
        } else {
            let fila_anterior = triangulo[i - 1];
            let numero = fila_anterior[j - 1] + fila_anterior[j];
            fila.push(numero);
        }
    }
    triangulo.push(fila);

console.log(triangulo)


//EJERCICIO 2
let texto = "Hola todos";
let contador = 0
for (let i = 0; i < texto.length; i++) {
    let letra = texto[i].toLowerCase();
    if (letra === 'a' || letra === 'e' || letra === 'i' || letra === 'o' || letra === 'u') {
        contador++;
    }

console.log(contador)


//EJERCICIO 3

let numeros1 = [3, 7, 2, 9, 1, 5];
let mayor1 = numeros1[0];

for (let i = 1; i < numeros1.length; i++) {
    if (numeros1[i] > mayor1) {
        mayor1 = numeros1[i];
    }
}

console.log(mayor1);


let numeros2 = [-1, -5, -2, -8];
let mayor2 = numeros2[0];

for (let i = 1; i < numeros2.length; i++) {
    if (numeros2[i] > mayor2) {
        mayor2 = numeros2[i];
    }
}
}

console.log(mayor2);}
