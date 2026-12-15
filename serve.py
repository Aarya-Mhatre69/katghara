"""Static server for local play. Sends no-cache headers so edits show up at once."""
import functools, http.server, pathlib, sys

class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript", ".mjs": "text/javascript"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 5178
root = str(pathlib.Path(__file__).resolve().parent)
print(f"KATGHARA on http://localhost:{port}")
class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 64  # the browser asks for ~20 modules at once; the default of 5 refuses some


Server(("127.0.0.1", port), functools.partial(Handler, directory=root)).serve_forever()
