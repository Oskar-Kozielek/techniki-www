function szkic(p) {
    const TLO = '#15191d';
    const PANEL = '#20272d';
    const TEKST = '#edf1f3';
    const SZARY = '#aeb9c1';
    const AKCENT = '#e47743';

    const ID_SESJI = 'spa';
    const MAX_PIT = 6;
    const WYSOKOSC = 350;

    const PX = 12;
    const PY = 40;
    const PH = 36;

    let kontener;
    let sesja = null;
    let poleSpalanie;
    let poleCzas;
    let opis;
    let staryOpis = '';

    let spalanie = 2.8;
    let okrazenie = 140;
    let pity = [];       // numery okrazen, na ktorych sa pit stopy
    let wybrany = -1;    
    let ciagniety = -1;  

    function ileOkrazen() {
        return Math.ceil(sesja.czasWyscigu_min * 60 / okrazenie);
    }

    function ileNaBaku() {
        return Math.floor(sesja.pojemnoscBaku_l / spalanie);
    }

    function szerokoscPaska() {
        return p.width - 2 * PX;
    }

    function xOkrazenia(okr) {
        return PX + szerokoscPaska() * okr / ileOkrazen();
    }

    function czytajPola() {
        const s = parseFloat(poleSpalanie.value());
        const o = parseFloat(poleCzas.value());
        if (s >= 0.1 && s <= 100) spalanie = s;
        if (o >= 1 && o <= 3600) okrazenie = o;
    }

    // pilnuje, zeby pit stopy byly po kolei i w wyscigu
    function poprawPity() {
        const razem = ileOkrazen();
        while (pity.length > razem - 1) {
            pity.pop();
        }
        for (let i = 0; i < pity.length; i++) {
            let min = 1;
            if (i > 0) min = pity[i - 1] + 1;
            const max = razem - (pity.length - i);
            pity[i] = p.constrain(pity[i], min, max);
        }
    }

    // liczy stinty (odcinki miedzy pit stopami)
    function stinty() {
        const lista = [];
        let start = 0;
        for (let i = 0; i <= pity.length; i++) {
            let koniec = ileOkrazen();
            if (i < pity.length) koniec = pity[i];
            const okr = koniec - start;
            lista.push({
                start: start,
                koniec: koniec,
                okr: okr,
                paliwo: Math.ceil(okr * spalanie),
                zapas: ileNaBaku() - okr
            });
            start = koniec;
        }
        return lista;
    }

    function zrobOpis() {
        const lista = stinty();
        let tekst = 'Wyścig: ' + ileOkrazen() + ' okrążeń. Pit stopy: ' + pity.length + '. ';
        let bledy = 0;
        for (let i = 0; i < lista.length; i++) {
            tekst = tekst + 'Stint ' + (i + 1) + ': ' + lista[i].okr + ' okrążeń, ' + lista[i].paliwo + ' L';
            if (lista[i].zapas < 0) {
                tekst = tekst + ' (za dużo na jeden bak)';
                bledy++;
            }
            tekst = tekst + '. ';
        }
        if (bledy === 0) {
            tekst = tekst + 'Strategia poprawna.';
        } else {
            tekst = tekst + 'Strategia niepoprawna.';
        }
        return tekst;
    }

    function reset() {
        let ile = Math.ceil(ileOkrazen() / ileNaBaku()) - 1;
        if (ile < 0) ile = 0;
        if (ile > MAX_PIT) ile = MAX_PIT;
        pity = [];
        for (let i = 1; i <= ile; i++) {
            pity.push(Math.round(ileOkrazen() * i / (ile + 1)));
        }
        wybrany = -1;
    }

    function przesun(i, okr) {
        let min = 1;
        let max = ileOkrazen() - 1;
        if (i > 0) min = pity[i - 1] + 1;
        if (i < pity.length - 1) max = pity[i + 1] - 1;
        okr = p.constrain(Math.round(okr), min, max);
        if (okr !== pity[i]) {
            pity[i] = okr;
        }
    }

    // nowy pit stop wchodzi na srodek najdluzszego stintu
    function dodajPit() {
        if (pity.length >= MAX_PIT) return;
        const lista = stinty();
        let naj = 0;
        for (let i = 0; i < lista.length; i++) {
            if (lista[i].okr > lista[naj].okr) naj = i;
        }
        if (lista[naj].okr < 2) return;
        pity.splice(naj, 0, lista[naj].start + Math.floor(lista[naj].okr / 2));
        wybrany = naj;
    }

    function usunPit() {
        if (pity.length === 0) return;
        let i = pity.length - 1;
        if (wybrany >= 0) i = wybrany;
        pity.splice(i, 1);
        wybrany = -1;
    }

    p.setup = async function () {
        kontener = document.getElementById('kalk-plotno');
        p.createCanvas(kontener.clientWidth, WYSOKOSC);

        poleSpalanie = p.select('#kalk-spalanie');
        poleCzas = p.select('#kalk-czas');
        opis = p.select('#kalk-opis');
        p.select('#kalk-dodaj').mousePressed(dodajPit);
        p.select('#kalk-usun').mousePressed(usunPit);

        try {
            const dane = await p.loadJSON('dane.json');
            for (let i = 0; i < dane.length; i++) {
                if (dane[i].id === ID_SESJI) sesja = dane[i];
            }
            czytajPola();
            reset();
        } catch (e) {
            console.log(e);
            opis.html('Nie udało się wczytać dane.json. Uruchom stronę przez Live Server.');
        }
    };

    p.windowResized = function () {
        p.resizeCanvas(kontener.clientWidth, WYSOKOSC);
    };

    p.draw = function () {
        p.background(PANEL);
        if (sesja === null) return;

        czytajPola();
        poprawPity();
        const lista = stinty();

        const tekstOpisu = zrobOpis();
        if (tekstOpisu !== staryOpis) {
            opis.html(tekstOpisu);
            staryOpis = tekstOpisu;
        }

        p.textFont('Arial');
        p.textAlign(p.LEFT, p.TOP);
        p.textSize(12);
        p.noStroke();
        p.fill(SZARY);
        p.text('STRATEGIA · ' + ileOkrazen() + ' OKRĄŻEŃ', PX, 12);

        // pasek podzielony na stinty
        for (let i = 0; i < lista.length; i++) {
            const x1 = xOkrazenia(lista[i].start);
            const x2 = xOkrazenia(lista[i].koniec);
            p.stroke(TLO);
            if (lista[i].zapas < 0) {
                p.fill(SZARY);
            } else {
                p.fill(AKCENT);
            }
            p.rect(x1, PY, x2 - x1, PH);
            if (x2 - x1 > 24) {
                p.noStroke();
                p.fill(TLO);
                p.textAlign(p.CENTER, p.CENTER);
                p.text('S' + (i + 1), (x1 + x2) / 2, PY + PH / 2);
            }
        }

        // uchwyty pit stopow
        for (let i = 0; i < pity.length; i++) {
            const x = xOkrazenia(pity[i]);
            p.stroke(TLO);
            p.fill(TEKST);
            if (i === wybrany) {
                p.rect(x - 5, PY - 10, 10, PH + 20);
            } else {
                p.rect(x - 3, PY - 6, 6, PH + 12);
            }
        }

        // lista stintow: okrazenia | paliwo | zapas (+/-) 
        p.noStroke();
        p.textAlign(p.LEFT, p.TOP);
        let razemPaliwa = 0;
        let bledy = 0;
        for (let i = 0; i < lista.length; i++) {
            const s = lista[i];
            razemPaliwa = razemPaliwa + s.paliwo;
            if (s.zapas < 0) {
                bledy++;
                p.fill(SZARY);
                p.text('S' + (i + 1) + ': ' + s.start + '-' + s.koniec + ' | ' + s.paliwo + ' L | ' + s.zapas + ' okr.', PX, 100 + i * 18);
            } else {
                p.fill(TEKST);
                p.text('S' + (i + 1) + ': ' + s.start + '-' + s.koniec + ' | ' + s.paliwo + ' L | +' + s.zapas + ' okr.', PX, 100 + i * 18);
            }
        }

        p.textSize(14);
        p.fill(AKCENT);
        if (bledy === 0) {
            p.text('Strategia poprawna. Pit stopy: ' + pity.length + ', razem ' + razemPaliwa + ' L.', PX, 232, szerokoscPaska(), 40);
        } else {
            p.text('Za mało paliwa w stintach: ' + bledy + '. Przesuń pit stop albo dodaj nowy.', PX, 232, szerokoscPaska(), 40);
        }

        p.textSize(11);
        p.fill(SZARY);
        p.text('Przeciągnij pit stop albo zaznacz go i użyj strzałek lewo/prawo. R: reset. Ostatnia liczba w linii to zapas (+) lub brak (-) okrążeń.', PX, 276, szerokoscPaska(), 70);
    };

    p.mousePressed = function () {
        if (sesja === null) return;
        if (p.mouseY < PY - 12 || p.mouseY > PY + PH + 12) return;
        for (let i = 0; i < pity.length; i++) {
            if (Math.abs(p.mouseX - xOkrazenia(pity[i])) < 12) {
                ciagniety = i;
                wybrany = i;
            }
        }
    };

    p.mouseDragged = function () {
        if (ciagniety >= 0) {
            przesun(ciagniety, p.map(p.mouseX, PX, PX + szerokoscPaska(), 0, ileOkrazen()));
        }
    };

    p.mouseReleased = function () {
        ciagniety = -1;
    };

    p.keyPressed = function () {
        if (sesja === null) return;
        if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

        if (p.key === 'r' || p.key === 'R') {
            reset();
        }
        if (wybrany >= 0 && p.key === 'ArrowLeft') {
            przesun(wybrany, pity[wybrany] - 1);
        }
        if (wybrany >= 0 && p.key === 'ArrowRight') {
            przesun(wybrany, pity[wybrany] + 1);
        }
    };
}

new p5(szkic, 'kalk-plotno');
