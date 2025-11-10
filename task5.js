// Tarea 5: Permitir al usuario definir el límite superior del bucle, hasta un máximo de 105

// Utilizando output
import promptSync from 'prompt-sync';                //Importa la librería prompt-sync para poder recibir entrada del usuario      

const prompt = promptSync();                         //Crea una instancia de prompt para usarla más adelante como función

const limit = parseInt(prompt("Hasta donde jefe?")); //Pide input al usuario y lo convierte a número entero con parseInt()

if (limit <= 105) {                                  //Valida que el número no sea mayor a 105
  for (let i = 1; i <= limit; i++) {                 //Inicia un bucle desde 1 hasta el límite
    let output = "";                                 //Crea una variable vacía para almacenar el resultado de cada iteración
    if (i % 3 === 0) {                               //Verifica si i es múltiplo de 3
      output += "Fizz";                              //Si es múltiplo de 3, agrega "Fizz" a output  
    }
    if (i % 5 === 0) {                               //Verifica si i es múltiplo de 5
      output += "Buzz";                              //Si es múltiplo de 5, agrega "Buzz" a output
    }
    if (i % 7 === 0) {                               //Verifica si i es múltiplo de 7
      output += "Woof";                              //Si es múltiplo de 7, agrega "Woof" a output
    }
    console.log(output || i);                        //Imprime output si no está vacío; de lo contrario, imprime i
  }
} else {                                             //Si el límite es mayor a 105
  console.log("Solo hasta el 105, jefe");            //Imprime un mensaje indicando la restricción
}

// Utilizando else if

//import promptSync from 'prompt-sync';

//const prompt = promptSync();

//const limit = parseInt(prompt("Hasta donde jefe?"));

if (limit <= 105) {
  for (let i = 1; i <= limit; i++) {                       //Bucle desde 1 hasta el límite definido por el usuario
    // Verificar divisibilidad por 3, 5 y 7 (105)
    if (i % 3 === 0 && i % 5 === 0 && i % 7 === 0) {       //Condición para múltiplos de 3, 5 y 7
      console.log("FizzBuzzWoof");                         //Imprime "FizzBuzzWoof"
    }
    // Verificar divisibilidad por 3 y 5 (15)              
    else if (i % 3 === 0 && i % 5 === 0) {                 //Condición para múltiplos de 3 y 5
      console.log("FizzBuzz");                             //Imprime "FizzBuzz"
    }
    // Verificar divisibilidad por 3 y 7 (21)
    else if (i % 3 === 0 && i % 7 === 0) {                 //Condición para múltiplos de 3 y 7
      console.log("FizzWoof");                             //Imprime "FizzWoof"
    }
    // Verificar divisibilidad por 5 y 7 (35)
    else if (i % 5 === 0 && i % 7 === 0) {                 //Condición para múltiplos de 5 y 7
      console.log("BuzzWoof");                             //Imprime "BuzzWoof"
    }
    // Verificar solo divisibilidad por 3
    else if (i % 3 === 0) {                                //Condición para múltiplos de 3
      console.log("Fizz");                                 //Imprime "Fizz"
    }
    // Verificar solo divisibilidad por 5
    else if (i % 5 === 0) {                                //Condición para múltiplos de 5
      console.log("Buzz");                                 //Imprime "Buzz"
    }
    // Verificar solo divisibilidad por 7
    else if (i % 7 === 0) {                                //Condición para múltiplos de 7
      console.log("Woof");                                 //Imprime "Woof"
    }
    // Si no cumple ninguna condición, imprimir el número
    else {                                                 //Si ninguna condición anterior se cumple
      console.log(i);                                      //Imprime el número actual i
    }
  }
} else {                                                   //Si el límite es mayor a 105
  console.log("Solo hasta el 105, jefe");                  //Imprime un mensaje indicando la restricción
}