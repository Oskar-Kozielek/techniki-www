const KROK = 5;
const MAX = KROK * 10;

const stan = { licznik: 0 };

const wartosc = document.querySelector("#wartosc");
const minus = document.querySelector("#minus");
const plus = document.querySelector("#plus");
const zeruj = document.querySelector("#zeruj");
const info = document.querySelector("#info");

function render() {
  wartosc.textContent = stan.licznik;
  info.textContent = `Krok ${KROK}, maksimum ${MAX}`;

  minus.disabled = stan.licznik === 0;
  plus.disabled = stan.licznik === MAX;
  zeruj.disabled = stan.licznik === 0;

  wartosc.classList.toggle("max", stan.licznik === MAX);
}

plus.addEventListener("click", () => {
  stan.licznik = Math.min(stan.licznik + KROK, MAX);
  render();
});

minus.addEventListener("click", () => {
  stan.licznik = Math.max(stan.licznik - KROK, 0);
  render();
});

zeruj.addEventListener("click", () => {
  stan.licznik = 0;
  render();
});

render();
