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

render();
