# HeatPump Panel — jedna instalacja HACS

[English](../README.md)

Pakiet zawiera karty, sterowanie w HA, grafiki i tłumaczenia PL/EN/DE. Wszystko jest instalowane i aktualizowane jako jedna Integracja.

Dodaj https://github.com/Garliq/heatpump-panel w Marketplace/HACS z typem Integracja, zainstaluj 0.5.0 i zrestartuj HA, gdy o to poprosi. Dodaj HeatPump Panel w Urządzeniach i usługach, odśwież przeglądarkę i wyszukaj HeatPump wśród kart. Wybierz czujnik statusu w nowych kartach, a encje urządzenia przypisz ręcznie w ustawieniach. Nie pobieraj osobnego modułu i nie dodawaj zasobu JS.

Jeśli masz już wpis Dashboard albo starsze kody sterowania, najpierw przejdź przez migrację. Zachowaj istniejące karty, encje, rozliczenia i historię. Stare sterowanie_pc może zawierać rozliczenia: nie usuwaj go w całości. HACS nie zmienia automatycznie rodzaju starego wpisu — wymagane jest jednorazowe przejście na Integrację. Domenę i dane modułu 0.4.0 zachowano. Testów nie uruchamiano.

[Migration](MIGRATION.md) · [Konfiguracja / Einrichtung](CONTROLLER.md) · [0.5.0](releases/v0.5.0.md) · [GPLv3](../LICENSE)
