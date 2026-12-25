# HeatPump Panel

HeatPump Panel zawiera dwie osobne karty Lovelace, tylko do odczytu: **Podgląd pompy** z animowanym schematem, górnymi odczytami, legendą i powiększeniem oraz **Parametry pompy** z pełną, otwartą tabelą odczytów i stanów pracy. Umieść Parametry pompy pod schematem w wybranym widoku Home Assistant. Zakładki na górnym pasku należą do HA; karty nie mają wewnętrznych zakładek.

Wersja **0.3.0** wydziela Parametry pompy do osobnej karty i usuwa dwa zwijane bloki informacji z Podglądu. Zachowuje stałe encje i natywną historię HA wprowadzone w **0.2.1**. HACS pobiera wyłącznie wydania opublikowane na GitHubie. Wersja 0.1.0 miała dodatkowe widoki; kolejne elementy będą rozwijane osobno.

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

## Domyślne encje zapisane na stałe

Podczas dodawania nowej karty profil York ESPHome proponuje jednoznaczne domyślne encje. Ich pełne ID są wpisywane do `entities` i zapisywane razem z kartą Lovelace. Podczas zwykłego wyświetlania karta korzysta wyłącznie z zapisanych ID. Aktualizacja HACS wymienia kod JavaScript i nie dobiera encji ponownie.

1. Otwórz edytor graficzny karty i rozwiń **Przypisane encje**.
2. Jeżeli pola są puste, kliknij **Wpisz domyślne encje do pustych pól**. Przy kilku pompach najpierw wybierz urządzenie do uzupełnienia domyślnych encji.
3. Sprawdź propozycje, uzupełnij brakujące odczyty i popraw wybrane encje ręcznie.
4. Kliknij natywny przycisk HA **Zapisz**. Od tej chwili zapisane przypisania pozostają stałe.

Przycisk uzupełnia tylko puste pola i zachowuje istniejące przypisania. Ręczne wyczyszczenie pola pozostaje zapisane; samo wyświetlanie karty nie wypełnia go ponownie. Zmiana urządzenia w edytorze wpływa jedynie na kolejne użycie przycisku uzupełnienia. Jeśli zmienisz ID encji w HA, popraw je w konfiguracji karty.

**Przejście z 0.2.0:** poprzednie automatyczne przypisania nie musiały być zapisane. Po aktualizacji do 0.2.1 wykonaj powyższe kroki jeden raz. Dotychczas zapisane ręczne ID zostaną zachowane. Puste pola wymagają uzupełnienia; karta nie migruje ich w tle.

Pełne ID instalacji pozostają w Twojej konfiguracji HA, poza publicznym kodem projektu. Temperatura ssania **Th** wymaga potwierdzonego wyboru ręcznego. Szczegóły: [przypisywanie encji pompy](docs/PUMP-ENTITIES.md).

Język PL, EN lub DE wybierz w edytorze albo pozostaw język HA. Opcje pokazywania grzałki na schemacie i logo pozostają w edytorze Podglądu. Włączona legenda jest dostępna również po powiększeniu schematu. Parametry pompy zawsze pokazują wszystkie 14 pozycji; nie mają opcji zwijania ani układu bocznego. Układ dostosowuje liczbę kolumn do dostępnej szerokości.

Kliknięcie odczytu otwiera natywne okno encji Home Assistant na zakładce historii. Karta nie rysuje własnego wykresu. Dostępność historii zależy od danych przechowywanych przez HA. W samodzielnym podglądzie demonstracyjnym natywne okno HA jest niedostępne. Animacja korzysta z rzeczywistych odczytów, natomiast trasa czynnika wynika z trybu i flagi odszraniania; nie jest pomiarem położenia zaworu.

Minimalna konfiguracja, jeżeli używasz YAML:

```yaml
type: custom:heatpump-panel
language: auto
# Domyślne ID uzupełnij w edytorze graficznym i zapisz kartę.
auto_entities: false
entities: {}
```

## Osobna karta Parametry pompy

