# Stałe przypisania odczytów Podglądu pompy

Od wersji 0.2.1 karta wyświetla odczyty wyłącznie z ID zapisanych w `entities`. Nie dobiera encji w tle, również gdy konfiguracja ze starszej wersji zawiera `auto_entities: true`. HACS instaluje plik JavaScript; zapisane przypisania należą do konfiguracji karty Lovelace i pozostają po aktualizacji.

Nowa karta otrzymuje propozycję domyślnych ID przez `getStubConfig(hass)` przy jej dodawaniu. W razie brakujących pól można użyć przycisku **Wpisz domyślne encje do pustych pól**. To jednorazowa czynność w edytorze. Propozycję trzeba sprawdzić i zatwierdzić przyciskiem HA **Zapisz**. Wyświetlanie karty nigdy nie zapisuje konfiguracji.

## Rozpoznawanie źródła

Profil zawiera ogólne nazwy odczytów i logiczne identyfikatory York ESPHome. Porównuje końcówkę entity_id, original_name, unique_id i friendly_name; normalizuje polskie znaki i separatory. Nie zawiera pełnych ID instalacji użytkownika, lokalnych eksportów, adresów serwera ani sekretów.

Przy tworzeniu karty propozycja korzysta ze stanów i dostępnego krótkiego rejestru HA. Wyłącznie po kliknięciu przycisku w edytorze wykonywane jest dodatkowe odczytowe żądanie `config/entity_registry/list`. Metadane pomagają wskazać domyślne encje i ich urządzenie. Brak dostępu do API ogranicza propozycje do dostępnych stanów i metadanych; ręczny wybór pozostaje dostępny. Podczas zwykłego wyświetlania nie ma żądań rejestru ani okresowego rozpoznawania.

Kandydaci są grupowani według device_id, a przy braku rejestru według rozpoznanego prefiksu nazw. Do samodzielnego wykrycia potrzeba co najmniej czterech zgodnych pól, w tym odczytu charakterystycznego dla pompy: częstotliwości sprężarki, przepływu, ciśnienia lub PMV. Nie wybiera się pompy na podstawie pojedynczego termometru. Przy kilku pasujących grupach trzeba wskazać urządzenie. Wcześniejsze ręczne przypisania trybu, temperatur, częstotliwości lub przepływu mogą wskazać grupę, ale nie są nadpisywane.

Dwie równie dobre kandydatury dla jednego pola pozostają do ręcznego rozstrzygnięcia. Jeden proponowany odczyt nie jest przypisywany do dwóch różnych ról. Po zapisaniu ID brak dostępności stanu nie powoduje przełączenia na inną encję. Zmiana nazw lub ID w HA wymaga ręcznego poprawienia konfiguracji karty.

## Jednostki i role

| Pole | Źródło / jednostka dla propozycji domyślnej |
| --- | --- |
| mode | Sensor rzeczywistego trybu, nie select trybu zadanego |
| outdoor, supply, return | Czujniki zewnętrzny / wylot wody / wlot wody, °C |
| flow | Przepływ wody, m³/h lub równoważny zapis m3/h |
| frequency / frequency_target | Rzeczywista / zadana częstotliwość sprężarki, Hz |
| fan | Obroty wentylatora, r/min / rpm / obr./min |
| high_pressure / low_pressure | Właściwa strona czynnika, kPa |
| power | Całkowita moc czynna licznika, W lub kW |
| thermal_power | Moc modułu hydraulicznego, kW; nie licznik oddanej energii kWh |
| cop | Sensor współczynnika COP, jednostka COP lub brak jednostki |
| defrost, compressor_on, pump_on, heater, alarm | Właściwy binary_sensor stanu; grzałka IBH 1, pompa PUMP_I |
| pmv | Otwarcie PMV, % |
| coil, discharge, gas, liquid | Temperatury T3 / Tp / T2B / T2, °C |
| delta | Różnica temperatur wody, °C lub K; bez encji diagram wylicza ją z zasilania i powrotu |
| quiet, eco | Właściwy switch ustawienia trybu cichego / ECO, odczytywany bez wywoływania usług |
| suction | Wybór ręczny: znaczenie sensora „temperatura powrotu powietrza” jako Th nie jest potwierdzone |

