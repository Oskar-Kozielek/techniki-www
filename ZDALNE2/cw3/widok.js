
import { stan } from './stan.js';

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const komunikat = document.querySelector('#komunikat');
const ponow = document.querySelector('#ponow');
const odwroc = document.querySelector('#odwroc');
const zrodlo = document.querySelector('#zrodlo');

export default function render() {
    lista.replaceChildren();

    odwroc.disabled = stan.status !== 'gotowe';
    zrodlo.disabled = stan.status === 'ladowanie';

    ponow.hidden = stan.status !== 'blad';

    if (stan.status === 'ladowanie') {
        komunikat.textContent = 'Wczytywanie...';
        licznik.textContent = '';
        return;
    }

    if (stan.status === 'blad') {
        komunikat.textContent = `Błąd: ${stan.blad}`;
        licznik.textContent = '';
        return;
    }

    komunikat.textContent = '';

    const widok = [...stan.ksiazki].sort((a, b) =>
        a.tytul.localeCompare(b.tytul, 'pl')
    );

    if (stan.odwrocone) {
        widok.reverse();
    }

    for (const k of widok) {
        const li = document.createElement('li');

        const tytul = document.createElement('strong');
        tytul.textContent = k.tytul;

        const meta = document.createElement('span');
        meta.textContent = ` · ${k.autor} · ${k.rok}`;

        li.append(tytul, meta);
        lista.append(li);
    }

    licznik.textContent = `Wczytano ${widok.length} pozycji z dane.json`;
}
