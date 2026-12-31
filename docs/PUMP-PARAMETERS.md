# Parametry pompy

`custom:heatpump-parameters` to osobna karta dostarczana w tym samym module `heatpump-panel.js` co Podgląd pompy. W edytorze wyboru kart HA występuje z prefiksem **HeatPump** i nazwą przetłumaczoną według języka HA. Od0.5.0 karty ładuje jedna integracja HACS HeatPump Panel; nie dodawaj osobnego zasobu JavaScript. [Przejście ze starszego Dashboard](MIGRATION.md). Miejsce ustawiasz w układzie dashboardu; tabela dostosowuje liczbę kolumn do szerokości. Nie ma kafelków ani zwijanych sekcji.

## Układ

Wszystkie 17 pozycji jest stale widocznych w jednej sekcji. Tematy są rozdzielone wyłącznie delikatnymi liniami, bez dodatkowych nagłówków.

| Wiersz przy pełnej szerokości | Odczyty |
| --- | --- |
| Moc i sprawność | Pobór mocy · Moc cieplna · COP |
| Obieg wody | Zasilanie · Powrót · Przepływ wody · Różnica temperatur |
| Stany obiegu wody | Pompa obiegowa · Grzałka elektryczna |
| Sprężarka | Praca sprężarki · Częstotliwość · Wysokie ciśnienie · Niskie ciśnienie |
| Pozostałe stany i odczyty | Wentylator · Odszranianie · ECO · Tryb cichy |

Tekst etykiet ma 11 px, wartości 12 px. Wiersz mocy i COP ma trzy kolumny. Pozostałe odczyty na węższych ekranach przechodzą w dwie kolumny, a całość na bardzo wąskich w jedną, zachowując kolejność.

Aktywne stany mają kolorowe ikony i zielone kropki. Nieaktywne — szare ikony i kropki. Nieznany stan lub brak encji pokazuje szarą ikonę, kreskę zamiast kropki i tekst „Brak danych”; nie jest traktowany jako wyłączenie. Zerowa częstotliwość sprężarki i zerowe obroty wentylatora też mają szare ikony.

## Stałe encje i przejście z 0.2.1

1. Zachowaj istniejącą kartę Podglądu i jej `entities`.
2. Dodaj pod nią nową kartę **Parametry pompy**.
3. Przepisz te same ID w edytorze albo skopiuj konfigurację Podglądu do nowej karty, zmieniając wyłącznie `type` na `custom:heatpump-parameters`.
4. Zapisz nową kartę. Obie korzystają z zapisanych ID; wyświetlanie ani aktualizacja HACS nie dobierają encji ponownie.

Edytor Parametrów pokazuje 17 używanych pól. Przy przejściu z 0.3.1 ręcznie skopiuj do Parametrów ID `power`, `thermal_power` i `cop`, jeśli nie zostały wcześniej skopiowane razem z całą mapą Podglądu. Karta nie dobiera ani nie kopiuje ich sama. Dodatkowe ID pozostają zachowane; trzy przeniesione pola w Podglądzie są ukryte w edytorze, ale nie są usuwane z konfiguracji. Logo i pokazywanie grzałki na schemacie należą wyłącznie do Podglądu.

Od 0.3.1 wszystkie encje wybiera się ręcznie. Nie ma przycisku uzupełniania, wyboru urządzenia ani dobierania przy dodawaniu karty. Zapisane ID pozostają stałe. Dawne opcje `auto_entities` i `device_id` są ignorowane i pomijane przy ponownym zapisie przez edytor.

Używane klucze: `power`, `thermal_power`, `cop`, `supply`, `return`, `flow`, `delta`, `pump_on`, `heater`, `compressor_on`, `frequency`, `high_pressure`, `low_pressure`, `fan`, `defrost`, `eco`, `quiet`. Pobór mocy jest przeliczany z W na kW, jeśli taką jednostkę ma sensor; moc cieplna powinna być w kW. COP pochodzi bezpośrednio ze wskazanego sensora. Znaczenie i jednostki źródeł: [mapa encji](PUMP-ENTITIES.md).

## Historia

Kliknięcie parametru lub stanu otwiera natywną historię przypisanej encji HA przez `hass-more-info`. Karta nie wywołuje usług sterujących, także dla switch ECO i trybu cichego.

Jeśli `delta` jest celowo puste, różnica temperatur jest wyliczana z zasilania i powrotu. Taka wartość ma opis „Wartość wyliczona z zasilania i powrotu” i nie otwiera historii, bo nie ma własnej encji. Wpisane, ale niedostępne `delta` pozostaje brakiem danych, bez zastępowania innym źródłem.

Lokalny podgląd demonstracyjny pokazuje dwie karty jedna pod drugą. Natywne okno historii jest dostępne dopiero w HA.


## Tytuł i wysokość

Ustaw `title` lub pole **Tytuł karty** w edytorze. Pusty tekst ukrywa nagłówek; brak parametru zachowuje starszą nazwę. Własny tytuł nie jest tłumaczony ani pobierany z urządzenia.

Parametry i Podgląd mają naturalną wysokość (`rows: auto`). Wiersze Parametrów nie są sztucznie rozciągane; rozwinięcie legendy zwiększa główną kartę bez wewnętrznego przewijania. W istniejących konfiguracjach z 0.3.1 zmień `grid_options.rows: 9` na `rows: auto`, zachowując szerokości i encje. [Instrukcja aktualizacji 0.3.2](releases/v0.3.2.md).
