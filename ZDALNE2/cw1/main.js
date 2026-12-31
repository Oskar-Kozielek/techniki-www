import { stan } from "./stan.js";
import render from "./widok.js";

const odwroc = document.querySelector("#odwroc");

odwroc.addEventListener("click", () => {
  stan.odwrocone = !stan.odwrocone;
  render();
});

render();
