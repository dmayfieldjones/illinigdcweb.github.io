#!/usr/bin/env python3
"""Serve the site root on localhost; pick the first free port in a small range."""
import http.server
import socketserver

HOST = "127.0.0.1"
START = 8765
TRIES = 35

Handler = http.server.SimpleHTTPRequestHandler


def main() -> None:
    for port in range(START, START + TRIES):
        try:
            with socketserver.TCPServer((HOST, port), Handler) as httpd:
                print(f"Serving http://localhost:{port}/  (Ctrl+C to stop)")
                httpd.serve_forever()
        except OSError as e:
            if getattr(e, "errno", None) == 48:  # address already in use
                continue
            raise
    raise SystemExit("No free port found; close another dev server or free a port manually.")


if __name__ == "__main__":
    main()
