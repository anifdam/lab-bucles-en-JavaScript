//  Tarea 3: Agregar que se reemplace los múltiplos de 5 por "Buzz"

for (let i = 1; i < 106; i++) {           //PRIMERA INSTRUCCION: crear un bucle que imprima del 1 al 105
  if (i %3 === 0 && i %5 === 0) {         //SEGUNDA INSTRUCCION: condición - identifica los que son múltiplos de 3 y 5
     console.log("FizzBuzz");             //Si la condición es verdadera, imprime "FizzBuzz"
  } else if (i %3 === 0) {                //TERCERA INSTRUCCION: condición - identifica los que son múltiplos de 3
    console.log("Fizz");                  //Si la condición es verdadera, imprime "Fizz"
  } else if (i %5 === 0) {                //CUARTA INSTRUCCION: condición - identifica los que son múltiplos de 5
    console.log("Buzz");                  //Si la condición es verdadera, imprime "Buzz"
  }
  else {                                  //QUINTA INSTRUCCION: si ninguna de las condiciones anteriores se cumple,
    console.log(i);                       //Imprime el número actual, es decir i.
  }
};
