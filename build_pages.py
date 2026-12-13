"""Prepare a fresh static directory for GitHub project Pages."""
from pathlib import Path
import re
import shutil
import sys

root = Path(__file__).resolve().parent
output = Path(sys.argv[1])
name = sys.argv[2] if len(sys.argv) > 2 else "dmasite"
if not re.fullmatch(r"[A-Za-z0-9_.-]+", name) or name in (".", ".."):
    raise ValueError("Invalid repository name")
shutil.copytree(root / "demo", output, ignore=shutil.ignore_patterns("README.md", "before", "compare"))
# Include dynamic JS templates and CSS URLs, leaving external domains intact.
route = re.compile(r"""(?:(?<=["'`(])|(?<=&quot;))/(?=edison-|img/|pages/|brand/|video/|js/|[a-z]+\.css)""")
for path in output.rglob("*"):
    if path.suffix in {".html", ".css", ".js"}:
        text = route.sub("/" + name + "/", path.read_text(encoding="utf8"))
        if path.suffix == ".html":
            text = text.replace("<head>", '<head><meta name="robots" content="noindex,nofollow">', 1)
        path.write_text(text, encoding="utf8")
(output / ".nojekyll").touch()
