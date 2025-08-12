let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);
//Es la forma de definir una función en JavaScript, utilizando la palabra reservada function
//una funcion es un bloque que realiza una tarea concreta, en este caso, mostrar un mensaje de alerta  al ususario
function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function VerificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    console.log(numeroDeUsuario === numeroSecreto);
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento('p', `acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //el usuario no acerto
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', 'el número es menor');
        }else{
            asignarTextoElemento('p', 'el número es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
}
//el return es para retornar un valor ahi vemoos q retorna el "numero secreto" pero antes como arriba no siempre es necesario pero se recomienda poner
function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log (numeroGenerado);
    console.log (listaNumerosSorteados);

    //si ya sorteamos todos los numero
    if (listaNumerosSorteados.length === numeroMaximo){
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else{
    //Si el nuemero esta incluido en la lista de numeros sorteados,se vuelve a generar unn numero secreto

    if(listaNumerosSorteados.includes(numeroGenerado)){
        return generarNumeroSecreto();
    } else{
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
     }
}

function condicionesIniciales(){
    asignarTextoElemento('H1', 'juego del número secreto ');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;



}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje intervalo de numeros
    //Generar el numero aletorio
    // inciar el numero de intentos
    condicionesIniciales();
    //desabilitar botn de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

condicionesIniciales();
