# Parametry pompy

`custom:heatpump-parameters` to osobna karta dostarczana w tym samym module `heatpump-panel.js` co Podgląd pompy. W edytorze wyboru kart HA występuje jako **Parametry pompy**. Jest przeznaczona do ustawienia pod schematem. Nie ma wyboru układu bocznego, kafelków ani zwijanych sekcji.

## Układ

Wszystkie 14 pozycji jest stale widocznych w jednej sekcji. Tematy są rozdzielone wyłącznie delikatnymi liniami, bez dodatkowych nagłówków.

| Wiersz przy pełnej szerokości | Odczyty |
| --- | --- |
| Obieg wody | Zasilanie · Powrót · Przepływ wody · Różnica temperatur |
| Stany obiegu wody | Pompa obiegowa · Grzałka elektryczna |
| Sprężarka | Praca sprężarki · Częstotliwość · Wysokie ciśnienie · Niskie ciśnienie |
| Pozostałe stany i odczyty | Wentylator · Odszranianie · ECO · Tryb cichy |

Tekst etykiet ma 11 px, wartości 12 px. Na węższych ekranach tabela przechodzi w dwie kolumny, a na bardzo wąskich w jedną, zachowując kolejność. To dostosowanie do szerokości tej samej karty pod schematem.

Aktywne stany mają kolorowe ikony i zielone kropki. Nieaktywne — szare ikony i kropki. Nieznany stan lub brak encji pokazuje szarą ikonę, kreskę zamiast kropki i tekst „Brak danych”; nie jest traktowany jako wyłączenie. Zerowa częstotliwość sprężarki i zerowe obroty wentylatora też mają szare ikony.

## Stałe encje i przejście z 0.2.1

1. Zachowaj istniejącą kartę Podglądu i jej `entities`.
2. Dodaj pod nią nową kartę **Parametry pompy**.
3. Przepisz te same ID w edytorze albo skopiuj konfigurację Podglądu do nowej karty, zmieniając wyłącznie `type` na `custom:heatpump-parameters`.
4. Zapisz nową kartę. Obie korzystają z zapisanych ID; wyświetlanie ani aktualizacja HACS nie dobierają encji ponownie.

Edytor Parametrów pokazuje wyłącznie 14 używanych pól. Pola dodatkowe zachowane po skopiowaniu konfiguracji Podglądu nie są usuwane przy edycji. Logo i pokazywanie grzałki na schemacie należą wyłącznie do Podglądu; pozycja grzałki w Parametrach jest stale widoczna.

Od 0.3.1 wszystkie encje wybiera się ręcznie. Nie ma przycisku uzupełniania, wyboru urządzenia ani dobierania przy dodawaniu karty. Zapisane ID pozostają stałe. Dawne opcje `auto_entities` i `device_id` są ignorowane i pomijane przy ponownym zapisie przez edytor.

Używane klucze: `supply`, `return`, `flow`, `delta`, `pump_on`, `heater`, `compressor_on`, `frequency`, `high_pressure`, `low_pressure`, `fan`, `defrost`, `eco`, `quiet`. Znaczenie i jednostki źródeł: [mapa encji](PUMP-ENTITIES.md).

## Historia

Kliknięcie parametru lub stanu otwiera natywną historię przypisanej encji HA przez `hass-more-info`. Karta nie wywołuje usług sterujących, także dla switch ECO i trybu cichego.

Jeśli `delta` jest celowo puste, różnica temperatur jest wyliczana z zasilania i powrotu. Taka wartość ma opis „Wartość wyliczona z zasilania i powrotu” i nie otwiera historii, bo nie ma własnej encji. Wpisane, ale niedostępne `delta` pozostaje brakiem danych, bez zastępowania innym źródłem.

Lokalny podgląd demonstracyjny pokazuje dwie karty jedna pod drugą. Natywne okno historii jest dostępne dopiero w HA.


## Tytuł i wysokość

Ustaw `title` lub pole **Tytuł karty** w edytorze. Pusty tekst ukrywa nagłówek; brak parametru zachowuje starszą nazwę. Własny tytuł nie jest tłumaczony ani pobierany z urządzenia.

Parametry i Podgląd mają wspólną domyślną wysokość 9 wierszy siatki sekcji HA. Aby wyrównać istniejące karty ustaw w obu `grid_options.rows: 9`; zachowaj swoje szerokości. Wiersze Parametrów rozciągają się na dostępną wysokość bez zmiany rozmiaru tekstu. Układ inny niż siatka sekcji musi sam zapewniać wspólną wysokość. Przy zbyt małej wysokości zawartość jest przewijana, zamiast ucinana.
