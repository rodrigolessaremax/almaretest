let casa = 0;
let visitante = 0;

function atualizarPlacar() {
  document.getElementById("placar").innerText = casa + " x " + visitante;
}

function golCasa() {
  casa++;
  atualizarPlacar();
}

function golVisitante() {
  visitante++;
  atualizarPlacar();
}