//  Tarea 2: Reemplazar los múltiplos de 3 por "Fizz"
                                      
                                 //PRIMERA INSTRUCCION: crear un bucle que imprima del 1 al 105
for (let i = 1; i < 106; i++) {  // De la tarea 1:  For: para iniciar el bucle, Let i = 1: crea la variable i (que inicia en 1 también), i < 106: es una condición, se mantiene que el bucle continúa mientras i sea menor que 106, i++: incrementa de 1 en 1 en cada iteración, con cada número que recorre.                    
                                 //SEGUNDA INSTRUCCION: Agregar una condición para que en lugar de imprimir los múltiplos de 3, imprima "Fizz"
  if (i %3 === 0) {              // if: inicia la condición, (i % 3 === 0): verifica si el número actual i es un múltiplo de 3 (es decir, si al dividir i por 3 el resto es 0).
     console.log("Fizz");        // Si la condición es verdadera (es un múltiplo de 3), imprime "Fizz" en lugar del número.
  } else {                       // else: si la condición no se cumple (no es un múltiplo de 3),
    console.log(i);              // imprime el número actual, es decir i.
  };
};