Typ karty to `custom:heatpump-parameters`. Pokazuje w jednej sekcji: zasilanie, powrót, przepływ i różnicę temperatur; tuż przy nich pompę obiegową i grzałkę; dalej pracę sprężarki, częstotliwość i ciśnienia; na końcu wentylator, odszranianie, ECO i tryb cichy. Ikony nieaktywnych stanów są szare, aktywnych kolorowe z zieloną kropką. Brak danych jest oznaczony osobno. Kliknięcie odczytu lub stanu otwiera jego natywną historię HA, bez sterowania w samej karcie.

Przy przejściu z 0.2.1 zachowaj konfigurację istniejącego Podglądu. Dodaj drugą kartę, skopiuj do niej zapisany blok `entities` oraz język albo przypisz te same ID w edytorze i zapisz. Możesz skopiować cały YAML starej karty do nowej i zmienić tylko `type` na `custom:heatpump-parameters`; nieużywane pola nie wpływają na wyświetlanie. Usunięcie bloków informacji z Podglądu nie usuwa żadnych zapisanych ID. Każda karta zachowuje własną konfigurację, także po aktualizacji HACS.

Opis: [Parametry pompy](docs/PUMP-PARAMETERS.md). [Przykład konfiguracji](examples/pump-parameters.yaml) zawiera pustą mapę do uzupełnienia własnymi ID. Lokalny podgląd pokazuje obie karty jedna pod drugą.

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

HeatPump Panel is a read-only heat pump overview card without internal tabs. Version 0.2.1 saves default entity IDs in the Lovelace configuration; viewing the card and updating through HACS do not remap them. In the editor, fill empty fields with defaults, review the assignments and click Save. Existing cards from 0.2.0 need this one-time step if their IDs were not saved. Suction temperature Th needs a verified manual assignment. Clicking a reading opens the native HA entity history. Install a published GitHub release through HACS as a custom Dashboard repository.

Version 0.3.0 moves the basic and additional information out of the overview into a separate **Heat pump parameters** card (`custom:heatpump-parameters`) placed below the diagram. It has one open table, thematic ordering and grey inactive icons. Both cards use the same JavaScript resource and keep their own saved entity IDs. Copy the overview's entity map into the new card and save it; the existing overview configuration stays intact.

## Deutsch

HeatPump Panel zeigt eine Wärmepumpenübersicht ohne eigene Registerkarten. Version 0.2.1 speichert die Standard-IDs in der Lovelace-Konfiguration. Die Anzeige und HACS-Updates ändern diese Zuordnungen nicht. Ergänzen Sie im Editor die leeren Felder, prüfen Sie die Zuordnung und klicken Sie auf Speichern. Bei Karten aus 0.2.0 ist dieser Schritt einmalig nötig, wenn die IDs bisher nicht gespeichert wurden. Die Sauggastemperatur Th muss bestätigt und manuell zugeordnet werden. Ein Klick auf einen Messwert öffnet den nativen HA-Verlauf.

Version 0.3.0 verschiebt die Grundinformationen und zusätzlichen Informationen in die separate Karte **Wärmepumpenparameter** (`custom:heatpump-parameters`) unter dem Schema. Sie zeigt eine offene, thematisch geordnete Tabelle mit grauen Symbolen für inaktive Zustände. Beide Karten nutzen dieselbe JavaScript-Ressource und behalten ihre eigenen gespeicherten Entitäts-IDs. Kopieren Sie die Zuordnung in die neue Karte und speichern Sie sie; die bestehende Übersicht bleibt konfiguriert.

## Licencja i wsparcie rozwoju

Projekt jest udostępniony na **GPL-3.0-only**. Pełny tekst znajduje się w [LICENSE](LICENSE) i w paczce JavaScript. Dobrowolne wpłaty mogą wspierać rozwój; kanał wpłat nie jest jeszcze skonfigurowany. Instrukcja przycisku wsparcia: [publikowanie](docs/RELEASING.md#wsparcie-finansowe).
