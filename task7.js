//Tarea 7: Números primos por palabras     --- Números primos son los que solo es divisible por 1 y por sí mismo
//Hay dos casos: FizzBuzzWoof (de ejercicios anteriores) y los números primos (si es así, usar buzzWords)
//Se decidió que primero se verá si es 3, 5 o 7, si no es múltiplo ni de 3, 5 o 7 pero es primo, será buzzWords

import promptSync from 'prompt-sync';

const prompt = promptSync();

const limit = parseInt(prompt("Hasta donde jefe?"));

let buzzWords = ["Fizz", "Buzz", "Woof", "Bark", "Awoo", "Bang"];           // Se agregaron las buzzWords en un arreglo

let results = [];                                                           //Arreglo: declarar un array vacío para guardar los resultados

if (limit <= 105) {
  for (let i = 1; i <= limit; i++) {
    let output = "";
    
    // Verificar FizzBuzzWoof primero
    if (i % 3 === 0) {
      output += "Fizz";
    }
    if (i % 5 === 0) {
      output += "Buzz";
    }
    if (i % 7 === 0) {
      output += "Woof";
    }
    
    // Si output está vacío, verificar si es primo
    if (output === "") { 
      let esPrimo = true;
      
      if (i <= 1) {
        esPrimo = false;
      }
      
      // Revisar si tiene divisores entre 2 y i-1
      for (let j = 2; j < i; j++) {
        if (i % j === 0) {
          esPrimo = false;
          break; // Sale del bucle si encuentra un divisor
        }
      }
      
      // Si es primo, usar una palabra del arreglo
      if (esPrimo) {
        let indice = i % buzzWords.length;
        output = buzzWords[indice];
      }
    }
    
    // Guardar en el arreglo
    if (output === "") {
      results.push(i);
    } else {
      results.push(output);
    }
  }
  
  console.log(results);
  console.log(`Total: ${results.length}`);
  
} else {
  console.log("Solo hasta el 105, jefe");
}