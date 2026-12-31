const MIN_ZNAKOW = 3;
const MAX_GRACZY = 8;

const stan = {
  elementy: [
    { nazwa: "Catan", gracze: 4, wypozyczenia: 12 },
    { nazwa: "Dixit", gracze: 6, wypozyczenia: 7 },
    { nazwa: "Azul", gracze: 4, wypozyczenia: 15 },
    { nazwa: "Carcassonne", gracze: 5, wypozyczenia: 9 },
    { nazwa: "Splendor", gracze: 4, wypozyczenia: 4 },
    { nazwa: "Codenames", gracze: 8, wypozyczenia: 11 },
    { nazwa: "Wsiąść do pociągu", gracze: 5, wypozyczenia: 6 },
    { nazwa: "Patchwork", gracze: 2, wypozyczenia: 3 },
  ],
  odwrocone: false,
};

const lista = document.querySelector("#lista");
const licznik = document.querySelector("#licznik");
const odwroc = document.querySelector("#odwroc");

const formularz = document.querySelector("#formularz");
const blad = document.querySelector("#blad");

function render() {
  lista.replaceChildren();

  const elementy = [...stan.elementy];

  elementy.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

  if (stan.odwrocone) {
    elementy.reverse();
  }

  for (const el of elementy) {
    const li = document.createElement("li");

    const strong = document.createElement("strong");
    strong.textContent = el.nazwa;

    const meta = document.createElement("span");
    meta.classList.add("meta");
    meta.textContent = ` – Gracze: ${el.gracze}, wypożyczenia: ${el.wypozyczenia}`;

    li.append(strong, meta);
    lista.append(li);
  }

  licznik.textContent = `Elementów: ${stan.elementy.length}`;
}

odwroc.addEventListener("click", () => {
  stan.odwrocone = !stan.odwrocone;
  render();
});

formularz.addEventListener("submit", (e) => {
  e.preventDefault();

  const fd = new FormData(formularz);

  const nazwa = fd.get("nazwa").trim();
  const gracze = Number(fd.get("gracze"));

  if (nazwa.length < MIN_ZNAKOW) {
    blad.textContent = "Nazwa musi mieć przynajmniej 3 znaki.";
    return;
  }

  if (!Number.isInteger(gracze) || gracze < 1 || gracze > MAX_GRACZY) {
    blad.textContent = "Podaj liczbę graczy od 1 do 8.";
    return;
  }

  stan.elementy.push({
    nazwa: nazwa,
    gracze: gracze,
    wypozyczenia: 0,
  });

  blad.textContent = "";

  formularz.reset();
  formularz.elements.nazwa.focus();

  render();
});

render();
