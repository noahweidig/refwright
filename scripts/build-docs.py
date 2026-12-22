"""Build the docs site in English plus every translation in docs-i18n/.

Each language is copied to .i18n/<lang> (English docs as the base, translated
pages on top) and built into site/<lang>. The changelog stays in English.
"""

import json
import pathlib
import re
import shutil
import subprocess
import sys

root = pathlib.Path(__file__).resolve().parent.parent
ENGLISH_ONLY = {"changelog.md"}
base = (root / "zensical.toml").read_text(encoding="utf-8")


def headings(text):
    """(line number, level, title) of every heading outside code fences."""
    out, fence = [], False
    for n, line in enumerate(text.split("\n")):
        if line.lstrip().startswith("```"):
            fence = not fence
        m = None if fence else re.match(r"(#{1,6}) (.+)", line)
        if m:
            out.append((n, len(m[1]), m[2]))
    return out


def slug(title):
    plain = re.sub(r"<[^>]+>|[`*_]|\{[^}]*\}", "", title)
    return re.sub(r"[-\s]+", "-", re.sub(r"[^\w\s-]", "", plain).strip().lower())


def anchored(english, translated, name):
    """Give translated headings the English ids, so #links keep working."""
    a, b = headings(english), headings(translated)
    if [h[1] for h in a] != [h[1] for h in b]:
        sys.exit(f"{name}: headings differ from the English page")
    lines = translated.split("\n")
    for (_, level, title), (n, _, _) in zip(a, b):
        if level > 1:
            lines[n] += f" {{ #{slug(title)} }}"
    return "\n".join(lines)


def build(config):
    subprocess.run(["zensical", "build", "-f", config], cwd=root, check=True)


shutil.rmtree(root / "site", ignore_errors=True)
build("zensical.toml")

for folder in sorted((root / "docs-i18n").iterdir()):
    if not folder.is_dir():
        continue
    lang = folder.name
    words = json.loads((folder / "strings.json").read_text(encoding="utf-8"))
    docs = root / ".i18n" / lang
    shutil.rmtree(docs, ignore_errors=True)
    shutil.copytree(root / "docs", docs)
    for page in sorted((root / "docs").glob("*.md")):
        if page.name in ENGLISH_ONLY:
            continue
        source = folder / page.name
        if not source.exists():
            sys.exit(f"{lang}: {page.name} is not translated")
        text = anchored(
            page.read_text(encoding="utf-8"),
            source.read_text(encoding="utf-8"),
            f"{lang}/{page.name}",
        )
        for en, local in words["tags"].items():
            text = re.sub(rf"(?m)^  - {en}$", f"  - {local}", text)
        (docs / page.name).write_text(text, encoding="utf-8")

    config = base
    for old, new in [
        ('docs_dir = "docs"', f'docs_dir = ".i18n/{lang}"'),
        ('site_dir = "site"', f'site_dir = "site/{lang}"'),
        ('github.io/refwright/"', f'github.io/refwright/{lang}/"'),
        ('language = "en"', f'language = "{lang}"'),
    ]:
        assert old in config, old
        config = config.replace(old, new)
    for en, local in words["nav"].items():
        assert f'{{ "{en}" = ' in config, en
        config = config.replace(f'{{ "{en}" = ', f'{{ "{local}" = ')
    config = re.sub(
        r"(?m)^tags_allowed = .*$",
        "tags_allowed = "
        + json.dumps(list(words["tags"].values()), ensure_ascii=False),
        config,
    )
    target = root / f"zensical.{lang}.toml"
    target.write_text(config, encoding="utf-8")
    try:
        build(target.name)
    finally:
        target.unlink()
