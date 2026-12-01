## Wtęp M1 Pudełka i układy 04.11.2026

Zrozumiałem, jak działa model pudełkowy CSS (box model), w szczególności znaczenie marginesów, obramowania i paddingu oraz rolę `box-sizing: border-box`.
Nauczyłem się również wykorzystywać CSS Grid do tworzenia układu strony i rozmieszczania elementów w wierszach i kolumnach, a Flexbox do układania elementów w jednej osi.
Największą trudność sprawiło mi poprawne rozmieszczenie elementów za pomocą `grid-template-areas` i dostosowanie układu tak, aby działał prawidłowo zarówno na telefonie, jak i komputerze.

## M1 – Projekt główny M1 – 17.11.2026

Przygotowałem pierwszą wersję strony i nadałem jej nazwę PITBOX.
Jest to projekt przeznaczony dla społeczności zainteresowanej simracingiem.
Na stronie będzie można zapisywać się na nadchodzące wydarzenia, głównie wyścigi.

Strona składa się z trzech widoków: listy nadchodzących wydarzeń, szczegółów wybranego wydarzenia oraz formularza zapisów.

Podczas tworzenia wykorzystałem HTML do przygotowania struktury strony oraz CSS do jej wyglądu i rozmieszczenia elementów.
Zastosowałem CSS Grid i Flexbox, a także podejście mobile first, dzięki czemu układ dostosowuje się do różnych rozmiarów ekranu.

Na chwilę obecną strona jest wypełniona przykładowymi informacjami.
Wszystkie wydarzenia prowadzą do tego samego widoku szczegółów, a formularz zapisów jest na razie przygotowany dla jednego przykładowego wyścigu.
W przyszłości planuję wykorzystać JavaScript do dynamicznego wyświetlania szczegółów wybranego wydarzenia oraz dostosowywania formularza zapisów do jego wymagań,
dzięki czemu nie będzie konieczne tworzenie osobnych plików HTML dla każdego wyścigu.

W formularzu zapisów dodałem możliwość wyboru sprzętu oraz poziomu zaawansowania.
W przypadku niektórych wyścigów wybrane opcje, np. poziom początkujący, mogą być niedostępne, ponieważ wydarzenie jest przeznaczone dla bardziej doświadczonych kierowców.
Symulator jest natomiast przypisany do wydarzenia i nie można go zmienić w formularzu.

## M2 – Interaktywny widżet – 01.12.2026

Rozbudowałem stronę PITBOX o interaktywny kalkulator paliwa, który pozwala zaplanować strategię pit stopów podczas wyścigu.

Do przygotowania wizualizacji wykorzystałem bibliotekę p5.js w trybie instancji.
Dane dotyczące wydarzenia są pobierane z zewnętrznego pliku JSON.

Kalkulator umożliwia podanie średniego spalania samochodu oraz czasu okrążenia.
Na tej podstawie obliczana jest liczba okrążeń wyścigu i zasięg samochodu na jednym baku.
Pojemność baku jest pobierana z pliku JSON i może być różna dla każdego wydarzenia.

Wyniki są przedstawiane w postaci osi czasu podzielonej na stinty, pomiędzy którymi znajdują się pit stopy.

Dodałem możliwość przeciągania pit stopów za pomocą myszy oraz zmiany ich położenia przy użyciu strzałek.
Można również dodawać i usuwać pit stopy, a przycisk "R" pozwala przywrócić strategię do stanu początkowego.

Zmiana parametrów wejściowych powoduje automatyczne przeliczenie i aktualizację wizualizacji.

Zadbałem również o dostosowanie szerokości obszaru rysowania do kontenera oraz przygotowałem tekstowy opis strategii, który stanowi alternatywę dla wizualizacji.