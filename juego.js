document.getElementById("intentoJugador").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    comprobarIntento();
  }
});
function generarNumero(){
  let numero = Math.floor(Math.random() * 10) + 1;
  return numero;
}
let numeroSecreto = generarNumero();
let intentos = 5

function comprobarIntento(){
  let intento = document.getElementById("intentoJugador").value;
  if(intento == numeroSecreto){
    document.getElementById("resultado").textContent = "¡Correcto!";
    document.getElementById("intentoJugador").disabled = true;
    setTimeout(yaGanaste, 2000);
  } else if (intento < numeroSecreto){
    document.getElementById("resultado").textContent = "El número secreto es mayor.";
    intentos--;
  } else if (intento > numeroSecreto){
    document.getElementById("resultado").textContent = "El número secreto es menor.";
    intentos--;
  }

  if (intentos == 0){
    document.getElementById("resultado").textContent = "Perdiste, el numero secreto era " + numeroSecreto;
    document.getElementById("intentoJugador").disabled = true;
    setTimeout(reiniciarJuego, 2000);
  } else {
    document.getElementById("contador").textContent = "Intentos: " + intentos;
  }
}

function reiniciarJuego(){
  numeroSecreto = generarNumero();
  intentos = 5;
  document.getElementById("contador").textContent = "Intentos: " + intentos;
  document.getElementById("resultado").textContent = "";
  document.getElementById("intentoJugador").disabled = false;
  document.getElementById("intentoJugador").value = "";
}

function yaGanaste(){
  window.location.href = "https://www.youtube.com/watch?v=ClZKZKDf3AI";
}
