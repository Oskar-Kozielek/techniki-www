
import { stan } from './stan.js';
import render from './widok.js';
import { pobierzDane } from './api.js';
import { czekaj } from './pomoc.js';

const OPOZNIENIE = 1000;

const odwroc = document.querySelector('#odwroc');
const ponow = document.querySelector('#ponow');
const zrodlo = document.querySelector('#zrodlo');

async function wczytaj() {
    stan.status = 'ladowanie';
    stan.blad = '';

    render();

    await czekaj(OPOZNIENIE);

    try {
        stan.ksiazki = await pobierzDane(stan.adres);
        stan.status = 'gotowe';
    } catch (err) {
        stan.status = 'blad';
        stan.blad = err.message;
    }

    render();
}

odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

zrodlo.addEventListener('change', () => {
    stan.adres = zrodlo.value;
    wczytaj();
});

ponow.addEventListener('click', () => {
    wczytaj();
});

wczytaj();
