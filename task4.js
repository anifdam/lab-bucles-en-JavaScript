// //  Tarea 3: Agregar que se reemplace los múltiplos de 7 por "Woof"

for (let i = 1; i < 106; i++) {      //PRIMERA INSTRUCCION: crear un bucle que imprima del 1 al 105
  let output = "";                   // Crear una variable que almacenará el resultado para cada número. Acumulará las palabras Fizz, Buzz y Woof según corresponda. Se reiniciará en cada iteración del bucle.
  if (i % 3 === 0) {                 // SEGUNDA INSTRUCCION: condición - identifica los que son múltiplos de 3
    output += "Fizz";                // Si la condición es verdadera, agrega "Fizz" a la variable output.
  }
  if (i % 5 === 0) {                 // TERCERA INSTRUCCION: condición - identifica los que son múltiplos de 5
    output += "Buzz";                // Si la condición es verdadera, agrega "Buzz" a la variable output.
  }
  if (i % 7 === 0) {                 // CUARTA INSTRUCCION: condición - identifica los que son múltiplos de 7
    output += "Woof";                // Si la condición es verdadera, agrega "Woof" a la variable output.
  }
  console.log(output || i);          // Si output está vacío (es decir, el número no es múltiplo de 3, 5 o 7), imprime el número i. De lo contrario, imprime el contenido de output. Operador lógico OR (||) se usa aquí para elegir entre output y i. 
                                     // Si output tiene contenido, se imprime ese contenido; si está vacío, se imprime i.
};                                 
// Comparación con else if:

for (let i = 1; i < 106; i++) {       //PRIMERA INSTRUCCIÓN: construir el bucle con condición: i < 106
  
                                      //SEGUNDA INSTRUCCIÓN: múltiples condiciones con else if, ir caso por caso
  // Caso 1: Múltiplo de 3, 5 y 7 (ej: 105)
  if (i % 3 === 0 && i % 5 === 0 && i % 7 === 0) {
    console.log("FizzBuzzWoof");
  } 
  // Caso 2: Múltiplo de 3 y 5 (ej: 15)
  else if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } 
  // Caso 3: Múltiplo de 3 y 7 (ej: 21)
  else if (i % 3 === 0 && i % 7 === 0) {
    console.log("FizzWoof");
  } 
  // Caso 4: Múltiplo de 5 y 7 (ej: 35)
  else if (i % 5 === 0 && i % 7 === 0) {
    console.log("BuzzWoof");
  } 
  // Caso 5: Solo múltiplo de 3 (ej: 3)
  else if (i % 3 === 0) {
    console.log("Fizz");
  } 
  // Caso 6: Solo múltiplo de 5 (ej: 5)
  else if (i % 5 === 0) {
    console.log("Buzz");
  } 
  // Caso 7: Solo múltiplo de 7 (ej: 7)
  else if (i % 7 === 0) {
    console.log("Woof");
  } 
  // Caso 8: No es múltiplo de ninguno
  else {
    console.log(i);
  }
  
}