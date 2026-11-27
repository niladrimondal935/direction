#!/usr/bin/env python3
"""
Direction App - Multi-Device Local & LAN Development Server
Serves static files across all network interfaces (LAN/Wi-Fi, phones, tablets, laptops).
"""
import http.server
import socketserver
import os
import sys
import subprocess
import socket

PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

def get_lan_ip():
    try:
        output = subprocess.check_output("ifconfig 2>/dev/null | grep 'inet ' | grep -v 127.0.0.1 | awk '{print $2}'", shell=True).decode().strip()
        ips = output.split()
        if ips:
            return ips[0]
    except Exception:
        pass
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(('10.255.255.255', 1))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        super().end_headers()

    def guess_type(self, path):
        if path.endswith(".js") or path.endswith(".mjs"):
            return "application/javascript"
        if path.endswith(".css"):
            return "text/css"
        if path.endswith(".svg"):
            return "image/svg+xml"
        if path.endswith(".json") or path.endswith(".webmanifest"):
            return "application/manifest+json"
        return super().guess_type(path)

socketserver.TCPServer.allow_reuse_address = True
lan_ip = get_lan_ip()

try:
    with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
        print("=" * 60)
        print("  DIRECTION - MULTI-DEVICE SERVER ACTIVE")
        print("=" * 60)
        print(f"  • Local (this machine): http://localhost:{PORT}")
        if lan_ip != "127.0.0.1":
            print(f"  • Network (phones/tablets/other devices on Wi-Fi):")
            print(f"    👉 http://{lan_ip}:{PORT}")
        print("=" * 60)
        sys.stdout.flush()
        httpd.serve_forever()
except Exception as e:
    print(f"Error starting server on port {PORT}: {e}", file=sys.stderr)
    sys.exit(1)
