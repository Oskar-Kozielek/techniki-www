# ZDALNE1 – odpowiedzi

Imię i nazwisko: Oskar Koziełek

## Ćw. 1

Bo wtedy wszystko, co widać na stronie, ustawiamy w jednym miejscu, czyli w render(). Kliknięcie tylko zmienia liczbę w stanie. Gdybyśmy wpisywali textContent od razu w obsłudze kliknięcia, to w każdej z trzech (plus, minus, zeruj) musielibyśmy pamiętać o disabled i o max. Byłby ten sam kod kilka razy i łatwo byłoby o czymś zapomnieć.

## Ćw. 2

Moja lista pokaże po prostu ten napis, dokładnie `<img src=x onerror=alert(1)>`, bo używam textContent i przeglądarka traktuje to jak zwykły tekst.

Przy innerHTML przeglądarka uznałaby to za prawdziwy znacznik img. Obrazka `x` nie ma, więc odpaliłby się onerror i wyskoczyłby alert z jedynką. 

## Ćw. 3

Bez e.preventDefault() formularz wysyła się i strona się od razu przeładowuje. Strona tylko mignie, w adresie pojawiają się wpisane dane, a dodana gra znika. 

Gry znikają po odświeżeniu, bo są tylko w zmiennej stan, czyli w pamięci przeglądarki. Nigdzie ich nie zapisujemy. Po odświeżeniu app.js startuje od nowa i znowu jest tylko te 8 gier wpisanych w kodzie.