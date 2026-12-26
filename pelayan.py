#!/usr/bin/env python3
"""Pelayan tempatan untuk laman PdP "Operasi Panglima Hitam".

Menyokong permintaan Range (bytes=...) supaya video MP4 boleh dimainkan dan
digulung (seek) dalam Chrome/Safari — `python3 -m http.server` tidak
menyokong Range, jadi sesetengah pelayar enggan memainkan video.

Guna:  python3 pelayan.py [port]      (lalai 8765)
"""
import os
import re
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

os.chdir(os.path.dirname(os.path.abspath(__file__)))


class RangeHandler(SimpleHTTPRequestHandler):
    _range = None

    def end_headers(self):
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Cache-Control', 'no-cache')
        super().end_headers()

    def send_head(self):
        self._range = None
        rng = self.headers.get('Range')
        if rng:
            path = self.translate_path(self.path)
            if os.path.isfile(path):
                size = os.path.getsize(path)
                m = re.match(r'bytes=(\d*)-(\d*)$', rng.strip())
                if m and (m.group(1) or m.group(2)):
                    if m.group(1):
                        start = int(m.group(1))
                        end = int(m.group(2)) if m.group(2) else size - 1
                    else:                      # bytes=-N  (N bait terakhir)
                        start = max(0, size - int(m.group(2)))
                        end = size - 1
                    start = max(0, min(start, size - 1))
                    end = max(start, min(end, size - 1))
                    f = open(path, 'rb')
                    f.seek(start)
                    self._range = (start, end)
                    self.send_response(206)
                    self.send_header('Content-Type', self.guess_type(path))
                    self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
                    self.send_header('Content-Length', str(end - start + 1))
                    self.send_header('Last-Modified', self.date_time_string(os.path.getmtime(path)))
                    self.end_headers()
                    return f
        return super().send_head()

    def copyfile(self, source, outputfile):
        if not self._range:
            return super().copyfile(source, outputfile)
        start, end = self._range
        remaining = end - start + 1
        while remaining > 0:
            chunk = source.read(min(64 * 1024, remaining))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)

    def log_message(self, fmt, *args):
        pass


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
    srv = ThreadingHTTPServer(('127.0.0.1', port), RangeHandler)
    print(f'Operasi Panglima Hitam — http://127.0.0.1:{port}/   (Ctrl+C untuk berhenti)')
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        pass
