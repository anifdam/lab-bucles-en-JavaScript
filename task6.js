// Tarea 6: guardar los resultados

import promptSync from 'prompt-sync';

const prompt = promptSync();

const limit = parseInt(prompt("Hasta donde jefe?")); 

let results = [];                                            //Arreglo: declarar un array vacío para guardar los resultados

if (limit <= 105) {
  for (let i = 1; i <= limit; i++) {
    let output = "";
    if (i % 3 === 0) {
      output += "Fizz";
    }
    if (i % 5 === 0) {
      output += "Buzz";
    }
    if (i % 7 === 0) {
      output += "Woof";
    }
    results.push(output || i);                                //Guardar el resultado en el arreglo usando push (output si tiene valor, o i si está vacío)
  }
  console.log(results);                                       //Mostrar el array completo
  console.log(`Total: ${results.length}`);                    //Mostrar el total de elementos
} else {
  console.log("Solo hasta el 105, jefe");
}

// Utilizando else if

//import promptSync from 'prompt-sync';

//const prompt = promptSync();

//const limit = parseInt(prompt("Hasta donde jefe?"));

//let results = [];

if (limit <= 105) {
  for (let i = 1; i <= limit; i++) {
    // Verificar divisibilidad por 3, 5 y 7 (105)
    if (i % 3 === 0 && i % 5 === 0 && i % 7 === 0) {
      results.push("FizzBuzzWoof");
    }
    // Verificar divisibilidad por 3 y 5 (15)
    else if (i % 3 === 0 && i % 5 === 0) {
      results.push("FizzBuzz");
    }
    // Verificar divisibilidad por 3 y 7 (21)
    else if (i % 3 === 0 && i % 7 === 0) {
      results.push("FizzWoof");
    }
    // Verificar divisibilidad por 5 y 7 (35)
    else if (i % 5 === 0 && i % 7 === 0) {
      results.push("BuzzWoof");
    }
    // Verificar solo divisibilidad por 3
    else if (i % 3 === 0) {
      results.push("Fizz");
    }
    // Verificar solo divisibilidad por 5
    else if (i % 5 === 0) {
      results.push("Buzz");
    }
    // Verificar solo divisibilidad por 7
    else if (i % 7 === 0) {
      results.push("Woof");
    }
    // Si no cumple ninguna condición, guardar el número
    else {
      results.push(i);
    }
  }
  console.log(results);
  console.log(`Total: ${results.length}`);
} else {
  console.log("Solo hasta el 105, jefe");
}