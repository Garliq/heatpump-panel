# HeatPump Panel

Samodzielna karta Lovelace **Podgląd pompy**, tylko do odczytu. Zawiera animowany schemat pompy, odczyty, zwijane informacje, legendę i powiększenie schematu. Kartę umieszcza się w wybranym widoku Home Assistant. Zakładki na górnym pasku należą do HA; karta nie ma wewnętrznych zakładek.

Od wersji **0.2.0** karta udostępnia wyłącznie Podgląd pompy z automatycznym przypisywaniem encji. HACS pobiera wydania opublikowane na GitHubie. Wersja 0.1.0 miała dodatkowe widoki; kolejne elementy będą rozwijane osobno.

Zrzut archiwalny z wersji 0.1.0, pokazujący schemat pompy. Widoczny na nim pasek wewnętrznych zakładek nie występuje w wersji 0.2.0:

![HeatPump Panel — podgląd pompy, wersja 0.1.0](docs/preview.png)

## Instalacja przez HACS

Repozytorium: [Garliq/heatpump-panel](https://github.com/Garliq/heatpump-panel). Wersjonowane aktualizacje korzystają z GitHub Release z załącznikiem `heatpump-panel.js`.

1. W HACS otwórz **⋮ → Repozytoria niestandardowe / Custom repositories**.
2. Dodaj adres repozytorium z typem **Dashboard**.
3. Pobierz opublikowane wydanie HeatPump Panel i odśwież przeglądarkę.
4. W **Ustawienia → Panele → Zasoby** sprawdź moduł `/hacsfiles/heatpump-panel/heatpump-panel.js`. Gdy HACS zarządza zasobami przez UI, zachowaj utworzony przez niego adres z parametrem `hacstag`.
5. W wybranym widoku HA dodaj kartę **HeatPump Panel**. Nie trzeba tworzyć zakładek wewnątrz karty ani wpisywać YAML.

Przy zasobach zarządzanych w YAML dodaj moduł samodzielnie i aktualizuj parametr wersji w jego URL po instalacji nowego wydania. Przy przechodzeniu z instalacji ręcznej usuń stary wpis `/local/heatpump-panel.js`, aby ładować jedną kopię.

Szczegóły: [repozytoria niestandardowe HACS](https://www.hacs.xyz/docs/faq/custom_repositories/).

## Automatyczne przypisywanie encji

Automatyka jest domyślnie włączona. Działa po załadowaniu karty w HA, korzystając z istniejących stanów oraz rejestru encji. Nie tworzy encji i nie zmienia konfiguracji urządzenia.

- Profil York ESPHome rozpoznaje nazwy źródłowe i końcówki identyfikatorów znane z konfiguracji pompy i licznika. Pełne identyfikatory instalacji użytkownika nie są wpisane do paczki.
- Przy jednej rozpoznanej pompie karta przypisuje jednoznaczne odczyty. Przy kilku wybierz **Urządzenie pompy** w edytorze.
- Sprawdzane są domena i jednostki zgodne z diagramem. Nie jest podstawiana energia kWh za moc kW ani temperatura zbiornika za temperaturę zasilania.
- Ręczne przypisania mają pierwszeństwo, także celowo puste pole. Przycisk **Przywróć automatyczne przypisania (usuwa ręczne)** przywraca automatykę dla odczytów pompy.
- **Rozpoznaj encje ponownie** odświeża metadane. Niejednoznaczne i nierozpoznane odczyty pozostają do wyboru ręcznego. Brak uprawnień do rejestru może ograniczyć automatyczne wykrywanie.
- Temperatura ssania **Th** wymaga potwierdzonego przypisania ręcznego: nie zakładamy, że odczyt „temperatura powrotu powietrza” ma to samo znaczenie.

Szczegóły: [przypisywanie encji pompy](docs/PUMP-ENTITIES.md).

Język PL, EN lub DE wybierz w edytorze albo pozostaw język HA. Opcje grzałki i logo są dostępne w edytorze. Podstawowe i dodatkowe informacje pozostają domyślnie zwinięte. Włączona legenda jest dostępna również po powiększeniu schematu.

Kliknięcie odczytu pokazuje historię w karcie, bez natywnego okna z elementami sterowania. Animacja korzysta z rzeczywistych odczytów, natomiast trasa czynnika wynika z trybu i flagi odszraniania; nie jest pomiarem położenia zaworu.

Minimalna konfiguracja, jeżeli używasz YAML:

```yaml
type: custom:heatpump-panel
language: auto
auto_entities: true
entities: {}
```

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

HeatPump Panel is a read-only heat pump overview card. Add it to a native HA dashboard view; the card has no internal tabs. The York ESPHome profile detects unambiguous entities from registry metadata, names and units. Select the device when several match. Manual assignments take precedence. Suction temperature Th requires a verified manual assignment. Install a published GitHub release through HACS as a custom Dashboard repository. Version 0.2.0 introduces the standalone pump overview and automatic entity mapping.

## Deutsch

HeatPump Panel zeigt eine Wärmepumpenübersicht ohne Steuerung. Die Karte gehört in eine native HA-Ansicht und enthält keine eigenen Registerkarten. Das York-ESPHome-Profil erkennt eindeutige Entitäten anhand der Registrierungsdaten, Namen und Einheiten. Bei mehreren Geräten wählen Sie die Wärmepumpe im Editor. Manuelle Zuordnungen haben Vorrang. Die Sauggastemperatur Th muss bestätigt und manuell zugeordnet werden. Version 0.2.0 führt die eigenständige Pumpenübersicht und automatische Entitätszuordnung ein.

## Licencja i wsparcie rozwoju

Projekt jest udostępniony na **GPL-3.0-only**. Pełny tekst znajduje się w [LICENSE](LICENSE) i w paczce JavaScript. Dobrowolne wpłaty mogą wspierać rozwój; kanał wpłat nie jest jeszcze skonfigurowany. Instrukcja przycisku wsparcia: [publikowanie](docs/RELEASING.md#wsparcie-finansowe).
