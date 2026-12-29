"""Check the built Jekyll output using only Python's standard library."""
import sys, json, re
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from html.parser import HTMLParser
from xml.etree import ElementTree

root = Path(sys.argv[1] if len(sys.argv)>1 else "_site").resolve()
origin = "https://bobolinkbuilds.com"
legacy_redirects = {
    "catios/index.html": "https://eugenecatio.com/",
    "catio/index.html": "https://eugenecatio.com/",
    "catios/window-catios/index.html": "https://eugenecatio.com/window-catios/",
    "catios/patio-catios/index.html": "https://eugenecatio.com/patio-catios/",
    "catios/behavior-first-design/index.html": "https://eugenecatio.com/behavior-first-design/",
    "catios/projects/index.html": "https://eugenecatio.com/projects/",
    "catios/planning-and-cost/index.html": "https://eugenecatio.com/planning-and-cost/",
}
errors = []
pages = {}
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids=set(); self.links=[]; self.canon=[]; self.redirects=[]; self.schemas=[]; self.inschema=False; self.data=[]
    def handle_starttag(self, tag, attrs):
        d=dict(attrs)
        if d.get("id"): self.ids.add(d["id"])
        for key in ("href", "src"):
            if d.get(key): self.links.append(d[key])
        if d.get("srcset"):
            self.links.extend(x.strip().split()[0] for x in d["srcset"].split(","))
        if tag=="link" and d.get("rel")=="canonical": self.canon.append(d["href"])
        if tag=="meta" and d.get("http-equiv", "").lower()=="refresh":
            target=re.fullmatch(r"\s*0\s*;\s*url\s*=\s*(.+?)\s*", d.get("content", ""), re.I)
            self.redirects.append(target.group(1) if target else None)
        if tag=="script" and d.get("type")=="application/ld+json":
            self.inschema=True; self.data=[]
    def handle_data(self, data):
        if self.inschema: self.data.append(data)
    def handle_endtag(self, tag):
        if tag=="script" and self.inschema:
            self.schemas.append("".join(self.data)); self.inschema=False
if not root.is_dir():
    sys.exit(f"Build folder missing: {root}. Run Jekyll first.")
for p in root.rglob("*.html"):
    source=p.read_text()
    page=Page(); page.feed(source); pages[p]=page
    if re.search(r"\{\{|\{%|^---\s*$",source): errors.append(f"{p}: unrendered template")
    if len(page.canon)!=1: errors.append(f"{p}: expected exactly one canonical URL")
    relative=p.relative_to(root).as_posix()
    redirect=legacy_redirects.get(relative)
    expected_url=redirect or origin + "/" + relative.removesuffix("index.html")
    if page.canon and page.canon[0]!=expected_url: errors.append(f"{p}: incorrect canonical ({page.canon[0]})")
    if redirect:
        if page.redirects!=[redirect]: errors.append(f"{p}: invalid instant redirect {page.redirects}; expected {redirect}")
        if redirect not in page.links: errors.append(f"{p}: missing manual redirect link")
    elif page.redirects:
        errors.append(f"{p}: unexpected redirect")
    for s in page.schemas:
        try: json.loads(s)
        except ValueError as e: errors.append(f"{p}: invalid JSON-LD: {e}")
if not pages: errors.append("No built HTML pages found")
for path in legacy_redirects:
    if root/path not in pages: errors.append(f"Missing legacy catio redirect: {path}")
for p,page in pages.items():
    base=origin + "/" + p.relative_to(root).as_posix()
    for link in page.links:
        u=urlsplit(urljoin(base,link))
        if u.scheme not in ("http","https") or u.netloc!=urlsplit(origin).netloc: continue
        target=root/unquote(u.path).lstrip("/")
        if target.is_dir() or u.path.endswith("/"): target=target/"index.html"
        if not target.is_file(): errors.append(f"{p.relative_to(root)}: missing {link}")
        elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids:
            errors.append(f"{p.relative_to(root)}: missing anchor {link}")
try:
    xml=ElementTree.parse(root/"sitemap.xml")
    ns={"s":"http://www.sitemaps.org/schemas/sitemap/0.9"}
    listed={x.text for x in xml.findall("s:url/s:loc",ns)}
    expected={page.canon[0] for p,page in pages.items() if page.canon and p.relative_to(root).as_posix() not in legacy_redirects}
    if listed!=expected: errors.append(f"Sitemap mismatch: missing {expected-listed}, extra {listed-expected}")
except (OSError,ElementTree.ParseError) as e: errors.append(f"Invalid sitemap: {e}")
if errors:
    print("\n".join(errors)); sys.exit(1)
print(f"OK: {len(pages)} pages; internal links, assets, canonicals, legacy redirects, JSON-LD and sitemap checked.")
