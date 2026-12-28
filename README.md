# HeatPump Panel

HeatPump Panel zawiera dwie osobne karty Lovelace, tylko do odczytu: **Podgląd pompy** z animowanym schematem, trybem pracy, temperaturą zewnętrzną, legendą i powiększeniem oraz **Parametry pompy** z pełną, otwartą tabelą odczytów i stanów pracy. Zakładki na górnym pasku należą do HA; karty nie mają wewnętrznych zakładek.

Wersja **0.3.3** zwiększa maksymalną szerokość schematu w głównej karcie z **680 do 710 px**, zachowując proporcje grafiki. Karta Parametry pompy i osobne okno powiększenia pozostają bez zmian. Legenda nadal powiększa główną kartę bez wewnętrznego paska przewijania. Ręczne ID i konfigurowalne tytuły są zachowane. HACS/Marketplace pobiera wyłącznie wydania opublikowane na GitHubie.

**Aktualizacja z 0.3.2:** zainstaluj 0.3.3 i odśwież przeglądarkę przez Ctrl+F5. Zachowaj dotychczasowe encje, tytuły i `rows: auto`. [Opis wydania 0.3.3](docs/releases/v0.3.3.md).

**Przejście z 0.3.1 lub starszej wersji:** ustaw `grid_options.rows: auto` zamiast stałej wysokości i sprawdź wpisy `power`, `thermal_power` oraz `cop` w Parametrach pompy. Zachowaj wszystkie zapisane ID. [Kroki zmiany układu wprowadzone w 0.3.2](docs/releases/v0.3.2.md).

Archiwalny zrzut schematu z wersji 0.1.0. Nie przedstawia obecnego podziału na dwie karty ani aktualnej kolejności odczytów opisanej poniżej:

![HeatPump Panel — podgląd pompy, wersja 0.1.0](docs/preview.png)

## Instalacja przez Marketplace lub HACS

