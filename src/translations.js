const translations=Object.fromEntries(`
Legenda|Legend|Legende
Parametry pompy|Heat pump parameters|Wärmepumpenparameter
Obieg wody|Water circuit|Wasserkreislauf
Sprężarka i ciśnienia|Compressor and pressures|Verdichter und Drücke
Wentylator i tryby|Fan and modes|Lüfter und Betriebsarten
Wartość wyliczona z zasilania i powrotu|Value calculated from supply and return|Aus Vorlauf und Rücklauf berechneter Wert
Powiększ schemat|Enlarge diagram|Schema vergrößern
Powiększony schemat pompy|Enlarged heat pump diagram|Vergrößertes Wärmepumpenschema
Przesuń schemat, aby zobaczyć szczegóły.|Scroll the diagram to see the details.|Verschieben Sie das Schema, um die Details zu sehen.
Najważniejsze odczyty|Key readings|Wichtigste Messwerte
Podstawowe informacje|Basic information|Grundinformationen
Dodatkowe informacje|Additional information|Weitere Informationen
Tryb pracy|Operating mode|Betriebsmodus
Grzanie CO|Space heating|Raumheizung
Grzanie CWU|DHW heating|Warmwasserbereitung
Grzałka elektryczna|Electric resistance heater|Elektrischer Heizstab
Aktywny|Active|Aktiv
Nieaktywny|Inactive|Inaktiv
Aktywne|Active|Aktiv
Nieaktywne|Inactive|Inaktiv
Aktywna|Active|Aktiv
Nieaktywna|Inactive|Inaktiv
Na zewnątrz|Outdoor|Außen
Zasilanie|Water supply|Vorlauf
Powrót|Water return|Rücklauf
Przepływ wody|Water flow|Wasserdurchfluss
Wysokie ciśnienie|High pressure|Hochdruck
Niskie ciśnienie|Low pressure|Niederdruck
Podgląd pompy ciepła|Heat pump overview|Wärmepumpenübersicht
Przekrój pompy ciepła. Kierunek przepływu wskazują strzałki, a kolory rurek wynikają z odczytów temperatur.|Heat pump cross-section. Arrows indicate flow direction; pipe colours indicate temperature.|Schnittbild der Wärmepumpe. Pfeile zeigen die Flussrichtung, Rohrfarben die Temperatur.
Sprężarka: częstotliwość rzeczywista / zadana|Compressor: actual / target frequency|Verdichter: Ist- / Sollfrequenz
Tp · tłoczenie|Tp · discharge|Tp · Heißgas
T4 · otoczenie|T4 · ambient|T4 · Umgebung
T3 · wymiennik zewnętrzny|T3 · outdoor heat exchanger|T3 · Außenwärmetauscher
T2 · przewód ciekły|T2 · liquid line|T2 · Flüssigkeitsleitung
T2B · przewód gazowy|T2B · gas line|T2B · Gasleitung
Th · ssanie (przypisanie encji niepotwierdzone)|Th · suction (check entity assignment)|Th · Sauggas (Entitätszuordnung prüfen)
Tw_out · wylot wody|Tw_out · water outlet|Tw_out · Wasseraustritt
Tw_in · wlot wody|Tw_in · water inlet|Tw_in · Wassereintritt
❄ Odszranianie|❄ Defrost|❄ Abtauung
Sprężarka|Compressor|Verdichter
Temperatura tłoczenia (Tp)|Discharge temperature (Tp)|Heißgastemperatur (Tp)
Presostat wysokiego ciśnienia|High-pressure switch|Hochdruckschalter
Zawór czterodrogowy|Four-way valve|Vierwegeventil
Temperatura otoczenia (T4)|Ambient temperature (T4)|Umgebungstemperatur (T4)
Wymiennik powietrzny|Air heat exchanger|Luftwärmetauscher
Wentylator|Fan|Lüfter
Temperatura wymiennika (T3)|Coil temperature (T3)|Wärmetauschertemperatur (T3)
Kapilara|Capillary tube|Kapillarrohr
Elektroniczny zawór rozprężny|Electronic expansion valve|Elektronisches Expansionsventil
Temperatura przewodu ciekłego (T2)|Liquid line temperature (T2)|Flüssigkeitsleitungstemperatur (T2)
Siłownik akumulatora (wg instrukcji)|Accumulator actuator (per manual)|Aktor des Akkumulators (laut Anleitung)
Wymiennik płytowy|Plate heat exchanger|Plattenwärmetauscher
Temperatura przewodu gazowego (T2B)|Gas line temperature (T2B)|Gasleitungstemperatur (T2B)
Czujnik ciśnienia|Pressure sensor|Drucksensor
Temperatura ssania (Th)|Suction temperature (Th)|Sauggastemperatur (Th)
Presostat niskiego ciśnienia|Low-pressure switch|Niederdruckschalter
Temperatura wody na wylocie|Water outlet temperature|Wasseraustrittstemperatur
Temperatura wody na wlocie|Water inlet temperature|Wassereintrittstemperatur
Pompa wody|Water pump|Wasserpumpe
Wylot wody|Water outlet|Wasseraustritt
Wlot wody|Water inlet|Wassereintritt
Przepływomierz wody — odczyt na wylocie (oznaczenie podglądu)|Water flow reading shown at the outlet|Durchflussanzeige am Wasseraustritt
Tryb cichy|Quiet mode|Leisemodus
Smugi powietrza w stronę radiatora, kolor według T4|Airflow towards the coil, coloured by T4|Luftstrom zum Wärmetauscher, Farbe nach T4
Otwarcie zaworu PMV|PMV valve opening|Öffnung des PMV-Ventils
Punkty pomiaru temperatury|Temperature measurement points|Temperaturmesspunkte
Przepływ wody na wylocie|Outlet water flow|Wasserdurchfluss am Austritt
Odszranianie aktywne|Defrost active|Abtauung aktiv
Wylot wody w prawo|Water outlet to the right|Wasseraustritt nach rechts
Wlot wody w lewo|Water inlet to the left|Wassereintritt nach links
Lista elementów|Component legend|Bauteilliste
obr./min|rpm|U/min
Alarm aktywny|Alarm active|Alarm aktiv
Moc cieplna|Heat output|Wärmeleistung
Pobór mocy|Electrical power|Elektrische Leistung
Odszranianie|Defrost|Abtauung
Grzanie|Heating|Heizen
Chłodzenie|Cooling|Kühlen
Tryb nieznany|Unknown mode|Unbekannter Modus
tryb nieznany|unknown mode|unbekannter Modus
Praca sprężarki|Compressor running|Verdichter läuft
Pompa obiegowa|Circulation pump|Umwälzpumpe
Grzałka|Auxiliary heater|Zusatzheizung
Częstotliwość zadana|Target frequency|Sollfrequenz
Otwarcie PMV|PMV opening|PMV-Öffnung
Różnica temperatur|Temperature difference|Temperaturdifferenz
Pokaż grzałkę|Show auxiliary heater|Zusatzheizung anzeigen
Pokaż logo|Show logo|Logo anzeigen
Waluta|Currency|Währung
Zbiornik|Tank|Speicher
Nastawa|Setpoint|Sollwert
Próg załączenia|Start threshold|Einschaltschwelle
Włączone|Enabled|Aktiviert
Wyłączone|Off|Aus
Nieznane|Unknown|Unbekannt
CWU|DHW|Warmwasser
CO|Heating|Heizung
Tryb|Mode|Modus
Historia temperatur CWU|DHW temperature history|Warmwasser-Temperaturverlauf
Historia temperatur. Przeciągnij poziomo lub użyj strzałek klawiatury, aby przesunąć zakres.|Temperature history for the selected period.|Temperaturverlauf im gewählten Zeitraum.
Zbiornik · średnia 5 min|Tank · 5-minute average|Speicher · 5-Minuten-Mittel
Cel harmonogramu / nastawa aktywna|Schedule target / active setpoint|Zeitplan-Sollwert / aktiver Sollwert
Nastawa · CWU wył.|Setpoint · DHW off|Sollwert · Warmwasser aus
Jednorazowe dogrzanie|DHW boost|Warmwasser-Schnellladung
Oczekiwanie na selektor okresu HA…|Waiting for the HA period selector…|Warten auf die HA-Zeitraumauswahl…
Wybrany okres jest w przyszłości.|The selected period is in the future.|Der gewählte Zeitraum liegt in der Zukunft.
Wczytywanie historii…|Loading history…|Verlauf wird geladen…
Nie udało się odczytać historii.|Could not load history.|Verlauf konnte nicht geladen werden.
Brak danych w wybranym okresie.|No data for this period.|Keine Daten im gewählten Zeitraum.
Cel harmonogramu|Schedule target|Zeitplan-Sollwert
tryb grzania CWU|DHW heating mode|Warmwasserbereitung
poza trybem CWU|not in DHW mode|keine Warmwasserbereitung
Nie dotyczy|Not applicable|Nicht zutreffend
Brak danych|No data|Keine Daten
7 dni|7 days|7 Tage
30 dni|30 days|30 Tage
Zamknij|Close|Schließen
Historia|History|Verlauf
Dziś|Today|Heute
Wczoraj|Yesterday|Gestern
Ten tydzień|This week|Diese Woche
Bieżący miesiąc|This month|Dieser Monat
Bieżący rok|This year|Dieses Jahr
Ostatnia godzina|Last hour|Letzte Stunde
Ostatnie 6 h|Last 6 h|Letzte 6 Std.
Ostatnie 12 h|Last 12 h|Letzte 12 Std.
Ostatnie 24 h|Last 24 h|Letzte 24 Std.
Ostatnie 7 dni|Last 7 days|Letzte 7 Tage
Ostatnie 30 dni|Last 30 days|Letzte 30 Tage
Własny zakres|Custom range|Benutzerdefinierter Zeitraum
Wybór okresu|Period selection|Zeitraumauswahl
Klucz natywnego selektora okresu HA (opcjonalny)|Native HA period picker's collection key (optional)|Sammlungsschlüssel der HA-Zeitraumauswahl (optional)
Od|From|Von
Do|To|Bis
Zastosuj|Apply|Anwenden
Nieprawidłowy okres|Invalid period|Ungültiger Zeitraum
Poprzedni okres|Previous period|Vorheriger Zeitraum
Następny okres|Next period|Nächster Zeitraum
Brak danych harmonogramu|Schedule data unavailable|Keine Zeitplandaten verfügbar
Czytaj harmonogram z integracji sterowanie_pc|Read schedule from the sterowanie_pc integration|Zeitplan aus der Integration sterowanie_pc lesen
Dni robocze|Workdays|Werktage
Weekendy i święta|Weekends and holidays|Wochenenden und Feiertage
Brak przedziałów|No intervals|Keine Zeitfenster
Cały profil|All day|Ganztägig
Utrzymuj temperaturę|Maintain temperature|Temperatur halten
Dogrzewaj od minimum|Reheat below threshold|Unter Schwelle nachheizen
Teraz|Now|Jetzt
Następny przedział|Next interval|Nächstes Zeitfenster
Zużycie|Consumption|Verbrauch
Koszt z PV|Cost with PV|Kosten mit PV
Koszt bez PV|Cost without PV|Kosten ohne PV
Z PV|From PV|Aus PV
Oszczędność|Savings|Ersparnis
Postój|Standby|Stillstand
Nieprzypisane|Unassigned|Nicht zugeordnet
Razem|Total|Gesamt
Wczytywanie statystyk…|Loading statistics…|Statistik wird geladen…
Nie udało się odczytać statystyk.|Could not load statistics.|Statistik konnte nicht geladen werden.
Zużycie pompy według trybu|Heat pump energy by mode|Energieverbrauch nach Betriebsmodus
Bilans wybranego okresu|Balance for selected period|Bilanz für den gewählten Zeitraum
Koszt bez PV = koszt z PV + oszczędność. — brak statystyk lub wyceny.|Cost without PV = cost with PV + savings. — no statistics or price.|Kosten ohne PV = Kosten mit PV + Ersparnis. — keine Statistik oder Bewertung.
Wybierz encje w edytorze karty|Choose entities in the card editor|Entitäten im Karteneditor auswählen
Znaleziono kilka pomp. Wybierz urządzenie.|Several heat pumps found. Choose a device.|Mehrere Wärmepumpen gefunden. Wählen Sie ein Gerät.
Otwórz edytor i zapisz domyślne encje.|Open the editor and save the default entities.|Öffnen Sie den Editor und speichern Sie die Standardentitäten.
Język|Language|Sprache
Język Home Assistant|Home Assistant language|Sprache von Home Assistant
Przypisane encje|Assigned entities|Zugeordnete Entitäten
Urządzenie do uzupełnienia domyślnych encji (opcjonalne)|Device for filling default entities (optional)|Gerät zum Ergänzen der Standardentitäten (optional)
Encje są zapisane w konfiguracji karty. Aktualizacja HACS ich nie zmienia.|Entities are saved in the card configuration. HACS updates do not change them.|Entitäten werden in der Kartenkonfiguration gespeichert. HACS-Updates ändern sie nicht.
Wpisz domyślne encje do pustych pól|Fill empty fields with default entities|Leere Felder mit Standardentitäten füllen
Wczytywanie domyślnych encji…|Loading default entities…|Standardentitäten werden geladen…
Nie znaleziono domyślnych encji. Wybierz je ręcznie.|No default entities found. Select them manually.|Keine Standardentitäten gefunden. Wählen Sie sie manuell aus.
Domyślne encje wpisane. Kliknij Zapisz.|Default entities filled in. Click Save.|Standardentitäten eingetragen. Klicken Sie auf Speichern.
Domyślne encje wpisane. Uzupełnij niejednoznaczne pola i kliknij Zapisz.|Default entities filled in. Complete ambiguous fields and click Save.|Standardentitäten eingetragen. Ergänzen Sie mehrdeutige Felder und klicken Sie auf Speichern.
Połączenie HA zmieniło się. Spróbuj ponownie.|The HA connection changed. Try again.|Die HA-Verbindung hat sich geändert. Versuchen Sie es erneut.
`.trim().split("\n").map(row=>{const [key,en,de]=row.split("|");return [key,{en,de}];}));
const translator=lang=>value=>lang==="pl"?value:translations[value]?.[lang]??(typeof value==="string"&&value.includes(" · ")?value.split(" · ").map(s=>translations[s]?.[lang]??s).join(" · "):value);
const translateMarkup=(html,t)=>html
  .replace(/>([^<>]+)</g,(full,txt)=>">"+txt.replace(/^(\s*)(\S[\s\S]*?)(\s*)$/,(match,a,b,c)=>a+t(b)+c)+"<")
  .replace(/(aria-label|title|header)="([^"]*)"/g,(_,a,b)=>a+'="'+t(b)+'"');
function modeKind(s){
  const key=String(s??"").trim().toLowerCase().replace(/ł/g,"l").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
  return ({
    grzanie:"heat",heating:"heat",heat:"heat",heizen:"heat",
    chlodzenie:"cool",cooling:"cool",cool:"cool",kuhlen:"cool",
    "grzanie cwu":"dhw","dhw heating":"dhw",dhw:"dhw",cwu:"dhw",warmwasser:"dhw",warmwasserbereitung:"dhw",
    off:"off",wylaczone:"off",aus:"off",standby:"off",
  })[key]??"unknown";
}
const modeLabel=s=>({heat:"Grzanie",cool:"Chłodzenie",dhw:"CWU",off:"Wyłączone"})[modeKind(s)]??"Tryb nieznany";
