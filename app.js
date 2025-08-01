let numeroSecreto = 0;
let intentos = 0;
let maxIntentos = 5;
let listaNumerosSorteados= [];
let nuemeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento ,texto){
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML = texto;
   return; 
}

function verificarIntento() {
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
 
   if (numeroDeUsuario === numeroSecreto) {
      asignarTextoElemento('p',`Acertaste el numero en ${intentos} ${(intentos ===1)?'vez':'veces'}`);
      document.getElementById('reiniciar').removeAttribute('disabled');
   }else{
      //el usuario no acerto
     if (numeroDeUsuario > numeroSecreto) {
         asignarTextoElemento('p','El numero secreto es menor');
      }else {
        asignarTextoElemento('p','El numero secreto es mayor');
      }
     intentos++;
      if (intentos > maxIntentos) {
         asignarTextoElemento('p', `¡Has alcanzado el límite de ${maxIntentos} intentos! El número era ${numeroSecreto}.`);
         document.getElementById('reiniciar').removeAttribute('disabled');
         return;
      }
     limpiarCaja();
   }
   return;
}

function limpiarCaja(){
  document.querySelector('#valorUsuario').value ='';
}

function generarNumeroSecreto() {
   //console.log(numeroGenerado);
   //console.log(listaNumerosSorteados)
   let numeroGenerado = Math.floor(Math.random() * nuemeroMaximo) + 1;
   console.log(numeroGenerado);
   console.log(listaNumerosSorteados)
   //si ya sorteamos todos  los numeros
   if (listaNumerosSorteados.length === nuemeroMaximo) {
      asignarTextoElemento('p','Ya se sortearon todos los numeros posibles');
   } else {
      //si el numero generado esta incluido en la lista
      if(listaNumerosSorteados.includes(numeroGenerado)){
         return generarNumeroSecreto();
      }else{
         listaNumerosSorteados.push(numeroGenerado);
         return numeroGenerado; 
      }
   }
   
}

function condicionesIniciales() {
   asignarTextoElemento('h1','Juego del número secreto!');
   asignarTextoElemento('p',`Indica un número del 1 al ${nuemeroMaximo}!`);
   numeroSecreto=generarNumeroSecreto();
   intentos=1;
   //console.log(numeroSecreto);
}

function reiniciarJuego(){
   //limpiar caja 
   limpiarCaja();
   //indicar mensage de intervalo de nuemeros
   condicionesIniciales();
   //generar un numero aleatorio
   //inicialisar intentos
   //desabilitar el bote de nuevo juego
   document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();