Repozytorium: [Garliq/heatpump-panel](https://github.com/Garliq/heatpump-panel). Wersjonowane aktualizacje korzystają z GitHub Release z załącznikiem `heatpump-panel.js`.

1. W HA otwórz **Ustawienia → Marketplace → Dodaj z linku / Add from link** i podaj `https://github.com/Garliq/heatpump-panel`.
2. Jeżeli pojawi się wybór typu, wybierz **Dashboard / Panel**. W starszym HACS dodaj repozytorium przez **⋮ → Repozytoria niestandardowe** z typem **Dashboard**.
3. Zainstaluj opublikowane wydanie HeatPump Panel i odśwież przeglądarkę przez **Ctrl+F5**.
4. Obie karty korzystają z jednego zasobu `heatpump-panel.js`. Zachowaj adres i parametr wersji utworzony przez Marketplace/HACS. Starszy adres `/hacsfiles/heatpump-panel/heatpump-panel.js` pozostaje obsługiwany. Nie twórz drugiego wpisu tego samego modułu.
5. W wybranym widoku HA dodaj kartę **HeatPump Panel** (Podgląd pompy) i osobną kartę **Parametry pompy**. Ustaw je w swoim układzie dashboardu. Obie są dostarczane przez ten sam moduł; nie dodawaj drugiego zasobu JavaScript.

Przy zasobach zarządzanych w YAML dodaj moduł samodzielnie i aktualizuj parametr wersji w jego URL po instalacji nowego wydania. Przy przechodzeniu z instalacji ręcznej usuń stary wpis `/local/heatpump-panel.js`, aby ładować jedną kopię.

Szczegóły: [Marketplace i repozytoria niestandardowe](https://www.home-assistant.io/integrations/marketplace/#custom-repositories), [starszy HACS](https://www.hacs.xyz/docs/faq/custom_repositories/).

## Ręczne przypisania encji

Nowa karta ma puste pola. Wybierz istniejące encje w graficznym edytorze **Przypisane encje** albo wklej ich pełne ID w `entities`, następnie kliknij **Zapisz**. Karty korzystają wyłącznie z zapisanych ID. Nie wykrywają urządzenia, nie czytają rejestru encji, nie uzupełniają pustych pól i nie zmieniają przypisań po aktualizacji.

Usunięto także jednorazowe dobieranie przy tworzeniu karty, wybór urządzenia i przycisk uzupełniania domyślnych encji. Profil dopasowań nie jest już częścią kodu. Dawne `auto_entities` i `device_id` nie mają działania; edytor pomija je przy ponownym zapisie. Zapisany blok `entities` pozostaje zachowany.

Przy kilku pompach wpisz ID właściwej pompy w każdej karcie. Pola celowo puste pozostaną puste. Jeśli ID zmieni się w HA, popraw je ręcznie. Pełne ID instalacji pozostają w Twojej konfiguracji HA, poza publicznym kodem projektu. Temperatura ssania **Th** wymaga potwierdzonego wyboru ręcznego. Szczegóły: [przypisania i znaczenie odczytów](docs/PUMP-ENTITIES.md).

Język PL, EN lub DE wybierz w edytorze albo pozostaw język HA. Opcje pokazywania grzałki na schemacie i logo pozostają w edytorze Podglądu. Włączona legenda jest dostępna również po powiększeniu schematu. Parametry pompy zawsze pokazują wszystkie 17 pozycji; nie mają opcji zwijania. Układ dostosowuje liczbę kolumn do dostępnej szerokości.

Kliknięcie odczytu otwiera natywne okno encji Home Assistant na zakładce historii. Karta nie rysuje własnego wykresu. Dostępność historii zależy od danych przechowywanych przez HA. W samodzielnym podglądzie demonstracyjnym natywne okno HA jest niedostępne. Animacja korzysta z rzeczywistych odczytów, natomiast trasa czynnika wynika z trybu i flagi odszraniania; nie jest pomiarem położenia zaworu.

Szkielet nowej karty, jeżeli używasz YAML. Uzupełnij własne ID; przy aktualizacji zachowaj istniejący blok `entities`:

```yaml
type: custom:heatpump-panel
title: Podgląd pompy
language: auto
# Wybierz encje ręcznie lub wklej zapisany blok entities.
entities: {}
grid_options:
  columns: 12
  rows: auto
```

## Osobna karta Parametry pompy

Typ karty to `custom:heatpump-parameters`. Na początku pokazuje wiersz **Pobór mocy · Moc cieplna · COP**, następnie zasilanie, powrót, przepływ i różnicę temperatur; tuż przy nich pompę obiegową i grzałkę; dalej pracę sprężarki, częstotliwość i ciśnienia; na końcu wentylator, odszranianie, ECO i tryb cichy. Ikony nieaktywnych stanów są szare, aktywnych kolorowe z zieloną kropką. Brak danych jest oznaczony osobno. Kliknięcie odczytu lub stanu otwiera jego natywną historię HA, bez sterowania w samej karcie.

Po przejściu z 0.3.1 upewnij się, że w `entities` Parametrów są zapisane `power`, `thermal_power` i `cop` z dotychczasowej konfiguracji Podglądu. Jeśli nie, skopiuj te trzy ID ręcznie. Wpisy w Podglądzie nie są usuwane, ale nie są już wyświetlane ani pokazywane w jego edytorze. Karty nie kopiują między sobą encji.

Przy przejściu z 0.2.1 zachowaj konfigurację istniejącego Podglądu. Dodaj drugą kartę, skopiuj do niej zapisany blok `entities` oraz język albo przypisz te same ID w edytorze i zapisz. Możesz skopiować cały YAML starej karty do nowej i zmienić tylko `type` na `custom:heatpump-parameters`; nieużywane pola nie wpływają na wyświetlanie. Usunięcie bloków informacji z Podglądu nie usuwa żadnych zapisanych ID. Każda karta zachowuje własną konfigurację, także po aktualizacji HACS.

Opis: [Parametry pompy](docs/PUMP-PARAMETERS.md). [Przykład konfiguracji](examples/pump-parameters.yaml) zawiera pustą mapę do uzupełnienia własnymi ID. Lokalny podgląd pokazuje obie karty jedna pod drugą.

## Tytuły i naturalna wysokość

W obu kartach ustaw `title` lub pole **Tytuł karty** w edytorze. Własny tekst jest wyświetlany dokładnie tak, jak go wpisano. `title: ""` ukrywa nagłówek. Starsze konfiguracje bez `title` zachowują dotychczasową nazwę do czasu jej zmiany.

Obie karty mają domyślnie **`rows: auto`**. Wysokość wynika z zawartości. Rozwinięcie legendy zwiększa wysokość Podglądu; nie ma wewnętrznego przewijania głównej karty ani rozciągania wierszy Parametrów. Okno powiększonego schematu zachowuje przewijanie potrzebne do oglądania jego szczegółów.

Jeśli w HA zapisałeś wcześniej **`rows: 9`**, zmień je na **`rows: auto`** w istniejącym `grid_options`, zachowując szerokości `columns` i ID encji. Jawna stała wysokość w dashboardzie ma pierwszeństwo przed domyślną wysokością karty i może blokować prawidłowe rozsuwanie układu po otwarciu legendy.

## Aktualizacje Marketplace/HACS

Gdy dostępna jest nowa wersja, możesz zainstalować ją przez **Ustawienia → Aktualizacje** albo stronę HeatPump Panel w Marketplace. Jeżeli nowe wydanie nie jest jeszcze widoczne, użyj menu przy repozytorium **Aktualizuj informacje**, a następnie pobierz wersję. Można też wybrać **Zainstaluj inną wersję** i wskazać konkretny tag. [Instrukcja Marketplace](https://www.home-assistant.io/integrations/marketplace/#keeping-installations-up-to-date).

Marketplace/HACS udostępnia encję `update` panelu. Automatyczne instalowanie aktualizacji użytkownik włącza osobno. Z [blueprintu](blueprints/automation/heatpump-panel/auto-update.yaml) utwórz automatyzację i wybierz encję aktualizacji HeatPump Panel oraz godzinę. Alternatywnie użyj [przykładu YAML](examples/auto-update.yaml); nie uruchamiaj obu wariantów naraz. Ta automatyzacja dotyczy aktualizacji kodu, nie przypisywania encji.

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

HeatPump Panel provides separate overview and parameter cards in one JavaScript module. Entity IDs are assigned manually and saved in each card's `entities`; there is no discovery or automatic filling. Version 0.3.2 moves electrical power, heat output and COP to the parameters card. Both cards use natural height (`rows: auto`); the overview expands when its legend opens, without an internal scrollbar. Existing cards with a fixed row count must be changed to `rows: auto`. Configurable titles and native HA history remain.

Version 0.3.3 increases the overview diagram's maximum width from 680 to 710 px while keeping its aspect ratio. The parameter card and enlarged dialog are unchanged. Updating from 0.3.2 requires only installing the new module and refreshing the browser; saved entity IDs remain intact.

## Deutsch

HeatPump Panel enthält separate Übersichts- und Parameterkarten in einem JavaScript-Modul. Entitäts-IDs werden ausschließlich manuell gewählt und in `entities` gespeichert. Version 0.3.2 verschiebt elektrische Leistung, Wärmeleistung und COP in die Parameterkarte. Beide Karten haben eine natürliche Höhe (`rows: auto`); die Übersicht wächst beim Öffnen der Legende ohne interne Bildlaufleiste. Bestehende feste Zeilenzahlen müssen auf `rows: auto` geändert werden. Konfigurierbare Titel und der native HA-Verlauf bleiben erhalten.

Version 0.3.3 erhöht die maximale Breite des Schemas in der Übersicht von 680 auf 710 px bei unverändertem Seitenverhältnis. Parameterkarte und Vergrößerungsdialog bleiben unverändert. Beim Update von 0.3.2 genügt die Installation des Moduls mit anschließendem Neuladen des Browsers; gespeicherte Entitäts-IDs bleiben erhalten.

## Licencja i wsparcie rozwoju

Projekt jest udostępniony na **GPL-3.0-only**. Pełny tekst znajduje się w [LICENSE](LICENSE) i w paczce JavaScript. Dobrowolne wpłaty mogą wspierać rozwój; kanał wpłat nie jest jeszcze skonfigurowany. Instrukcja przycisku wsparcia: [publikowanie](docs/RELEASING.md#wsparcie-finansowe).
