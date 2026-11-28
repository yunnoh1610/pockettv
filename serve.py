"""포켓티비 로컬 서버 (캐시 없이 항상 최신 파일 제공). 실행: python serve.py [포트]"""
import http.server
import sys


class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8417
http.server.ThreadingHTTPServer(("127.0.0.1", port), NoCache).serve_forever()
