# HeatPump Panel — Anleitung

[English](../README.md)

Fünf HA-Karten: Übersicht, Parameter, Steuerung, Heizungseinstellungen und Warmwassereinstellungen. Suchen Sie nach HeatPump. EN/PL/DE nach HA-Sprache oder manueller Auswahl.

## 0.4.0

Installieren Sie 0.4.0 über HACS/Marketplace als Dashboard. Für die neuen Karten laden Sie heatpump-controller.zip aus dem Release, kopieren custom_components/heatpump_controller in Ihre HA-Konfiguration und starten HA neu. Fügen Sie HeatPump Controller hinzu. Wählen Sie dessen Statussensor in den Karteneditoren. Ordnen Sie die Geräteentitäten manuell zu und tragen Sie die genauen Betriebsartbezeichnungen ein. Speichern Sie Profile und einen Plan für jeden Wochentag, bevor Sie diese aktivieren. Deaktivieren Sie bisherige Automationen für dieselben Stellglieder.

HACS aktualisiert nur die Karten. Die Steuerungsintegration wird separat installiert/aktualisiert. Übersicht und Parameter funktionieren ohne sie; Entitäten, Titel und rows: auto bleiben erhalten. Befehle erfordern HA-Administratorrechte. Zeitplan, eigene Kennlinie und einstündiges Aufheizen laufen in HA auch bei geschlossenem Browser. Einmaliges Aufheizen ist vom Zeitplan unabhängig; danach gelten vorherige Einstellungen oder der aktuelle Plan. Fehlende Daten werden nicht durch Beispiele ersetzt. Keine automatisierten oder Gerätetests ausgeführt.

[Controller setup and entity roles](CONTROLLER.md) · [Release 0.4.0](releases/v0.4.0.md) · [GPL-3.0-only](../LICENSE)
