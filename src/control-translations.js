// SPDX-License-Identifier: GPL-3.0-only
// English keys and complete PL/DE UI catalog. Unknown languages fall back to English.
const hppControlText=Object.fromEntries(`controls|Controls|Sterowanie pompą|Pumpensteuerung
heating_settings|Heating Settings|Ustawienia CO|Heizungseinstellungen
hot_water_settings|Hot Water Settings|Ustawienia CWU|Warmwassereinstellungen
overview|Overview|Podgląd pompy|Übersicht
parameters|Parameters|Parametry pompy|Parameter
controller|Controller status sensor|Czujnik statusu sterownika|Statussensor der Steuerung
title|Card title|Tytuł karty|Kartentitel
language|Language|Język|Sprache
auto_language|Home Assistant language|Język Home Assistant|Sprache von Home Assistant
setup|Add the HeatPump Panel integration and select its status sensor in the card editor.|Dodaj integrację HeatPump Panel i wybierz jej czujnik statusu w edytorze karty.|Fügen Sie HeatPump Panel hinzu und wählen Sie dessen Statussensor im Karteneditor.
admin|Administrator access is required for controller settings and commands.|Ustawienia i polecenia sterownika wymagają uprawnień administratora.|Einstellungen und Befehle erfordern Administratorrechte.
loading|Loading controller…|Wczytywanie sterownika…|Steuerung wird geladen…
retry|Retry|Ponów|Erneut versuchen
error|Request failed|Nie udało się wykonać polecenia|Anfrage fehlgeschlagen
co|Space heating|CO|Raumheizung
cwu|Hot water|CWU|Warmwasser
heat|Heating|Grzanie|Heizen
cool|Cooling|Chłodzenie|Kühlen
auto|Auto|Auto|Auto
circuit|Circuit|Obieg|Heizkreis
mode|Mode|Tryb CO|Betriebsart
regulation|Regulation|Regulacja|Regelung
factory|Heat pump curve|Krzywa pompy|Wärmepumpenkennlinie
own|Custom curve|Krzywa własna|Eigene Kennlinie
constant|Fixed temperature|Stała temperatura|Konstante Temperatur
on|On|Włączone|Ein
off|Off|Wyłączone|Aus
inactive|Inactive|Nieaktywne|Inaktiv
co_off|Heating circuit off|Obieg CO wyłączony|Heizkreis ausgeschaltet
saved_settings|Settings remain saved|Ustawienia pozostają zapisane|Einstellungen bleiben gespeichert
upstairs|Upper floor|Piętro|Obergeschoss
downstairs|Ground floor|Parter|Erdgeschoss
pc_target|Heat pump setpoint|Nastawa PC|Wärmepumpen-Sollwert
target|Target temperature|Temperatura docelowa|Zieltemperatur
minimum|Minimum|Minimum|Minimum
corrections|Corrections|Korekty|Korrekturen
choose|Choose|Wybierz|Auswählen
choose_profile|Choose profile|Wybierz profil|Profil wählen
choose_curve|Choose device curve|Wybierz krzywą pompy|Gerätekennlinie wählen
close|Close|Zamknij|Schließen
history|HA history|Historia HA|HA-Verlauf
missing|Not configured or unavailable|Nieprzypisane lub niedostępne|Nicht zugeordnet oder nicht verfügbar
schedule|Schedule|Harmonogram|Zeitplan
boost|Boost|Dogrzewanie|Einmaliges Aufheizen
boost_target|Boost target|Cel dogrzewania|Ziel für einmaliges Aufheizen
remaining|Remaining|Pozostało|Verbleibend
minutes|minutes|min|Minuten
manual|Manual|Ręcznie|Manuell
schedule_off|Schedule interval: off|Przedział planu: wyłączone|Zeitplanintervall: aus
blocked|Waiting for valid device data|Oczekiwanie na poprawne dane urządzenia|Warten auf gültige Gerätedaten
ready|Ready|Gotowe|Bereit
no_profile|Create and select a profile in Heating Settings.|Utwórz i wybierz profil w Ustawieniach CO.|Erstellen und wählen Sie ein Profil in den Heizungseinstellungen.
factory_note|Factory curve is calculated by the heat pump. No estimated curve is drawn.|Krzywą fabryczną oblicza pompa. Nie pokazujemy wymyślonego przebiegu.|Die Wärmepumpe berechnet die Gerätekennlinie. Es wird keine geschätzte Kurve angezeigt.
boost_note|Boost runs on HA for up to one hour, independently of the schedule.|Dogrzewanie działa w HA do godziny, niezależnie od harmonogramu.|Einmaliges Aufheizen läuft bis zu einer Stunde in HA, unabhängig vom Zeitplan.
manual_note|Manual operation uses the device setpoint, without a minimum threshold.|Ręczne sterowanie używa nastawy PC, bez minimum.|Manueller Betrieb verwendet den Gerätesollwert ohne Mindestschwelle.
no_confirmation|Selection applies immediately.|Wybór działa od razu.|Die Auswahl wird sofort übernommen.
bindings|Device entities — manual assignments|Encje urządzenia — ręczne przypisania|Geräteentitäten — manuelle Zuordnung
bindings_note|Stop CO and hot water, and disable the schedule before changing assignments. Saved assignments remain after updates.|Przed zmianą przypisań wyłącz CO, CWU i harmonogram. Zapisane przypisania pozostają po aktualizacji.|Schalten Sie vor Zuordnungsänderungen Heizkreis, Warmwasser und Zeitplan aus. Zuordnungen bleiben bei Updates erhalten.
mode_mapping|Exact device mode options|Dokładne opcje trybu urządzenia|Genaue Betriebsarten des Geräts
actual_mapping|Exact actual operating states|Dokładne stany rzeczywistej pracy|Genaue tatsächliche Betriebszustände
idle|Idle|Postój|Stillstand
defrost|Defrosting|Odszranianie|Abtauen
profiles|Custom profiles|Własne profile|Eigene Profile
new_profile|New profile|Nowy profil|Neues Profil
name|Name|Nazwa|Name
points|Curve points|Punkty krzywej|Kennlinienpunkte
outdoor|Outdoor temperature|Temperatura zewnętrzna|Außentemperatur
water|Water temperature|Temperatura wody|Wassertemperatur
add_point|Add point|Dodaj punkt|Punkt hinzufügen
remove|Remove|Usuń|Entfernen
room_correction|Room correction|Korekta pokojowa|Raumkorrektur
room_goal|Room target °C|Cel pokojowy °C|Raumsollwert °C
room_reaction|Reaction °C/°C|Reakcja °C/°C|Reaktion °C/°C
room_max|Maximum correction ±°C|Maksymalna korekta ±°C|Maximale Korrektur ±°C
wind_correction|Wind correction — heating only|Korekta wiatru — tylko grzanie|Windkorrektur — nur Heizen
wind_threshold|Average wind threshold m/s|Próg średniego wiatru m/s|Schwelle für mittleren Wind m/s
wind_reaction|Reaction °C/(m/s)|Reakcja °C/(m/s)|Reaktion °C/(m/s)
wind_max|Maximum correction °C|Maksymalna korekta °C|Maximale Korrektur °C
windows|Correction windows|Okna korekt|Korrekturzeitfenster
add_window|Add correction window|Dodaj okno korekty|Korrekturzeitfenster hinzufügen
start|Start|Początek|Beginn
end|End|Koniec|Ende
correction|Correction °C|Korekta °C|Korrektur °C
priority|Priority|Priorytet|Priorität
days|Weekdays (0 = Monday, 6 = Sunday)|Dni (0 = poniedziałek, 6 = niedziela)|Wochentage (0 = Montag, 6 = Sonntag)
day_type|Day type|Rodzaj dnia|Tagestyp
all|All days|Wszystkie dni|Alle Tage
work|Workdays|Dni robocze|Werktage
free|Weekends / holidays|Dni wolne / święta|Wochenenden / Feiertage
present|Presence|Obecność|Anwesenheit
any|Any|Dowolna|Beliebig
yes|Yes|Tak|Ja
no|No|Nie|Nein
energy|Energy condition|Warunek energii|Energiebedingung
none|None|Brak|Keine
cheap|Cheap tariff|Tania taryfa|Günstiger Tarif
battery|Battery|Bateria|Batterie
both|Tariff AND battery|Taryfa ORAZ bateria|Tarif UND Batterie
either|Tariff OR battery|Taryfa LUB bateria|Tarif ODER Batterie
battery_threshold|Battery threshold %|Próg baterii %|Batterieschwelle %
outdoor_threshold|Outdoor threshold °C (optional)|Próg temperatury zewnętrznej °C (opcjonalny)|Außentemperaturschwelle °C (optional)
enabled|Enabled|Włączone|Aktiv
save|Save settings|Zapisz ustawienia|Einstellungen speichern
saved|Settings saved in HA|Ustawienia zapisane w HA|Einstellungen in HA gespeichert
conflict|Settings changed elsewhere. Reload before saving.|Ustawienia zmieniono w innym miejscu. Wczytaj ponownie przed zapisem.|Einstellungen wurden anderswo geändert. Vor dem Speichern neu laden.
reload|Reload|Wczytaj ponownie|Neu laden
active_profile|Active profile|Aktywny profil|Aktives Profil
save_first|Save the profile first, then select it in Controls.|Najpierw zapisz profil, potem wybierz go w Sterowaniu.|Speichern Sie zuerst das Profil und wählen Sie es dann in der Steuerung.
add_interval|Add interval|Dodaj przedział|Intervall hinzufügen
weekday|Weekday|Dzień tygodnia|Wochentag
maintain|Maintain temperature|Utrzymuj temperaturę|Temperatur halten
minimum_mode|Heat from minimum|Dogrzewaj od minimum|Ab Mindesttemperatur aufheizen
schedule_note|At least one interval for each weekday. The last interval continues until the next one, across midnight.|Co najmniej jeden przedział dla każdego dnia. Ostatni trwa do kolejnego, także przez północ.|Mindestens ein Intervall pro Wochentag. Das letzte gilt bis zum nächsten, auch über Mitternacht.
co_enable|CO circuit switch|Włącznik obiegu CO|Schalter Heizkreis
actual_mode|Actual operating mode|Rzeczywisty tryb pracy|Tatsächliche Betriebsart
co_target|CO water setpoint|Nastawa wody CO|Heizkreis-Wassersollwert
compensation|Device weather compensation|Kompensacja pogodowa PC|Witterungsführung des Geräts
factory_curve|Device curve selector|Wybór krzywej PC|Gerätekennlinienauswahl
room|Room correction sensor|Czujnik korekty pokojowej|Sensor für Raumkorrektur
wind|Average wind m/s|Średni wiatr m/s|Mittlerer Wind m/s
holiday|Holiday flag|Flaga święta|Feiertagsstatus
heat_allowed|Heating permission|Zezwolenie na grzanie|Heizfreigabe
cool_allowed|Cooling permission|Zezwolenie na chłodzenie|Kühlfreigabe
cool_protection|Cooling protection confirmed|Potwierdzenie ochrony chłodzenia|Bestätigter Kühlschutz
dew_limit|Condensation-safe lower limit °C|Bezpieczna granica skraplania °C|Kondensationssichere Untergrenze °C
heat_min|PC heating lower limit °C|Dolny limit grzania PC °C|Heizungsuntergrenze PC °C
heat_max|PC heating upper limit °C|Górny limit grzania PC °C|Heizungsobergrenze PC °C
cool_min|PC cooling lower limit °C|Dolny limit chłodzenia PC °C|Kühlungsuntergrenze PC °C
cool_max|PC cooling upper limit °C|Górny limit chłodzenia PC °C|Kühlungsobergrenze PC °C
cwu_enable|Device hot water switch|Włącznik CWU urządzenia|Warmwasserschalter des Geräts
cwu_target|Device hot water setpoint|Nastawa CWU urządzenia|Warmwassersollwert des Geräts
tank|Tank temperature|Temperatura zasobnika|Speichertemperatur
eco|ECO|ECO|ECO
quiet|Quiet mode|Tryb cichy|Leiser Betrieb
setup_detail|Controller not available. Check HeatPump Panel and the selected status sensor.|Sterownik niedostępny. Sprawdź integrację HeatPump Panel i wybrany czujnik statusu.|Steuerung nicht verfügbar. Prüfen Sie die HA-Integration und den Statussensor.
`.trim().split("\n").map(line=>{const [key,en,pl,de]=line.split("|");return [key,{en,pl,de}];}));
function hppLocale(value){const lang=String(value??"en").toLowerCase().split(/[-_]/)[0];return ["en","pl","de"].includes(lang)?lang:"en";}
function hppText(key,lang){return hppControlText[key]?.[lang]??hppControlText[key]?.en??key;}
function hppUpdateCatalog(value){const lang=hppLocale(value);for(const card of window.customCards??[]){const key=({"heatpump-panel":"overview","heatpump-parameters":"parameters","heatpump-control":"controls","heatpump-heating-settings":"heating_settings","heatpump-hot-water-settings":"hot_water_settings"})[card.type];if(key){card.name="HeatPump · "+hppText(key,lang);card.description=hppText(key,lang)+" · EN / PL / DE";}}}
