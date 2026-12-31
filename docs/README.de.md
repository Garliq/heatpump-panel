# HeatPump Panel — eine HACS-Installation

[English](../README.md)

Das Paket enthält Karten, HA-Steuerung, Grafiken und EN/PL/DE-Übersetzungen. Alles wird als eine Integration installiert und aktualisiert.

Fügen Sie https://github.com/Garliq/heatpump-panel in Marketplace/HACS als Integration hinzu, installieren Sie 0.5.0 und starten Sie HA neu, wenn es dazu auffordert. Fügen Sie HeatPump Panel unter Geräte & Dienste hinzu, aktualisieren Sie den Browser und suchen Sie HeatPump im Kartenkatalog. Wählen Sie den Statussensor in den neuen Karten und ordnen Sie Geräteentitäten manuell zu. Kein separates Modul und kein manueller JS-Ressourceneintrag.

Bei einem bisherigen Dashboard-Eintrag oder älterer Steuerungssoftware lesen Sie zuerst die Migration. Karten, Entitäten, Abrechnung und Verlauf bleiben erhalten. Älteres sterowanie_pc kann Abrechnung enthalten: nicht pauschal entfernen. Der bisherige Dashboard-Typ muss einmalig auf Integration umgestellt werden. Domäne und Daten des Moduls 0.4.0 bleiben erhalten. Keine Tests ausgeführt.

[Migration](MIGRATION.md) · [Konfiguracja / Einrichtung](CONTROLLER.md) · [0.5.0](releases/v0.5.0.md) · [GPLv3](../LICENSE)
