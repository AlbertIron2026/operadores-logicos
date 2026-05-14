/*
Hemos visto:

OPERADORES ARIMETICOS:
+, -, *, /, % (modulo: es el resto de una división) 
**2 para el cuadrado, **3 para el cubo, etc => existe un Math.pow() que lo hace directamente
= asignar un valor a una variable

OPERADORES DE COMPARACION
== ¿Es igual el primero al segundo?
=== ¿Son iguales y además es el mismo tipo?
> y >=  (ojo, no usar =>, que indica una función flecha)
< y <=
!= no es igual a
!== no es igual ni en valor ni en tipo

Faltan:
OPERADORES LOGICOS: Y, O, EL CONTRARIO (NO ES)
AND, OR, NOT
En javascript, se escriben así:
AND ====> && (doble ampersand)
OR ====> || (dos barras verticales, en la tecla 1 'pipe')
NOT ====> ! no es. !salir => si no es salir, no salgas del bucle. Va bien para trabajar con true or false
ejemplo while(!true) siaalgo es true y le pones ! es false
*/

// si tienes mas de 18 años y vives en barcelona, tienes descuento.
/*
let edad= parseInt(prompt("Qué edad tienes?"));
let lugar = prompt("Dónde vives?").toLowerCase();

if(edad>=18 && lugar=="barcelona"){
    alert("FELICIDADES! Tienes descuento!");
} else{
    alert("pagas precio completo");
}*/

// si tienes mas de 18 años y vives en barcelona, tienes descuento.
// si tienes menos de 18 años y vives en barcelona, no puedes entrar!
// si tienes mas de 18 años y no vives en barcelona, pagas precio completo
let edad= parseInt(prompt("Qué edad tienes?"));
let lugar = prompt("Dónde vives?");
/*
if(edad>=18 && (lugar=="barcelona" || lugar=="Barcelona" || lugar=="BARCELONA")){
    alert("FELICIDADES! Tienes descuento!");
} else if((edad<18))
    alert("no puedes entrar!");
else{
    alert("pagas precio completo");
}
    */

//comprobacion suelta a ver si funciona el NOT (!)
//edad mayor o igual a 18 y no vives en barcelona
if(edad>=18 && (lugar != "barcelona" && lugar != "Barcelona")){
    //comparacion redundante que no hace falta
    alert("pagas precio completo");
} else{ // edad o lugar incorrectos
    alert("vives en " + lugar + " y tienes " + edad + " años");
}

/*
GANADOR DE LA CARRERA
si el ganador de la carrera es valenciano y come galletas, 
o bien es francés y come yogur,  
o bien NO es chino y come fideos, 
=> le damos el primer premio de la carrera
si no cumple alguna de estas condiciones, no le damos el premio

*/