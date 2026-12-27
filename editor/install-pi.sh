#!/bin/sh
# Run on the Pi from the portfolio-site folder:  sh editor/install-pi.sh
# Starts the editor now and at every boot, and puts it on the private Tailscale network (not the public internet).
set -eu
cd "$(dirname "$0")/.."; dir=$(pwd)
name=$(tailscale status --json | python3 -c 'import json,sys; print(json.load(sys.stdin)["Self"]["DNSName"].rstrip("."))')
mkdir -p "$HOME/.config/systemd/user"
cat > "$HOME/.config/systemd/user/portfolio-editor.service" <<UNIT
[Unit]
Description=Portfolio editor
[Service]
ExecStart=/usr/bin/python3 "$dir/editor/server.py" --host $name --port 8091
Restart=always
RestartSec=3
[Install]
WantedBy=default.target
UNIT
systemctl --user daemon-reload
systemctl --user enable portfolio-editor
systemctl --user restart portfolio-editor
echo "Editor is running. If you haven't yet, run these two once. They start it at boot and turn on the private link:"
echo "  sudo loginctl enable-linger $(id -un)"
echo "  sudo tailscale serve --bg --https=8443 http://127.0.0.1:8091"
echo "Then open: https://$name:8443/?edit"
