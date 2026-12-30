# HeatPump Panel — instrukcja

[English](../README.md)

Pięć kart HA: Podgląd, Parametry, Sterowanie, Ustawienia CO i Ustawienia CWU. Wyszukaj HeatPump. Język interfejsu PL/EN/DE według HA lub ręcznego wyboru.

## 0.4.0

Zainstaluj 0.4.0 przez HACS/Marketplace jako Dashboard. Dla nowych kart pobierz heatpump-controller.zip z wydania, skopiuj katalog custom_components/heatpump_controller do konfiguracji HA i uruchom HA ponownie. Dodaj integrację HeatPump Controller. Wybierz jej czujnik statusu w edytorach kart. Przypisz encje ręcznie w kartach Ustawienia CO/CWU oraz mapuj dokładne nazwy trybów urządzenia. Zapisz profile i plan każdego dnia przed ich włączeniem. Wyłącz wcześniejsze automatyzacje zapisujące do tych samych nastaw.

HACS aktualizuje tylko karty. Moduł sterownika wymaga osobnej instalacji/aktualizacji. Podgląd i Parametry działają bez niego; zachowaj dotychczasowe encje, tytuły i rows: auto. Polecenia sterownika wymagają administratora HA. Harmonogram, własna krzywa i godzinne dogrzewanie działają na serwerze HA po zamknięciu przeglądarki. Dogrzewanie nie wymaga harmonogramu; po cyklu wracają wcześniejsze nastawy lub aktualny plan. Brak danych nie jest zastępowany przykładem. Bez testów automatycznych i urządzenia.

[Controller setup and entity roles](CONTROLLER.md) · [Release 0.4.0](releases/v0.4.0.md) · [GPL-3.0-only](../LICENSE)
