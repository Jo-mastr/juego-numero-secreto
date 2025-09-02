/*let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número entre 1 al 10';*/

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() { //Esta función se ejecuta al hacer click en el botón
    //alert('Click desde el botón');
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //Obtenemos el valor del input y lo convertimos a número entero
    

    if (numeroDeUsuario === numeroSecreto) { //Comparamos el número de usuario con el número secreto
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`); //operador ternario para singular o plural
        document.getElementById('reiniciar').removeAttribute('disabled');//quitamos el atributo disabled del botón reiniciar, con esto se habilita el botón
    }else {
        //el uisuario no acertó
        if (numeroDeUsuario > numeroSecreto) { //
            asignarTextoElemento('p', 'El número secreto es menor: ' + numeroDeUsuario);
        }else {
            asignarTextoElemento('p', 'El número secreto es mayor: ' + numeroDeUsuario);
        }
        intentos++; //Aumentamos el número de intentos
        limpiarCaja();
    }
    return;
    /*console.log(typeof(numeroDeUsuario));
    console.log(numeroSecreto);
    console.log(typeof(numeroSecreto));
    console.log(numeroDeUsuario);
    console.log(numeroDeUsuario === numeroSecreto); //El operador === compara valor y tipo de dato
    return;*/
}

function limpiarCaja() {
        document.querySelector('#valorUsuario').value = '';//el # numeral es para buscar por id, .value = ''; es para limpiar el valor del input
        //valorCaja.value = ''; //Limpiamos el valor del input metodo largo
    }

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; //Genera un número aleatorio entre 1 y 10
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Math.random() genera un número entre 0 y 1, al multiplicarlo por 10 obtenemos un número entre 0 y 10, al sumarle 1 obtenemos un número entre 1 y 11, y al usar Math.floor() redondeamos hacia abajo.
    if (listaNumerosSorteados.length == numeroMaximo) { //Si la lista de números sorteados es igual al número máximo, significa que ya se han generado todos los números posibles
        asignarTextoElemento('p','Ya se sortearon todos los números posibles'); //Indicamos al usuario que ya se han generado todos los números posibles
    } else {
    //Si el numnero generado está incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); //Llamamos a la función nuevamente para generar otro número
        } else {
            listaNumerosSorteados.push(numeroGenerado); //Agregamos el número generado a la lista (array)
            return numeroGenerado;
        }
    }//si el numero generado esta incluido en la lista

}   

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del numero secreto!'); //Asignamos el texto al elemento h1
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`); //Asignamos el texto al elemento p
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalo de números
    //generar nuevo número aleatorio
    //Deshabilitar botón de nuevo juego
    //iniciar el número de intentos
    condicionesIniciales();
    //Deshabilitar botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');//agregamos el atributo disabled al botón reiniciar, con esto se deshabilita el botón
   
}

condicionesIniciales(); //Llamamos a la función para establecer las condiciones iniciales del juego

