# Changelog

## 0.5.0

- Unified distribution as one HACS Integration containing backend, frontend and graphics. No manual companion installation.
- Automatic versioned frontend registration with correct multi-entry unload handling. Existing controller domain, entry IDs, unique IDs and storage preserved.
- Added explicit one-time Dashboard-to-Integration migration and legacy-code inventory, preserving accounting and history. No automatic deletion or ledger reset.
- Integration-category HACS validation, complete package build and current EN/PL/DE installation guides. [Release and required migration](docs/releases/v0.5.0.md).

## 0.4.0

- Added multilingual production Controls, Heating Settings and Hot Water Settings cards with explicit manual HA bindings.
- Added a separately installed persistent HA controller for multipoint custom curves, conditional corrections, weekly DHW scheduling and independent one-hour boost.
- Embedded approved production graphics; removed dependence on local preview files. Existing read-only card types and assignments remain compatible.
- English landing page, Polish/German guides and complete installation/release notes. No simulation, private IDs or tests included.
- See [0.4.0 release and required companion setup](docs/releases/v0.4.0.md).

## 0.3.3

- Zwiększono maksymalną szerokość schematu w głównej karcie z 680 do 710 px, zachowując proporcje SVG i naturalną wysokość karty.
- Układ i wielkości karty Parametry pompy oraz osobnego okna powiększenia pozostają bez zmian.
- Ręczne encje, własne tytuły i natywna historia HA zachowane. Przy aktualizacji z 0.3.2 wystarczy pobrać nową wersję i odświeżyć przeglądarkę. [Opis wydania 0.3.3](docs/releases/v0.3.3.md).

## 0.3.2

- Wiersz Pobór mocy · Moc cieplna · COP przeniesiono z Podglądu na początek osobnej karty Parametry pompy. Parametry pokazują teraz 17 pozycji.
- Przywrócono naturalną wysokość kart i domyślne `rows: auto`. Rozwinięcie legendy powiększa Podgląd bez wewnętrznego paska przewijania. Okno powiększonego schematu zachowuje własne przewijanie.
- Usunięto wymuszone rozciąganie wierszy Parametrów. Wysokość każdej karty wynika z jej zawartości.
- Ręczne ID, konfigurowalne tytuły i natywna historia HA zachowane. Istniejące karty z `rows: 9` wymagają zmiany na `rows: auto` w HA; moduł nie zmienia zapisanej konfiguracji dashboardu.
- Po aktualizacji sprawdź ręczne wpisy `power`, `thermal_power` i `cop` w Parametrach; w razie braku skopiuj je z konfiguracji Podglądu. [Instrukcja aktualizacji 0.3.2](docs/releases/v0.3.2.md).

## 0.3.1

- Całkowicie usunięto wykrywanie i automatyczne przypisywanie encji, również przy dodawaniu karty. Usunięto profil dopasowań, odczyt rejestru, wybór urządzenia i przycisk uzupełniania. Nowe karty mają puste pola do ręcznego przypisania.
- Obie karty mają konfigurowalny `title` oraz pole „Tytuł karty” w edytorze. Jawnie pusty tytuł ukrywa nagłówek.
- Wspólny rozmiar domyślny w siatce sekcji HA: 9 wierszy. Karty wypełniają wysokość wybraną w układzie, a Parametry rozciągają wiersze bez powiększania tekstu.
- Zapisane ID i historia HA zachowane. Dawne `auto_entities` i `device_id` są ignorowane i pomijane przy ponownym zapisie przez edytor.

## 0.3.0

- Osobna karta „Parametry pompy” (`custom:heatpump-parameters`), układ przeznaczony pod schemat, bez zwijania i kafelków.
- Jedna otwarta sekcja: obieg wody wraz z pompą obiegową i grzałką, sprężarka i ciśnienia, następnie wentylator i tryby pracy.
- Nieaktywne i niedostępne odczyty mają szare ikony; aktywne stany kolorowe ikony i zielone kropki. Brak danych jest odróżniony od nieaktywności.
- Bloki „Podstawowe informacje” i „Dodatkowe informacje” usunięto z Podglądu pompy. Odczyty schematu, górne wartości, legenda i powiększenie pozostają.
- Obie karty korzystają ze stałych ID zapisanych w Lovelace i natywnej historii encji HA. Dodanie drugiej karty wymaga zapisania jej własnych przypisań; nie modyfikuje konfiguracji istniejącej karty.
- Obie karty są w jednym module HACS. Lokalny podgląd pokazuje je jedna pod drugą.

## 0.2.1

- Kliknięcie odczytu otwiera natywną historię encji Home Assistant. Usunięto własne okno historii karty.
- Domyślne identyfikatory są wpisywane przy tworzeniu karty i zapisywane w konfiguracji Lovelace. Podczas wyświetlania nie działa automatyczne dobieranie encji.
- Edytor pozwala jednorazowo uzupełnić puste pola domyślnymi encjami i zapisać je przyciskiem HA „Zapisz”. Zachowuje istniejące przypisania i ręczne poprawki.
- Dotychczasowa karta z wersji 0.2.0 wymaga jednorazowego zapisania domyślnych przypisań w edytorze. Aktualizacje HACS nie zastępują zapisanych identyfikatorów.
- Wygląd Podglądu pompy, schemat, legenda i powiększenie bez zmian.

## 0.2.0

- Samodzielny Podgląd pompy bez wewnętrznych zakładek; nawigację zapewniają widoki Home Assistant.
- Automatyczne rozpoznawanie encji profilu York ESPHome według metadanych i nazw źródłowych, z kontrolą domeny i jednostek.
- Wybór urządzenia przy kilku pompach; niejednoznaczne odczyty pozostają do ręcznego przypisania.
- Ręczne przypisania mają pierwszeństwo, także celowo puste; edytor pozwala wrócić do automatyki.
- Zachowany wygląd schematu, legendy, powiększenia i zwijanych informacji. Temperatura ssania Th wymaga potwierdzonego przypisania ręcznego.

## 0.1.0

- Osobny projekt HeatPump Panel z konfigurowalnymi encjami i sześcioma widokami.
- Języki polski, angielski i niemiecki oraz wizualny edytor karty.
- Samodzielny moduł `heatpump-panel.js` do instalacji przez HACS.
- Wersjonowane wydania GitHub oraz kontrola paczki i składni w CI, bez uruchamiania testów.
- Podgląd, dane demonstracyjne i ręczne testy w osobnym katalogu lokalnym, poza repozytorium i paczką HACS.
- Blueprint oraz przykład automatycznych aktualizacji przez HACS.
- Licencja GPL-3.0-only; pełny tekst również w paczce JavaScript.
