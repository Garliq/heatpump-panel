# Ręczne przypisania encji

Od 0.3.1 obie karty korzystają wyłącznie z ID zapisanych w `entities`. Nowe karty mają puste pola do ręcznego wyboru. Nie ma dobierania przy tworzeniu karty, profilu York ESPHome, odczytów rejestru, wyboru urządzenia ani przycisku uzupełniania. Zmiany stanów HA i aktualizacje HACS nie przypisują żadnych ID.

## Konfiguracja

W edytorze rozwiń **Przypisane encje**, wybierz każdą encję i kliknij **Zapisz**. Możesz także wkleić aktualną mapę `entities` z własnej konfiguracji. Puste pole pozostaje puste; brak dostępności wpisanej encji nie powoduje zastąpienia jej inną.

Dawne `auto_entities` i `device_id` są ignorowane; edytor usuwa te nieużywane opcje ze swojej kopii konfiguracji i pomija je przy zapisie. Nie zmienia zapisanych ID. Przy kilku pompach użytkownik wskazuje właściwe encje bezpośrednio. Karta Parametry pompy ma własną mapę; można skopiować do niej `entities` z Podglądu. Dodatkowe ID pozostają zachowane przy edycji.

## Znaczenie odczytów

Poniższa tabela pomaga wybrać właściwe sensory ręcznie. Nie jest profilem wykrywania i nie potwierdza dostępności encji w działającym HA.

| Pole | Oczekiwane źródło / jednostka odczytu |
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

Karty nie przeliczają bar na kPa ani W na kW dla mocy cieplnej. Podgląd zachowuje obsługę W/kW dla poboru elektrycznego. COP pochodzi ze wskazanego sensora; jego definicja w lokalnych źródłach York używa ilorazu liczników energii, więc nie należy traktować go bez potwierdzenia jako niezależnego pomiaru chwilowego COP.

## Tytuł i wysokość

`title` jest tekstem nagłówka i ma własne pole w edytorze. Pusty tekst ukrywa nagłówek, brak opcji zachowuje dotychczasową nazwę. Nazwa nie jest pobierana z urządzenia ani encji.

Obie karty domyślnie mają `getGridOptions(): {columns: 12, rows: 9, min_rows: 6}`. W siatce sekcji HA 9 wierszy to 568 px przy standardowym rozmiarze 56 px i odstępie 8 px. Aby wyrównać istniejące karty, ustaw w obu tę samą liczbę `grid_options.rows`, np. 9; zachowaj swoje szerokości. Jawne `rows: auto` oznacza naturalną wysokość i nie zapewnia wyrównania. Poza siatką sekcji rozmiar musi zapewniać kontener.

## Historia Home Assistant

Kliknięcie odczytu lub stanu otwiera natywną historię encji HA przez `hass-more-info`. Karty nie sterują urządzeniami i nie rysują własnych wykresów. Natywna historia wymaga działającego interfejsu HA; nie jest częścią lokalnego demo. Przy kliknięciu w powiększeniu Podglądu okno schematu zamyka się przed historią.

Jeśli `delta` jest celowo puste, obie karty mogą wyliczyć różnicę z zasilania i powrotu. Taka wartość bez własnej encji nie ma własnej historii. Wpisane, ale niedostępne `delta` nie jest zastępowane w Parametrach pompy innym źródłem.

Źródło zasad rozmiaru: [API kart HA](https://contributors.home-assistant.io/frontend/custom-ui/card/#sizing-in-the-sections-view). Dostępność rzeczywistych encji i ich historii sprawdza użytkownik w HA. Nie wykonywano połączeń z jego HA ani testów.
