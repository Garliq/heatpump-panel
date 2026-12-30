# Publikowanie HeatPump Panel

## Układ projektu

Repozytorium GitHub: [Garliq/heatpump-panel](https://github.com/Garliq/heatpump-panel).
Zawiera źródła `src/`, skrypt `build.cjs`, manifest HACS, gotowy moduł JavaScript,
licencję, dokumentację, blueprint i publiczne przykłady konfiguracji.

Lokalny katalog `pomocnicze`, umieszczony obok repozytorium, zawiera podgląd,
dane demonstracyjne, testy, ustawienia lokalnych narzędzi, eksporty encji i notatki.
Nie należy dodawać go do repozytorium ani do paczki HACS. Obraz `docs/preview.png`
pozostaje publiczną częścią dokumentacji.

## Przygotowanie wydania

1. Ustaw numer w `package.json`, uzupełnij `CHANGELOG.md` i przygotuj opis wydania w `docs/releases/vWERSJA.md`, np. `docs/releases/v0.4.0.md`. Opisz końcowe zmiany i wymagane kroki aktualizacji, bez prywatnych ID. Workflow używa tego pliku jako treści GitHub Release.
2. Przejrzyj zmiany w źródłach i dokumentacji.
3. W katalogu repozytorium zbuduj paczkę i sprawdź jej zgodność z wersją wydania:

   ```powershell
   node build.cjs
   node build.cjs --check --tag v0.4.0
   ```

   Dla kolejnego wydania zastąp `v0.4.0` właściwym numerem. Lokalny podgląd i ręczne
   testy są dostępne w osobnym warsztacie; GitHub Actions ich nie uruchamia.
4. Zapisz zatwierdzone zmiany w Git, uwzględniając wygenerowany `heatpump-panel.js`,
   i wyślij je na `main` po uzgodnieniu publikacji.
5. Sprawdź wyniki **Build and release** oraz **HACS validation** w GitHub Actions.
   Walidacja wymaga opisu, tematów, licencji i obrazu w README repozytorium.
6. Po uzgodnieniu wydania utwórz i wyślij pasujący tag:

   ```powershell
   git tag -a v0.4.0 -m "HeatPump Panel 0.3.2"
   git push origin v0.4.0
   ```

7. Workflow sprawdzi paczkę i utworzy GitHub Release z treścią pliku
   `docs/releases/TAG.md` oraz załącznikiem `heatpump-panel.js`. Marketplace/HACS pobierze ten plik. Sam tag bez wydania nie wystarcza
   do wersjonowanych aktualizacji. Nie potrzeba archiwum ZIP ani publikacji npm.
8. Użytkownik instaluje kartę przez HACS zgodnie z README. Automatyczne aktualizacje
   wymagają osobnego włączenia blueprintu i wybrania encji aktualizacji tego panelu.

Workflow odrzuca tag niezgodny z `package.json` i nieaktualną paczkę. Obsługuje
stabilne wersje `MAJOR.MINOR.PATCH`. Już opublikowanego tagu nie przenoś na inny commit.
W razie nieudanej publikacji sprawdź komunikat Actions i stan GitHub Release przed ponowieniem.

## Wsparcie finansowe

Kanał wpłat nie jest jeszcze skonfigurowany. Lokalny wzór `FUNDING.yml` znajduje się
w `pomocnicze/notatki`, poza repozytorium. Po wybraniu rzeczywistego kanału wsparcia
przygotuj `.github/FUNDING.yml` i dodaj uzgodniony link do README.

## Dokumentacja

- [Wymagania HACS dla kart](https://www.hacs.xyz/docs/publish/plugin/)
- [Manifest i wersje HACS](https://www.hacs.xyz/docs/publish/start/)
- [Walidacja HACS](https://www.hacs.xyz/docs/publish/action/)
- [Przycisk wsparcia GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository)


## Controller and graphics from 0.4.0

Run `python build-controller.py` to parse Python/JSON source and create `heatpump-controller.zip` without importing HA or executing tests. Keep the archive out of Git; the release workflow builds it from source and attaches it alongside the JavaScript. Match the controller manifest and package.json versions. HACS Dashboard installs JavaScript only; document the separate companion installation/update in every applicable release.

The JavaScript build embeds approved PNGs from assets/. Keep sources for rebuilding, with no references to local preview paths. Catalog names share HeatPump and follow the HA language. No production file may depend on the simulation, a local filesystem path, private default entity IDs or browser control timers. GitHub Actions performs build/syntax checks only.
