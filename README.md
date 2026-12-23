# HeatPump Panel

![HeatPump Panel — podgląd pompy](docs/preview.png)

Karta Lovelace tylko do odczytu. Ma sześć zakładek: podgląd pompy (oryginalny animowany przekrój), CWU (bieżące odczyty i historia), harmonogram CWU, strefy CO (podgląd stanów), energia i koszty, diagnostyka. PL, EN i DE można ustawić w edytorze karty albo przejąć z Home Assistant. Nazwy i surowe stany dowolnie podpiętych encji mogą pozostać w języku ich integracji.

## Lokalny podgląd formatek

Uruchom `node preview.cjs` i otwórz <http://127.0.0.1:4173/>. W VS Code możesz użyć
zadania **HeatPump Panel: podgląd formatek**. Przejrzysz wszystkie sześć zakładek
na przykładowych danych, przełączysz scenariusze pracy, język i szerokość telefonu.
Podgląd korzysta z właściwej karty i nie łączy się z serwerem Home Assistant.
Po zmianach w `src/` wykonaj build i odśwież stronę. Serwer zatrzymasz przez Ctrl+C.

## Instalacja przez HACS

**Stan: przygotowanie lokalne wersji 0.1.0.** Zdalne repozytorium GitHub i pierwsze
wydanie nie zostały jeszcze opublikowane. Najpierw wykonaj
[instrukcję publikowania](docs/RELEASING.md). Poniższe kroki są dla użytkownika
opublikowanego repozytorium `heatpump-panel`.

1. W HACS otwórz menu **⋮ → Repozytoria niestandardowe / Custom repositories**.
2. Wklej adres opublikowanego repozytorium GitHub. Wybierz typ **Dashboard** i dodaj je.
3. Wyszukaj **HeatPump Panel**, pobierz najnowsze wydanie i odśwież przeglądarkę.
4. W **Ustawienia → Panele → Zasoby** sprawdź moduł
   `/hacsfiles/heatpump-panel/heatpump-panel.js`. W trybie zarządzania zasobami przez UI
   HACS dodaje go i aktualizuje parametr `hacstag`; zachowaj adres utworzony przez HACS.
5. Dodaj kartę **HeatPump Panel** i przypisz encje w edytorze wizualnym. Minimalny YAML:

   ```yaml
   type: custom:heatpump-panel
   language: auto
   entities: {}
   ```

Przy zasobach zarządzanych w YAML dodaj samodzielnie:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/heatpump-panel/heatpump-panel.js?v=0.1.0
      type: module
