// Seleção dos elementos
const cards = document.querySelectorAll(".memory-card");
const audio = document.getElementById("musica-fundo");
const botaoMusica = document.getElementById("botao-musica");
const somCarta = document.getElementById("som-carta");
const somMatch = document.getElementById("som-match");

// Estado do jogo
let hasFlippedCard = false;
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let musicaPausadaManualmente = false;

// Controle dos sons
function tocarSom(som) {
  som.currentTime = 0;
  som.play().catch(error =>
    console.error("Não foi possível reproduzir o efeito sonoro:", error)
  );
}

// Funções do jogo
function flipCard() {
  if (lockBoard || this === firstCard) return;

  this.classList.add("flip");
  tocarSom(somCarta);

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

function checkForMatch() {
  const isMatch =
    firstCard.dataset.framework === secondCard.dataset.framework;

  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  tocarSom(somMatch);
  resetBoard();
}

function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");

    resetBoard();
  }, 666);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

function embaralharCartas() {
  const cartasEmbaralhadas = [...cards];

  for (let index = cartasEmbaralhadas.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [cartasEmbaralhadas[index], cartasEmbaralhadas[randomIndex]] =
      [cartasEmbaralhadas[randomIndex], cartasEmbaralhadas[index]];
  }

  cartasEmbaralhadas.forEach((card, index) => {
    card.style.order = index;
  });
}

// Controle da música
function atualizarBotaoMusica() {
  botaoMusica.textContent = audio.paused
    ? "Reproduzir música" : "Pausar música";
}

function iniciarMusica() {
  if (audio.paused) {
    audio.play().catch(atualizarBotaoMusica);
  }
}

audio.addEventListener("play", atualizarBotaoMusica);
audio.addEventListener("pause", atualizarBotaoMusica);

document.addEventListener("pointerdown", event => {
  if (
    !musicaPausadaManualmente &&
    (!(event.target instanceof Element) ||
      !event.target.closest("#botao-musica"))
  ) {
    iniciarMusica();
  }
});

botaoMusica.addEventListener("click", () => {
  if (audio.paused) {
    musicaPausadaManualmente = false;
    iniciarMusica();
  } else {
    musicaPausadaManualmente = true;
    audio.pause();
  }
});

// Inicialização
somCarta.volume = 0.4;
somMatch.volume = 0.1;

embaralharCartas();
cards.forEach(card => card.addEventListener("click", flipCard));
iniciarMusica();

