"""Run Tony locally with Python 3. Press Ctrl+C to stop."""
import gzip
from pathlib import Path
from wsgiref.simple_server import make_server

SOURCE = Path(__file__).resolve().parent / "src"
PAGES = {
    "index.html": "text/html",
    "style.css": "text/css",
    "questions.js": "text/javascript",
    "interview.js": "text/javascript",
}
READERS = {
    name: gzip.decompress((SOURCE / "vendor" / (name + ".gz")).read_bytes())
    for name in ("pdf.mjs", "pdf.worker.mjs", "fflate.js")
}


def application(environ, start_response):
    name = environ["PATH_INFO"].lstrip("/") or "index.html"
    if name in PAGES:
        data = (SOURCE / name).read_bytes()
    elif name in READERS:
        data = READERS[name]
    else:
        start_response("404 Not Found", [("Content-Type", "text/plain")])
        return [b"Not found"]

    mime = PAGES.get(name, "text/javascript")
    start_response("200 OK", [
        ("Content-Type", mime + "; charset=utf-8"),
        ("Content-Length", str(len(data))),
        ("Cache-Control", "no-store"),
    ])
    return [] if environ["REQUEST_METHOD"] == "HEAD" else [data]


if __name__ == "__main__":
    with make_server("127.0.0.1", 0, application) as server:
        print(f"Open http://127.0.0.1:{server.server_port}/ in your browser.", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
