import { stan } from "./stan.js";
import render from "./widok.js";
import { pobierzDane } from "./api.js";

const odwroc = document.querySelector("#odwroc");

odwroc.addEventListener("click", () => {
  stan.odwrocone = !stan.odwrocone;
  render();
});

async function start() {
  stan.ksiazki = await pobierzDane("dane.json");
  render();
}

start();
