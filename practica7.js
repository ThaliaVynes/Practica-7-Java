// Ejercicio 1 – Área de triángulos múltiples
// Crea una función llamada calcularAreaTriangulo que reciba base y altura y devuelva el área:
// Pide al usuario 3 veces la base y altura de diferentes triángulos usando prompt.
// Usa un bucle for para solicitar los datos 3 veces.
// Usa condicional para verificar que base y altura sean mayores que 0.
// Muestra cada área en consola.

function calcularAreaTriangulo(base, altura){
    return (base * altura) / 2;
}

for(let i = 1; i <= 3; i++){
    let base = Number(prompt(`Triángulo ${i}: ingrese la base`));
    let altura = Number(prompt(`Triángulo ${i}: ingrese la altura`));
    if(base > 0 && altura > 0){
        let area = calcularAreaTriangulo(base, altura);
        console.log(`El área del triángulo ${i} es: ${area}`);
    }else{
        console.log(`Error en triángulo ${i}: base y altura deben ser mayores a 0`);
    }
}

// Ejercicio 2 – Conversión de Celsius a Fahrenheit
// Crea una función convertirAFahrenheit que reciba un valor en Celsius y lo convierta a Fahrenheit:
// Pide al usuario 5 temperaturas mediante prompt.
// Usa un bucle para hacer las 5 conversiones.
// Usa un condicional para verificar que el valor ingresado sea un número.
// Muestra cada resultado en consola.
function convertirAFahrenheit(celsius){
    return (celsius * 1.8) + 32;
}
for(let i = 1; i <= 5; i++){
    let celsius = Number(prompt(`Temperatura ${i}: ingrese grados Celsius`));
    if(!isNaN(celsius)){
        let fahrenheit = convertirAFahrenheit(celsius);
        console.log(`${celsius}°C = ${fahrenheit}°F`);
    }else{
        console.log(`Error ${i}: ingrese un número válido`);
    }
}

// Ejercicio 3 – Contar vocales en un texto
// Crea una función contarVocales que reciba un texto y devuelva el número de vocales:
// Pide al usuario 3 textos mediante prompt.
// Usa un bucle para recorrer cada letra del texto.
// Usa condicionales para determinar si un carácter es vocal.
// Muestra en consola cuántas vocales tiene cada texto.

function contarVocales(texto){
    let contador = 0;
    for(let i = 0; i < texto.length; i++){
        let letra = texto[i].toLowerCase();
        if(
            letra == "a" ||
            letra == "e" ||
            letra == "i" ||
            letra == "o" ||
            letra == "u"
        ){
            contador++;
        }
    }
    return contador;
}
for(let i = 1; i <= 3; i++){
    let texto = prompt(`Texto ${i}: ingrese un texto`);
    let cantidad = contarVocales(texto);
    console.log(`El texto ${i} tiene ${cantidad} vocales`);
}

// Ejercicio 4 – Pares e impares en un rango
// Crea una función clasificarParesImpares que reciba dos números inicio y fin y:
// Use un bucle for para recorrer todos los números desde inicio hasta fin.
// Use condicional para imprimir si cada número es par o impar.
// Pide al usuario inicio y fin mediante prompt.
// Muestra el resultado en consola.

function clasificarParesImpares(inicio, fin){
    for(let i = inicio; i <= fin; i++){
        if(i % 2 == 0){
            console.log(`${i} es par`);
        }else{
            console.log(`${i} es impar`);
        }
    }
}
let inicio = Number(prompt("Ingrese número inicio"));
let fin = Number(prompt("Ingrese número fin"));
clasificarParesImpares(inicio, fin);

// Ejercicio 5 – Número mayor y suma
// Crea una función mayorYSuma que reciba 5 números separados y:
// Use un bucle para comparar cada número y encontrar el mayor.
// Use condicionales para verificar cuál es el mayor.
// Calcula también la suma de los 5 números.
// Pide al usuario los 5 números mediante prompt.
// Muestra en consola el número mayor y la suma total.
function mayorYSuma(n1, n2, n3, n4, n5){
    let numeros = [n1, n2, n3, n4, n5];
    let mayor = numeros[0];
    let suma = 0;
    for(let i = 0; i < numeros.length; i++){
        suma += numeros[i];
    if(numeros[i] > mayor){
    mayor = numeros[i];
        }
    }
    console.log(`El número mayor es: ${mayor}`);
    console.log(`La suma total es: ${suma}`);
}
let n1 = Number(prompt("Ingrese número 1"));
let n2 = Number(prompt("Ingrese número 2"));
let n3 = Number(prompt("Ingrese número 3"));
let n4 = Number(prompt("Ingrese número 4"));
let n5 = Number(prompt("Ingrese número 5"));

mayorYSuma(n1, n2, n3, n4, n5);