Inne integracje lub jednostki mogą wymagać wyboru ręcznego. Dobór domyślny nie przelicza bar na kPa ani W na kW dla mocy cieplnej. Diagram zachowuje wcześniejszą obsługę W/kW dla poboru elektrycznego.

COP jest wyświetlany ze źródłowego sensora. W lokalnej konfiguracji York jego definicja używa ilorazu dwóch liczników energii; nie należy uważać go automatycznie za niezależny pomiar chwilowego COP. Znaczenie i jednostki ręcznie przypisanych sensorów powinien potwierdzić użytkownik.

## Edytor graficzny

- **Przypisane encje** — pełne ID zapisane w konfiguracji, dostępne do ręcznej zmiany.
- **Urządzenie do uzupełnienia domyślnych encji (opcjonalne)** — ogranicza kolejne użycie przycisku do wskazanego urządzenia. Sama zmiana urządzenia nie zmienia istniejących ID.
- **Wpisz domyślne encje do pustych pól** — uzupełnia jedynie puste pola; zachowuje wszystkie wpisane ID i pozostałe opcje karty. Nie uruchamia dalszej automatyki.
- Wyczyszczone pole pozostaje puste po zapisaniu i odświeżeniu. Dopiero ponowne świadome użycie przycisku uzupełnienia może je wypełnić.
- Po każdej zmianie konfiguracji kliknij natywny przycisk HA **Zapisz**. Zamknięcie edytora bez zapisania nie utrwala zmian.

## Przejście z wersji 0.2.0

Wersja 0.2.0 mogła dobierać ID podczas wyświetlania, bez zapisywania ich w karcie. Po instalacji 0.2.1 otwórz edytor, wybierz urządzenie przy kilku pompach, kliknij przycisk uzupełnienia, sprawdź wszystkie odczyty i zapisz kartę. Wcześniej zapisane ID pozostaną zachowane. Nierozpoznane pola wybierz ręcznie; Th pozostaje do potwierdzenia. Karta nie wykonuje migracji w tle i nie zastępuje brakujących encji innymi.

Nie trzeba wpisywać pełnych ID do publicznego pliku JavaScript. Trafiają do `entities` w prywatnej konfiguracji HA. W YAML pusta mapa `entities: {}` pozostanie pusta do uzupełnienia w edytorze. `auto_entities: false` jest zapisywane dla zgodności ze starszą konfiguracją; nawet stara wartość `true` nie włącza już dobierania podczas wyświetlania.

## Natywna historia Home Assistant

Kliknięcie odczytu emituje standardowe zdarzenie HA `hass-more-info` z ID encji i widokiem `history`. Historia, wybór okresu i dostępne dane należą do natywnego okna HA. Karta nie pobiera ani nie rysuje własnego wykresu historii. Dotyczy to również odczytów na powiększonym schemacie; powiększenie zamyka się przed otwarciem historii HA. Samodzielny podgląd demonstracyjny nie zawiera natywnego interfejsu HA.

Karty nie zapisują wykrytych ID do integracji, nie tworzą ani nie usuwają urządzeń i nie zmieniają rejestru encji. Ręczne przypisania są konfiguracją karty Lovelace. Od 0.3.0 bloki podstawowych i dodatkowych informacji są wydzielone do osobnej karty [Parametry pompy](PUMP-PARAMETERS.md), bez zwijania. Schemat, legenda i powiększenie pozostają w Podglądzie. Każda karta ma własną zapisaną mapę ID i otwiera tę samą natywną historię HA.

Źródła API: [edytor kart HA](https://contributors.home-assistant.io/frontend/custom-ui/card-editor/), [rejestry w obiekcie hass](https://contributors.home-assistant.io/frontend/custom-ui/strategy/). Rzeczywista skuteczność dopasowania w konkretnej instalacji wymaga sprawdzenia przez użytkownika; nie wykonywano testów ani połączeń z jego HA.
