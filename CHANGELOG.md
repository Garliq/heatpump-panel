# Changelog

## 0.2.0

- Samodzielny Podgląd pompy bez wewnętrznych zakładek; nawigację zapewniają widoki Home Assistant.
- Automatyczne rozpoznawanie encji profilu York ESPHome według metadanych i nazw źródłowych, z kontrolą domeny i jednostek.
- Wybór urządzenia przy kilku pompach; niejednoznaczne odczyty pozostają do ręcznego przypisania.
- Ręczne przypisania mają pierwszeństwo, także celowo puste; edytor pozwala wrócić do automatyki.
- Zachowany wygląd schematu, legendy, powiększenia i zwijanych informacji. Temperatura ssania Th wymaga potwierdzonego przypisania ręcznego.

## 0.1.0

- Osobny projekt HeatPump Panel z konfigurowalnymi encjami i sześcioma widokami.
- Języki polski, angielski i niemiecki oraz wizualny edytor karty.
- Samodzielny moduł `heatpump-panel.js` do instalacji przez HACS.
- Wersjonowane wydania GitHub oraz kontrola paczki i składni w CI, bez uruchamiania testów.
- Podgląd, dane demonstracyjne i ręczne testy w osobnym katalogu lokalnym, poza repozytorium i paczką HACS.
- Blueprint oraz przykład automatycznych aktualizacji przez HACS.
- Licencja GPL-3.0-only; pełny tekst również w paczce JavaScript.
