import os
try:
    from http.server import SimpleHTTPRequestHandler
    from socketserver import ThreadingTCPServer
except ImportError:
    from SimpleHTTPServer import SimpleHTTPRequestHandler
    from SocketServer import ThreadingTCPServer


ROOT = os.path.dirname(os.path.abspath(__file__))
TEMPLATE = os.path.join(ROOT, "templates", "index.html")


class SiteHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path in {"/", "/index.html"}:
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            with open(TEMPLATE, "rb") as template:
                self.wfile.write(template.read())
            return

        SimpleHTTPRequestHandler.do_GET(self)


if __name__ == "__main__":
    port = 8000
    os.chdir(ROOT)
    server = ThreadingTCPServer(("127.0.0.1", port), SiteHandler)
    print("Paramount Bed site running at http://127.0.0.1:{0}".format(port))
    server.serve_forever()
