# Automatyczne przypisywanie odczytów Podglądu pompy

Karta wyświetla wyłącznie Podgląd pompy. `auto_entities` jest domyślnie włączone, także dla dotychczasowej konfiguracji z pustym `entities`. Przypisania są ustalane przy odczycie danych w przeglądarce HA. HACS instaluje plik JavaScript; nie uruchamia kreatora encji podczas pobierania.

## Rozpoznawanie źródła

Profil zawiera ogólne nazwy odczytów i logiczne identyfikatory York ESPHome. Porównuje końcówkę entity_id, original_name, unique_id i friendly_name; normalizuje polskie znaki i separatory. Nie zawiera pełnych ID instalacji użytkownika, lokalnych eksportów, adresów serwera ani sekretów.

Krótki rejestr HA jest uzupełniany odczytowym żądaniem `config/entity_registry/list`, współdzielonym przez kartę i edytor. Metadane pomagają rozpoznać encje po zmianie nazwy oraz przypisać je do urządzenia. Brak dostępu do tego API ogranicza rozpoznawanie do dostępnych stanów i metadanych HA; ręczny wybór pozostaje dostępny.

Kandydaci są grupowani według device_id, a przy braku rejestru według rozpoznanego prefiksu nazw. Do samodzielnego wykrycia potrzeba co najmniej czterech zgodnych pól, w tym odczytu charakterystycznego dla pompy: częstotliwości sprężarki, przepływu, ciśnienia lub PMV. Nie wybiera się pompy na podstawie pojedynczego termometru. Przy kilku pasujących grupach trzeba wskazać urządzenie. Wcześniejsze ręczne przypisania trybu, temperatur, częstotliwości lub przepływu mogą wskazać grupę, ale nie są nadpisywane.

Dwie równie dobre kandydatury dla jednego pola pozostają do ręcznego rozstrzygnięcia. Jeden odczyt nie jest automatycznie przypisywany do dwóch różnych ról. Brak dostępności stanu nie powoduje przełączenia na inną encję; brak danych źródłowych pozostaje brakiem danych.

## Jednostki i role

| Pole | Źródło / jednostka wymagane przez automatykę |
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
| suction | Brak automatyki: znaczenie sensora „temperatura powrotu powietrza” jako Th nie jest potwierdzone |

Inne integracje lub jednostki mogą wymagać wyboru ręcznego. Automatyka nie przelicza bar na kPa ani W na kW dla mocy cieplnej. Diagram zachowuje wcześniejszą obsługę W/kW dla poboru elektrycznego.

COP jest wyświetlany ze źródłowego sensora. W lokalnej konfiguracji York jego definicja używa ilorazu dwóch liczników energii; nie należy uważać go automatycznie za niezależny pomiar chwilowego COP. Znaczenie i jednostki ręcznie przypisanych sensorów powinien potwierdzić użytkownik.

## Edytor graficzny

- **Automatycznie przypisuj encje** — włączenie/wyłączenie automatyki.
- **Urządzenie pompy** — opcjonalne ograniczenie do wybranego urządzenia.
- Lista odczytów pokazuje bieżące automatyczne przypisania. Ręczna zmiana zapisuje nadpisanie danego pola, pozostałe nadal mogą być wykrywane.
- Wyczyszczenie pola jest celowym wyłączeniem jego automatycznego przypisania. Karta nie wypełni go ponownie sama.
- **Rozpoznaj encje ponownie** — ponowny odczyt metadanych bez usuwania ręcznych zmian.
- **Przywróć automatyczne przypisania (usuwa ręczne)** — usuwa ręczne nadpisania odczytów pompy i ponownie uruchamia automatykę; zachowuje urządzenie i opcje wyświetlania. Th pozostanie puste do potwierdzonego wyboru.

Karta nie zapisuje wykrytych ID do integracji, nie tworzy ani nie usuwa urządzeń i nie zmienia rejestru encji. Ręczne przypisania są konfiguracją karty Lovelace. Wygląd schematu, legendy, powiększenia i zwijanych informacji nie został zmieniony.

Źródła API: [edytor kart HA](https://contributors.home-assistant.io/frontend/custom-ui/card-editor/), [rejestry w obiekcie hass](https://contributors.home-assistant.io/frontend/custom-ui/strategy/). Rzeczywista skuteczność dopasowania w konkretnej instalacji wymaga sprawdzenia przez użytkownika; nie wykonywano testów ani połączeń z jego HA.
