# ZDALNE2 – odpowiedzi

Imię i nazwisko: Oskar Koziełek

Serwer: Python. W folderze repozytorium odpalam `py -m http.server 8000` i wchodzę na http://localhost:8000/ZDALNE2/cw1/ (cw2 i cw3 tak samo).

## Ćw. 1

Po wpisaniu `stan` w konsoli wyskakuje `ReferenceError: stan is not defined`. To dlatego, że teraz to są moduły i każdy plik ma swój własny zasięg, więc zmienne nie są globalne. W 07 był zwykły skrypt, więc konsola je widziała.

widok.js sam importuje stan, bo nie widzi tego, co zaimportował main.js. Import działa tylko w tym pliku, w którym jest napisany.

## Ćw. 2

Network pokazuje status 404, ponieważ plik nie istnieje. Fetch sam nie zgłasza błędu przy odpowiedzi 404, tylko zwraca odpowiedź serwera. Bez warunku program próbuje odczytać stronę błędu jako JSON, co kończy się błędem parsowania. Warunek `if (!odpowiedz.ok)` pozwala wcześniej wykryć błąd HTTP i wyświetlić własny komunikat.

## Ćw. 3

Bez pierwszego `render()` przy wejściu na stronę przez tę sekundę nie ma „Wczytywanie...”, tylko sam szkielet z HTML i pusta lista, a przycisk Odwróć wygląda na aktywny. Przy zmianie źródła zostaje stary widok i dalej da się klikać w select, więc wygląda to tak, jakby nic się nie działo.

Komunikat przy zepsute.json pochodzi z przeglądarki. `json()` nie może sparsować pliku przez przecinek na końcu i rzuca SyntaxError.