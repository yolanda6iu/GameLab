"""Generate complete Simplified Chinese pages from the current English HTML.

Run this file on its own to preserve manually maintained project pages. The main
site build also calls localize_site after generating its English pages. New prose
must be added to locales/zh-CN.json; missing translations fail before publishing.
Code, shader sources, identifiers and original media remain unchanged.
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urlunsplit
import html, json, posixpath, re

VOID = set('area base br col embed hr img input link meta param source track wbr'.split())
SKIP = set('script style pre code textarea'.split())
ATTR = re.compile(r'''(?P<name>[^\s=<>/]+)\s*=\s*(?P<q>["'])(?P<value>.*?)(?P=q)''', re.S)

def norm(value):
    return re.sub(r'\s+', ' ', html.unescape(value)).strip()

def relative(target, page):
    return posixpath.relpath(target, posixpath.dirname(page) or '.')

def chrome(source, page, chinese=False):
    # Idempotently replace only the language controls and language metadata.
    source = re.sub(r'\s*<a\b[^>]*class="language-switch"[^>]*>.*?</a>', '', source, flags=re.S)
    source = re.sub(r'\s*<link\b[^>]*data-language-alternate[^>]*>', '', source)
    source = re.sub(r'\s*<link\b[^>]*href="[^"]*assets/css/languages.css"[^>]*>', '', source)
    counterpart = relative(page if chinese else 'zh/' + page, ('zh/' if chinese else '') + page)
    lang, label, aria = ('en', 'English', 'Read this page in English') if chinese else ('zh-CN', '中文', '用中文阅读本页')
    switch = f'<a class="language-switch" href="{counterpart}" hreflang="{lang}" lang="{lang}" aria-label="{aria}">{label}</a>\n    '
    source, count = re.subn(r'(?=<button class="nav-toggle")', lambda _: switch, source, count=1)
    if count != 1:
        raise ValueError('Shared navigation missing: ' + page)
    current = ('zh/' if chinese else '') + page
    tags = '\n'.join(f'<link rel="alternate" hreflang="{l}" href="{relative(t, current)}" data-language-alternate>' for l,t in [('en',page),('zh-CN','zh/'+page)])
    css = relative('assets/css/languages.css', current)
    return source.replace('</head>', f'<link rel="stylesheet" href="{css}">\n{tags}\n</head>', 1)

class Translator(HTMLParser):
    def __init__(self, source, page, catalog, pages):
        super().__init__(convert_charrefs=True)
        self.source, self.page, self.catalog, self.pages = source, page, catalog, pages
        self.stack, self.edits, self.missing = [], [], set()
        self.lines = [0]
        self.lines.extend(m.end() for m in re.finditer('\n', source))

    def source_offset(self):
        line, column = self.getpos()
        return self.lines[line-1] + column

    def translate(self, value):
        key = norm(value)
        if key in self.catalog:
            return self.catalog[key]
        if re.search('[A-Za-z]', key):
            self.missing.add(key)
        return html.unescape(value)

    def url(self, value):
        u = urlsplit(html.unescape(value))
        if u.scheme or u.netloc or not u.path:
            return value
        target = posixpath.normpath(posixpath.join(posixpath.dirname(self.page), u.path)) if not u.path.startswith('/') else u.path.lstrip('/')
        if target in self.pages:
            target = 'zh/' + target
        path = relative(target, 'zh/' + self.page)
        return urlunsplit(('', '', path, u.query, u.fragment))

    def handle_starttag(self, tag, attrs):
        raw = self.get_starttag_text()
        attrdict = dict(attrs)
        def replace(m):
            k, v = m['name'].lower(), m['value']
            if k in {'alt','aria-label','placeholder','title','data-label'} or (tag=='meta' and k=='content' and (attrdict.get('name')=='description' or attrdict.get('property') in {'og:title','og:description'})):
                v = html.escape(self.translate(v), quote=True)
            elif k in {'href','src','poster','data-full','data-audio'}:
                v = html.escape(self.url(v), quote=True)
            elif tag=='html' and k=='lang':
                v = 'zh-CN'
            return f'{m["name"]}={m["q"]}{v}{m["q"]}'
        changed = ATTR.sub(replace, raw)
        if changed != raw:
            self.edits.append((self.source_offset(),self.source_offset()+len(raw),changed))
        if tag not in VOID:
            self.stack.append(tag)

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        if tag in self.stack:
            self.stack=self.stack[:len(self.stack)-1-self.stack[::-1].index(tag)]

    def handle_data(self, value):
        if (SKIP-{'code'}).intersection(self.stack) or not value.strip():
            return
        label = self.catalog.get('__code_labels__',{}).get(norm(value)) if 'code' in self.stack else None
        if 'code' in self.stack and label is None:
            return
        start = self.source_offset()
        end = self.source.find('<',start)
        if end < 0: end=len(self.source)
        raw = self.source[start:end]
        # Work on original spans so every tag, code block and entity is stable.
        if norm(raw) != norm(value):
            raise ValueError(f'Unexpected text boundary in {self.page}: {value[:80]}')
        if label is not None:
            self.edits.append((start,end,html.escape(label,quote=False)))
        elif self.source[max(0,start-30):start].endswith('TearFilm_<wbr>'):
            return  # These suffixes are shader node identifiers, not prose.
        elif norm(raw) in self.catalog:
            prefix = re.match(r'\s*',raw)[0]
            suffix = re.search(r'\s*$',raw)[0]
            self.edits.append((start,end,prefix+html.escape(self.translate(raw),quote=False)+suffix))
        elif re.search('[A-Za-z]',value):
            self.missing.add(norm(value))
        elif norm(value) in {'.',',',':',';',')',').','):','(',') / '}:
            self.edits.append((start,end,raw.translate(str.maketrans({'.':'。',',':'，',':':'：',';':'；',')':'）','(':'（'}))))

    def result(self):
        self.feed(self.source)
        if self.missing:
            raise ValueError(f'Missing Chinese translations in {self.page}: '+json.dumps(sorted(self.missing),ensure_ascii=False))
        result=self.source
        for start,end,value in sorted(self.edits,reverse=True):
            result=result[:start]+value+result[end:]
        # A few English sentence fragments require different word order in Chinese.
        if self.page=='projects/psAiToolkit.html':
            result=result.replace('<p class="lead">A <strong>Photoshop</strong>', '<p class="lead">一款 <strong>Photoshop</strong>')
        if self.page=='projects/noWayOut.html':
            result=result.replace('<p>A <strong>533', '<p>这段 <strong>533')
        if self.page=='projects/gravitas.html':
            result=result.replace("The Feeding</a>）。</li>","The Feeding</a>）方面的实践。</li>")
        if self.page=='projects/rhythmEcho.html':
            result=result.replace('(律界：众声的回环','（律界：众声的回环')
        return result

def localize_site(site, output=None, catalog_path=None):
    site=Path(site); output=Path(output or site)
    catalog=json.loads(Path(catalog_path or Path(__file__).parent/'locales/zh-CN.json').read_text(encoding='utf-8'))
    files=sorted([*site.glob('*.html'),*(site/'projects').glob('*.html')])
    pages={f.relative_to(site).as_posix() for f in files}
    rendered={}
    for file in files:
        page=file.relative_to(site).as_posix()
        source=file.read_text(encoding='utf-8')
        # Remove previously generated controls before translation.
        clean=re.sub(r'\s*<a\b[^>]*class="language-switch"[^>]*>.*?</a>', '', source, flags=re.S)
        translated=Translator(clean,page,catalog,pages).result()
        rendered[page]=chrome(source,page)
        rendered['zh/'+page]=chrome(translated,page,True)
    for name,content in rendered.items():
        path=output/name;path.parent.mkdir(parents=True,exist_ok=True)
        path.write_text(content,encoding='utf-8')
    print(f'Localized {len(files)} pages; English and Simplified Chinese counterparts linked.')

if __name__=='__main__':
    localize_site(Path(__file__).resolve().parent.parent)

