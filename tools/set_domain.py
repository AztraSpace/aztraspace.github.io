#!/usr/bin/env python3
"""يغيّر عنوان الموقع في كل الملفات دفعة واحدة.
الاستعمال:  python3 tools/set_domain.py https://aztra.space
(بدون / في النهاية)"""
import sys, pathlib
if len(sys.argv) != 2 or not sys.argv[1].startswith("http"):
    sys.exit("الاستعمال: python3 tools/set_domain.py https://example.com")
new = sys.argv[1].rstrip("/")
old = "https://aztraspace.github.io"
root = pathlib.Path(__file__).resolve().parent.parent
n = 0
for f in root.rglob("*"):
    if f.suffix in {".html", ".xml", ".txt", ".js"} and f.is_file() and ".git" not in f.parts:
        s = f.read_text(encoding="utf-8")
        if old in s:
            f.write_text(s.replace(old, new), encoding="utf-8"); n += 1; print("updated", f.relative_to(root))
print(f"تم تحديث {n} ملف. ملاحظة: شغّل السكربت مرة واحدة فقط ثم ارفع التغييرات.")
