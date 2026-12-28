# HeatPump Panel

HeatPump Panel zawiera dwie osobne karty Lovelace, tylko do odczytu: **Podgląd pompy** z animowanym schematem, górnymi odczytami, legendą i powiększeniem oraz **Parametry pompy** z pełną, otwartą tabelą odczytów i stanów pracy. Umieść Parametry pompy pod schematem w wybranym widoku Home Assistant. Zakładki na górnym pasku należą do HA; karty nie mają wewnętrznych zakładek.

Wersja **0.3.1** całkowicie usuwa dobieranie encji: wybiera się je wyłącznie ręcznie. Dodaje konfigurowalny `title` i wspólną wysokość kart w siatce sekcji HA. Wersja **0.3.0** wydzieliła Parametry pompy do osobnej karty. HACS/Marketplace pobiera wyłącznie wydania opublikowane na GitHubie.

Zrzut archiwalny z wersji 0.1.0, pokazujący schemat pompy. Widoczny na nim pasek wewnętrznych zakładek nie występuje w wersji 0.2.0:

![HeatPump Panel — podgląd pompy, wersja 0.1.0](docs/preview.png)

## Instalacja przez HACS

Repozytorium: [Garliq/heatpump-panel](https://github.com/Garliq/heatpump-panel). Wersjonowane aktualizacje korzystają z GitHub Release z załącznikiem `heatpump-panel.js`.

1. W HACS otwórz **⋮ → Repozytoria niestandardowe / Custom repositories**.
2. Dodaj adres repozytorium z typem **Dashboard**.
3. Pobierz opublikowane wydanie HeatPump Panel i odśwież przeglądarkę.
4. W **Ustawienia → Panele → Zasoby** sprawdź moduł `/hacsfiles/heatpump-panel/heatpump-panel.js`. Gdy HACS zarządza zasobami przez UI, zachowaj utworzony przez niego adres z parametrem `hacstag`.
5. W wybranym widoku HA dodaj kartę **HeatPump Panel** (Podgląd pompy). Pod nią dodaj osobną kartę **Parametry pompy**. Obie są dostarczane przez ten sam moduł; nie dodawaj drugiego zasobu JavaScript.

Przy zasobach zarządzanych w YAML dodaj moduł samodzielnie i aktualizuj parametr wersji w jego URL po instalacji nowego wydania. Przy przechodzeniu z instalacji ręcznej usuń stary wpis `/local/heatpump-panel.js`, aby ładować jedną kopię.

Szczegóły: [repozytoria niestandardowe HACS](https://www.hacs.xyz/docs/faq/custom_repositories/).

## Ręczne przypisania encji

Nowa karta ma puste pola. Wybierz istniejące encje w graficznym edytorze **Przypisane encje** albo wklej ich pełne ID w `entities`, następnie kliknij **Zapisz**. Karty korzystają wyłącznie z zapisanych ID. Nie wykrywają urządzenia, nie czytają rejestru encji, nie uzupełniają pustych pól i nie zmieniają przypisań po aktualizacji.

Usunięto także jednorazowe dobieranie przy tworzeniu karty, wybór urządzenia i przycisk uzupełniania domyślnych encji. Profil dopasowań nie jest już częścią kodu. Dawne `auto_entities` i `device_id` nie mają działania; edytor pomija je przy ponownym zapisie. Zapisany blok `entities` pozostaje zachowany.

Przy kilku pompach wpisz ID właściwej pompy w każdej karcie. Pola celowo puste pozostaną puste. Jeśli ID zmieni się w HA, popraw je ręcznie. Pełne ID instalacji pozostają w Twojej konfiguracji HA, poza publicznym kodem projektu. Temperatura ssania **Th** wymaga potwierdzonego wyboru ręcznego. Szczegóły: [przypisania i znaczenie odczytów](docs/PUMP-ENTITIES.md).

Język PL, EN lub DE wybierz w edytorze albo pozostaw język HA. Opcje pokazywania grzałki na schemacie i logo pozostają w edytorze Podglądu. Włączona legenda jest dostępna również po powiększeniu schematu. Parametry pompy zawsze pokazują wszystkie 14 pozycji; nie mają opcji zwijania ani układu bocznego. Układ dostosowuje liczbę kolumn do dostępnej szerokości.

Kliknięcie odczytu otwiera natywne okno encji Home Assistant na zakładce historii. Karta nie rysuje własnego wykresu. Dostępność historii zależy od danych przechowywanych przez HA. W samodzielnym podglądzie demonstracyjnym natywne okno HA jest niedostępne. Animacja korzysta z rzeczywistych odczytów, natomiast trasa czynnika wynika z trybu i flagi odszraniania; nie jest pomiarem położenia zaworu.

Minimalna konfiguracja, jeżeli używasz YAML:

```yaml
type: custom:heatpump-panel
title: Podgląd pompy
language: auto
# Wybierz encje ręcznie lub wklej zapisany blok entities.
entities: {}
grid_options:
  columns: 12
  rows: 9
```

## Osobna karta Parametry pompy

Typ karty to `custom:heatpump-parameters`. Pokazuje w jednej sekcji: zasilanie, powrót, przepływ i różnicę temperatur; tuż przy nich pompę obiegową i grzałkę; dalej pracę sprężarki, częstotliwość i ciśnienia; na końcu wentylator, odszranianie, ECO i tryb cichy. Ikony nieaktywnych stanów są szare, aktywnych kolorowe z zieloną kropką. Brak danych jest oznaczony osobno. Kliknięcie odczytu lub stanu otwiera jego natywną historię HA, bez sterowania w samej karcie.

Przy przejściu z 0.2.1 zachowaj konfigurację istniejącego Podglądu. Dodaj drugą kartę, skopiuj do niej zapisany blok `entities` oraz język albo przypisz te same ID w edytorze i zapisz. Możesz skopiować cały YAML starej karty do nowej i zmienić tylko `type` na `custom:heatpump-parameters`; nieużywane pola nie wpływają na wyświetlanie. Usunięcie bloków informacji z Podglądu nie usuwa żadnych zapisanych ID. Każda karta zachowuje własną konfigurację, także po aktualizacji HACS.

Opis: [Parametry pompy](docs/PUMP-PARAMETERS.md). [Przykład konfiguracji](examples/pump-parameters.yaml) zawiera pustą mapę do uzupełnienia własnymi ID. Lokalny podgląd pokazuje obie karty jedna pod drugą.

## Tytuły i jednakowa wysokość

W obu kartach ustaw `title` lub pole **Tytuł karty** w edytorze. Własny tekst jest wyświetlany dokładnie tak, jak go wpisano. `title: ""` ukrywa nagłówek. Starsze konfiguracje bez `title` zachowują dotychczasową nazwę do czasu jej zmiany.

Obie karty domyślnie zajmują **9 wierszy** w siatce sekcji HA, czyli 568 px przy standardowych wymiarach siatki. Wypełniają wysokość wybraną w układzie. Parametry rozciągają wiersze bez powiększania tekstu; zawartość przy zbyt małym rozmiarze jest przewijana zamiast ucinana.

Jeśli istniejące karty mają różne ustawienia wysokości albo `rows: auto`, ustaw w obu `grid_options.rows: 9` w YAML lub jednakową wysokość w zakładce układu edytora. Zachowaj swoje szerokości `columns`. Dla układu innego niż siatka sekcji wysokość musi zapewniać kontener; samo `getCardSize()` nie ustawia wysokości pikselowej.

## Automatyczne aktualizacje HACS

HACS wykrywa nowe wydania i udostępnia encję `update` panelu. Automatyzację użytkownik włącza osobno. Z [blueprintu](blueprints/automation/heatpump-panel/auto-update.yaml) utwórz automatyzację i wybierz encję aktualizacji HeatPump Panel oraz godzinę. Alternatywnie użyj [przykładu YAML](examples/auto-update.yaml); nie uruchamiaj obu wariantów naraz.

Aktualizację pobiera serwer HA. Otwarte panele wymagają odświeżenia przeglądarki. Przy zasobach zarządzanych w YAML trzeba także zmienić parametr wersji URL. Proces wydań opisuje [instrukcja publikowania](docs/RELEASING.md).

## Kod źródłowy i budowanie

Wymagany jest Node.js 22 lub nowszy; nie potrzeba `npm install`. Edytuj źródła w `src/`, a następnie zbuduj samodzielny moduł:

```powershell
node build.cjs
```

Kontrola zgodności paczki ze źródłami bez nadpisywania:

```powershell
node build.cjs --check
```

Repozytorium zawiera kod, budowanie, paczkę HACS, dokumentację i publiczne przykłady. Podgląd, testy, plik workspace, eksporty encji i dane pomocnicze pozostają poza repozytorium. GitHub Actions kontroluje paczkę i składnię; nie uruchamia testów lokalnych.

## English

HeatPump Panel provides separate overview and parameter cards in one JavaScript module. Entity IDs are assigned manually and saved in each card's `entities`. There is no discovery, registry lookup, automatic filling or remapping. Existing IDs remain fixed after updates. Clicking a reading opens the native HA history. Both cards accept `title` and default to 9 rows in the HA sections grid; set the same `grid_options.rows` on existing cards to align their heights.

## Deutsch

HeatPump Panel enthält separate Übersichts- und Parameterkarten in einem JavaScript-Modul. Entitäts-IDs werden ausschließlich manuell gewählt und in `entities` gespeichert. Es gibt keine Geräteerkennung, Registerabfrage oder automatische Zuordnung. Gespeicherte IDs bleiben nach Updates erhalten. Messwerte öffnen den nativen HA-Verlauf. Beide Karten unterstützen `title` und belegen standardmäßig 9 Zeilen im HA-Abschnittsraster; gleiche `grid_options.rows` gleichen ihre Höhe an.

## Licencja i wsparcie rozwoju

Projekt jest udostępniony na **GPL-3.0-only**. Pełny tekst znajduje się w [LICENSE](LICENSE) i w paczce JavaScript. Dobrowolne wpłaty mogą wspierać rozwój; kanał wpłat nie jest jeszcze skonfigurowany. Instrukcja przycisku wsparcia: [publikowanie](docs/RELEASING.md#wsparcie-finansowe).
