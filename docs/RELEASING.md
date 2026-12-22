# Publikowanie HeatPump Panel

## Stan lokalny

Projekt jest przygotowany jako osobne repozytorium `heatpump-panel`.
Pierwsza wersja w `package.json` to `0.1.0`. Repozytorium nie ma jeszcze
skonfigurowanego zdalnego adresu GitHub; samo przygotowanie plików nie publikuje
projektu i nie instaluje go na serwerze Home Assistant.

## Pierwsza publikacja

1. Utwórz **publiczne** repozytorium GitHub o nazwie `heatpump-panel`.
   Nie inicjalizuj go dodatkowym README ani licencją.
2. Włącz Issues. Dodaj opis: `Read-only heat pump cards and dashboards for Home Assistant`.
   Ustaw tematy: `home-assistant`, `hacs`, `lovelace`, `heat-pump`.
3. Przejrzyj pliki projektu, w tym GPLv3 w `LICENSE`. W katalogu projektu uruchom:

   ```powershell
   node build.cjs
   node build.cjs --check --tag v0.1.0
   node --test test/unit.cjs test/distribution.cjs
   node test/chrome.cjs
   git add .
   git commit -m "Prepare HeatPump Panel 0.1.0 for HACS"
   ```

4. Podłącz własne repozytorium, zastępując `TWOJ_LOGIN` prawidłowym właścicielem:

   ```powershell
   git remote add origin https://github.com/TWOJ_LOGIN/heatpump-panel.git
   git push -u origin main
   ```

5. W GitHub Actions sprawdź wyniki **Test and release** i **HACS validation**.
   HACS sprawdza również metadane repozytorium, m.in. opis, tematy i licencję.
6. Utwórz tag dopiero po udanych testach:

   ```powershell
   git tag v0.1.0
   git push origin v0.1.0
   ```

7. Workflow ponownie sprawdzi paczkę i testy, następnie utworzy publiczny GitHub
   Release z załącznikiem `heatpump-panel.js` i automatycznymi notatkami.
   HACS pobiera ten plik z wydania. Nie potrzeba archiwum ZIP ani publikacji npm.
   Sam tag bez GitHub Release nie wystarcza do wersjonowanych aktualizacji HACS.
8. Przeprowadź instalację testową w Home Assistant zgodnie z README. Włącz
   blueprint automatycznych aktualizacji i wybierz encję tego repozytorium.

## Kolejne wydania

1. Zmień `version` w `package.json`, np. na `0.1.1`, i uzupełnij `CHANGELOG.md`.
2. Uruchom build i testy. Dołącz wygenerowany `heatpump-panel.js` do commitu.
3. Wyślij zmiany na `main`, sprawdź Actions, następnie wyślij pasujący tag `v0.1.1`.
4. GitHub opublikuje wydanie. HACS wykryje nową wersję, a włączona automatyzacja HA
   zainstaluje ją o ustawionej godzinie. Odśwież otwarte panele w przeglądarce.

Workflow odrzuca tag niezgodny z `package.json` i nieaktualną paczkę. Obsługuje
stabilne wersje `MAJOR.MINOR.PATCH`; wersje beta wymagają osobnego rozszerzenia procesu.

Jeżeli publikacja wydania nie powiedzie się po testach, sprawdź komunikat Actions.
Ponów nieudane zadanie, jeżeli wydanie jeszcze nie powstało. Nie przenoś już
opublikowanych tagów na inne commity.

## Wsparcie finansowe

GPLv3 pozwala finansować projekt dobrowolnymi wpłatami. Kanał wpłat nie jest jeszcze
skonfigurowany. Po jego utworzeniu uzupełnij [przykład FUNDING.yml](../examples/FUNDING.yml),
umieść go jako `.github/FUNDING.yml` i dodaj rzeczywisty link w README.
Przycisk Sponsor w GitHubie konfiguruje się niezależnie od instalacji karty.

## Dokumentacja

- [Wymagania HACS dla kart](https://www.hacs.xyz/docs/publish/plugin/)
- [Manifest i wersje HACS](https://www.hacs.xyz/docs/publish/start/)
- [Walidacja HACS w GitHub Actions](https://www.hacs.xyz/docs/publish/action/)
- [Przycisk wsparcia GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/displaying-a-sponsor-button-in-your-repository)