```

Po aktualizacji w trybie YAML zmień sufiks `v` na numer zainstalowanego wydania.
Przy przechodzeniu z instalacji ręcznej usuń wpis zasobu `/local/heatpump-panel.js`,
aby przeglądarka ładowała jedną kopię karty.

Szczegóły: [repozytoria niestandardowe HACS](https://www.hacs.xyz/docs/faq/custom_repositories/).

## Automatyczne aktualizacje

HACS wykrywa nowe wydania i udostępnia encję `update` dla zainstalowanego repozytorium.
Sam plik karty nie włącza automatyzacji na serwerze HA. Wybierz jeden sposób:

- **Blueprint z wyborem encji:** skopiuj
  [blueprint automatycznych aktualizacji](blueprints/automation/heatpump-panel/auto-update.yaml)
  do `/config/blueprints/automation/heatpump-panel/auto-update.yaml`.
  Po publikacji można również zaimportować go z adresu pliku na GitHubie.
  W **Ustawienia → Automatyzacje i sceny → Blueprinty** utwórz automatyzację,
  wybierz encję aktualizacji **HeatPump Panel** z HACS i godzinę (domyślnie 03:30).
- **Zwykły YAML:** wklej [przykład automatyzacji](examples/auto-update.yaml)
  do edytora YAML nowej automatyzacji. Zastąp `panel_update_entity` rzeczywistym
  identyfikatorem encji aktualizacji tego panelu. Przykładowa nazwa
  `update.heatpump_panel_update` nie jest gwarantowana.

Automatyzacja sprawdza stan `on` wskazanej encji i wywołuje `update.install`
wyłącznie dla niej. Stan `off`, `unknown` lub `unavailable` nie uruchamia instalacji.
Wykrywanie nowych wersji odbywa się w cyklu sprawdzania repozytoriów przez HACS.
Godzina jest zgodna ze strefą czasową Home Assistanta. Aktualizację pobiera serwer;
już otwarte panele wymagają odświeżenia przeglądarki. W trybie YAML zasobów trzeba też
zmienić parametr wersji opisany wyżej. Nie uruchamiaj obu wariantów automatyzacji naraz.

Jeżeli potrzebujesz wrócić do wcześniejszego wydania, pobierz je z okna ponownego
pobierania w HACS i czasowo wyłącz automatyzację aktualizacji.

Podstawa: [encje aktualizacji HACS](https://www.hacs.xyz/docs/use/entities/update/)
i [akcje aktualizacji Home Assistant](https://www.home-assistant.io/integrations/update/).

## Test w Home Assistant bez HACS

1. Skopiuj **`heatpump-panel.js`** do `/config/www/`.
2. W **Ustawienia → Panele → Zasoby** dodaj moduł JavaScript `/local/heatpump-panel.js`. Jeśli karta się nie pojawi, odśwież przeglądarkę. Po podmianie pliku zmień sufiks URL, np. na `/local/heatpump-panel.js?v=2`.
3. W edycji panelu dodaj kartę **HeatPump Panel**. W jej edytorze wybierz encje, język i opcje wyświetlania. Nie trzeba edytować identyfikatorów w JavaScripcie. Niepodpięte odczyty pozostaną puste.

Folder zawiera manifest `hacs.json` i jeden samodzielny moduł zgodny z
[układem repozytorium karty HACS](https://www.hacs.xyz/docs/publish/plugin/).
Instalacja ręczna służy testom i wymaga ręcznego podmieniania pliku.

## Dane i konfiguracja

- **Pompa:** wybierz rzeczywisty tryb pracy oraz osobny stan odszraniania, aby rozpoznać kierunek obiegu. Animacja korzysta z odczytów, natomiast trasa czynnika wynika z trybu, nie z fizycznego pomiaru położenia zaworu. Czujniki diagramu powinny podawać °C, kPa, Hz, obr./min i m³/h, zgodnie z podpisami. Pobór elektryczny może być w W lub kW. Kliknięcie odczytu pokazuje historię w karcie, bez natywnego okna z elementami sterowania.
- **Okres:** CWU i energia mają własny wybór dat i godzin. Żeby użyć dotychczasowego [natywnego selektora HA](https://www.home-assistant.io/dashboards/energy/#energy-date-picker), dodaj go do widoku i wpisz w obu kartach ten sam klucz, np. `energy_pc`. Dopóki kolekcja HA nie jest dostępna, działa selektor wbudowany. Tabela i wykres energii zawsze korzystają z jednego zakresu. Dane nie wychodzą poza bieżącą chwilę.
- **Harmonogram CWU:** wybierz encję z atrybutem `rows` albo stanem JSON tablicy przedziałów. Alternatywnie włącz odczyt z istniejącej integracji `sterowanie_pc`. Tylko przy tej opcji karta używa `sterowanie_pc/cwu/get`. Wybierz czujnik dnia roboczego (on = roboczy, off = wolny), aby podświetlać bieżący przedział. Karta nie uruchamia automatyki ani nie zapisuje harmonogramu.
- **Bilans:** wybierz narastające encje zużycia (kWh), kosztu po uwzględnieniu PV, energii z PV (kWh) i oszczędności w tej samej walucie. Karta czyta przyrosty z Recorder i łączy godzinowe statystyki z 5-minutowymi bez nakładania. Jeśli dla dawnego niestandardowego zakresu nie ma już statystyk 5-minutowych, częściowe godziny na jego brzegach są pomijane. `—` oznacza brak statystyk lub wyceny. Koszt bez PV to koszt z PV + oszczędność; karta nie wylicza samodzielnie udziału PV ani baterii.
- **Strefy CO:** tylko podgląd odczytów strefy, numeru krzywej, celu i typu odbiornika. Edytor krzywych, własne profile Auto oraz sterowanie celowo nie są przeniesione jako funkcje wykonawcze.

Przykład atrybutu `rows` dla harmonogramu (ostatni przedział danego profilu przechodzi przez północ):

```json
[
  {"day":"work","start":"00:00","mode":"off"},
  {"day":"work","start":"04:00","mode":"maintain","target":50},
  {"day":"work","start":"06:00","mode":"minimum","minimum":30,"target":45},
  {"day":"free","start":"00:00","mode":"maintain","target":50}
]
```

W pakiecie nie ma ESPHome, harmonogramu wykonawczego ani konfiguracji serwera HA. Rozliczenia i dane urządzenia nadal dostarczają istniejące integracje użytkownika.

## English

Copy the JS module to `/config/www/`, add `/local/heatpump-panel.js` as a JavaScript module and add **HeatPump Panel** to a dashboard. Assign all available entities in the visual editor. The pump, DHW history, schedule, CO zone readouts, energy balance and diagnostics are read-only. Link an optional native Energy date picker with a matching `energy_…` collection key. Schedule rows can come from an entity or the optional legacy integration; energy totals come from existing Recorder statistics.

Once published, add the GitHub repository as a HACS custom repository of type
**Dashboard**. Install the latest release and use the HACS-managed resource
`/hacsfiles/heatpump-panel/heatpump-panel.js`. For automatic updates, create an
automation from the included blueprint, selecting this panel's HACS update entity.
Refresh open dashboards after installation. GPL-3.0-only; voluntary support is optional.

## Deutsch

Das JS-Modul nach `/config/www/` kopieren, `/local/heatpump-panel.js` als JavaScript-Modul registrieren und **HeatPump Panel** zum Dashboard hinzufügen. Entitäten im Karteneditor zuordnen. Wärmepumpe, Warmwasserverlauf, Zeitplan, Zonen, Energiebilanz und Diagnose dienen nur zur Anzeige. Die native Energie-Zeitraumauswahl lässt sich über denselben `energy_…`-Sammlungsschlüssel verknüpfen. Zeitplan und Energiedaten stammen aus vorhandenen Entitäten bzw. Recorder-Statistiken.

Nach der Veröffentlichung das GitHub-Repository in HACS als benutzerdefiniertes
Repository vom Typ **Dashboard** hinzufügen. Für automatische Updates mit dem
beigefügten Blueprint eine Automation erstellen und die HACS-Update-Entität dieses
Panels auswählen. Geöffnete Dashboards anschließend neu laden.

## Build i test

Otwórz [HeatPump Panel.code-workspace](HeatPump%20Panel.code-workspace) w VS Code. Otworzy się tylko katalog projektu. Zmieniaj kod w `src/`; główny plik `heatpump-panel.js` jest generowany i nie trzeba go edytować ręcznie.

Wciśnij **Ctrl+Shift+B** (**HeatPump Panel: zbuduj kartę**) albo uruchom `node build.cjs` w terminalu projektu. Wymagany jest Node.js 22 lub nowszy dostępny w terminalu VS Code (`node --version`); CI używa Node.js 24. Nie trzeba uruchamiać `npm install`. Jeśli VS Code nie widzi polecenia `node`, zainstaluj Node.js LTS i uruchom edytor ponownie. Budowanie nie uruchamia testów i niczego nie wysyła do HA ani GitHuba.

```powershell
node build.cjs
node build.cjs --check
node --test test/unit.cjs test/distribution.cjs
node test/chrome.cjs
```

`--check` wykrywa nieaktualną paczkę bez jej nadpisywania. Testy obejmują obliczenia,
rejestrację karty, zgodność wersji i przygotowanie dystrybucji. Test przeglądarkowy
sprawdza widoki na danych testowych; ścieżkę do Chrome można ustawić przez
`HPP_TEST_CHROME`. W VS Code są też osobne zadania kontroli paczki i testów.

## Licencja i wsparcie rozwoju

Projekt jest udostępniony na **GPL-3.0-only**. Pełny tekst znajduje się w [LICENSE](LICENSE)
i w wygenerowanej paczce JavaScript. Dobrowolne wpłaty mogą wspierać rozwój; kanał
wpłat nie jest jeszcze skonfigurowany. Instrukcja dodania przycisku wsparcia znajduje
się w [dokumencie publikowania](docs/RELEASING.md#wsparcie-finansowe).
