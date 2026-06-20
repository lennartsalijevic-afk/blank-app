#!/bin/bash
set -e

echo "=== Pi-hole Setup für Ugreen Server ==="

# .env Datei prüfen
if [ ! -f ".env" ]; then
    echo "Erstelle .env Datei aus Vorlage..."
    cp .env.example .env
    echo ""
    echo "WICHTIG: Bitte .env anpassen (Passwort und Server-IP eintragen):"
    echo "  nano .env"
    echo ""
    echo "Danach Setup erneut ausführen: ./setup.sh"
    exit 1
fi

# systemd-resolved auf Port 53 deaktivieren (Ubuntu/Debian)
if systemctl is-active --quiet systemd-resolved 2>/dev/null; then
    echo "Deaktiviere systemd-resolved auf Port 53..."
    sudo mkdir -p /etc/systemd/resolved.conf.d
    sudo tee /etc/systemd/resolved.conf.d/no-stub.conf > /dev/null <<EOF
[Resolve]
DNSStubListener=no
EOF
    sudo systemctl restart systemd-resolved
    echo "systemd-resolved angepasst."
fi

# Verzeichnisse erstellen
echo "Erstelle Datenpersistenz-Verzeichnisse..."
mkdir -p pihole/etc-pihole pihole/etc-dnsmasq.d

# Pi-hole starten
echo "Starte Pi-hole..."
docker compose up -d

echo ""
echo "=== Pi-hole wurde gestartet ==="
echo ""
echo "Web-Interface: http://$(grep SERVER_IP .env | cut -d= -f2)/admin"
echo "Passwort:      siehe .env (PIHOLE_PASSWORD)"
echo ""
echo "DNS in deinem Router auf $(grep SERVER_IP .env | cut -d= -f2) setzen."
echo ""
echo "Status prüfen: docker compose logs -f pihole"
