import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'out'
ROUTES = 45
PROBLEMS = 5
REMOTE_ASSET = re.compile(r'''<(?:script|link|img|source|video|iframe)[^>]*(?:src|href)=["']https?://|url\(["']?https?://|@import\s+["']?https?://''')
MOVED = {'about': '/studio/', 'projects': '/work/'}
POSITION = 'businesses that make and move physical things'
TOLD_ONCE = {'trained as a mechanical engineer': '/studio/', 'read-only access for twenty minutes': '/contact/', 'retainer': '/capabilities/'}
TECHNICAL = re.compile(r'canonical|lineage|telemetry|perimeter|deterministic|scada|test suite|compute', re.I)
SYMPTOMS = ['automation', 'integration', 'data', 'ai', 'advisory']
SECTOR_ORDER = ['manufacturing', 'retail', 'automotive', 'mining']
ELECTRICITY = '/industries/electricity-distribution/'


def built(route):
    page = OUT / route.strip('/') / 'index.html'
    return re.sub(r'<script.*?</script>', '', page.read_text(), flags=re.S) if page.exists() else ''


def positioning():
    found = []
    home, studio, industries, capabilities = (built(r) for r in ('/', '/studio/', '/industries/', '/capabilities/'))
    title = re.search(r'<title>(.*?)</title>', home).group(1)
    for place, text in {'home title': title, 'home hero': home.split('class="band')[0].split('</title>')[-1].split('<main')[-1], 'studio': studio.split('<main')[-1], 'industries': industries.split('<main')[-1]}.items():
        if POSITION not in text:
            found.append(f'{place} does not say "{POSITION}"')
    for heading in re.findall(r'<h[1-6][^>]*>(.*?)</h[1-6]>', home, re.S):
        if TECHNICAL.search(heading):
            found.append(f'home heading uses a technical term: {heading}')
    if 'electricity distribution' in home.lower() or ELECTRICITY in home:
        found.append('home mentions electricity distribution')
    if next(iter(re.findall(r'href="/work/([a-z-]+)/"', home)), '') != 'quote-to-order':
        found.append('the first case on home is not quote-to-order')
    if next(iter(re.findall(r'class="cell" href="/work/([a-z-]+)/"', built('/work/'))), '') != 'quote-to-order':
        found.append('the first case on work is not quote-to-order')
    for place, text in {'home': home, 'work': built('/work/'), 'the quote-to-order case': built('/work/quote-to-order/')}.items():
        if 'Alfab' not in text.split('<main')[-1]:
            found.append(f'{place} does not name Alfab')
    if re.findall(r'href="/capabilities/#([a-z]+)"><h3', home) != SYMPTOMS:
        found.append(f'home does not list the capabilities {SYMPTOMS}')
    rows = re.findall(r'<div id="([a-z]+)" class="row">', capabilities)
    if rows != SYMPTOMS:
        found.append(f'capabilities lists {rows}, want {SYMPTOMS}')
    if 'id="architecture"' not in capabilities.split('id="integration"')[-1].split('id="data"')[0]:
        found.append('#architecture does not land on #integration')
    if re.findall(r'<div id="([a-z]+)" class="row">', industries) != SECTOR_ORDER:
        found.append(f'industries does not list {SECTOR_ORDER} in order')
    for page in (industries, studio):
        if ELECTRICITY in page.split('</header>')[0] or ELECTRICITY not in page.split('<footer')[-1]:
            found.append('electricity distribution belongs in the footer and not in the menu')
    if ELECTRICITY not in industries.split('<main')[-1].split('</main>')[0]:
        found.append('industries does not link to electricity distribution')
    return found


PRICE = 'A first job for a small business costs between $1,500 and $5,000 plus GST, and you get the exact price before I start.'
PROMISE = 'If something I built turns out to be wrong in the 30 days after I finish, I fix it for free.'
ALFAB_QUOTE = 'We have an aging out workforce that has a lot of processes in their heads, now I can be sure the costing and business continues even after they leave'


def repeats():
    found = []
    pages = {r: built(r).split('<main')[-1].split('</main>')[0].lower() for r in ('/studio/', '/contact/', '/capabilities/', '/industries/')}
    for phrase, owner in TOLD_ONCE.items():
        told = [r for r, text in pages.items() if phrase in text]
        if told != [owner]:
            found.append(f'"{phrase}" is told on {told}, want only {owner}')
    cases = re.findall(r'href="/work/([a-z-]+)/"', built('/').split('<main')[-1].split('</main>')[0])
    kept = pages['/studio/'].split('not around?')[-1].split('<h2')[0].count('<h3')
    if kept != 3:
        found.append(f'studio gives {kept} answers to "What if you’re not around?", want 3')
    results = re.findall(r'<a class="cell" href="/work/[a-z-]+/"><p class="num">', built('/').split('What I’ve built')[0])
    if len(results) != 3:
        found.append(f'home shows {len(results)} results above the selected work, want 3 that link to their cases')
    background = pages['/studio/'].split('mechanical engineer first')[-1].split('<h2')[0]
    if not all(sector in background for sector in ('alfab', 'distributor', 'miner')):
        found.append('studio does not say what was delivered for alfab, a distributor and a miner')
    for r in ('/', '/work/quote-to-order/'):
        text = re.sub(r'<!-- -->', '', built(r).split('<main')[-1].split('</main>')[0])
        for words in (ALFAB_QUOTE, 'Nick Maddison, Managing Director', 'about two weeks'):
            if words not in text:
                found.append(f'{r} does not say "{words}"')
    for r in ('/', '/capabilities/'):
        if PROMISE not in built(r):
            found.append(f'{r} does not say "{PROMISE}"')
    asked = built('/capabilities/').split('any good at this?')[-1].split('<h2')[0].count('<h3')
    if asked != 4:
        found.append(f'capabilities gives a buyer {asked} questions to ask, want 4')
    for r in ('/contact/', '/capabilities/'):
        if PRICE not in built(r):
            found.append(f'{r} does not say "{PRICE}"')
    for r, words in {'/contact/': 'href="tel:+61413414869"', '/studio/': 'href="https://www.linkedin.com/in/williammarzella/"'}.items():
        if words not in built(r):
            found.append(f'{r} lacks {words}')
    if len(cases) != len(set(cases)):
        found.append(f'home shows a case twice: {cases}')
    return found


def findable():
    found = []
    sitemap = (OUT / 'sitemap.xml').read_text() if (OUT / 'sitemap.xml').exists() else ''
    listed = set(re.findall(r'<loc>https://motis\.group(/[^<]*)</loc>', sitemap))
    linked = {r for page in OUT.rglob('index.html') for r in re.findall(r'href="(/(?:[a-z-]+/)*)"', page.read_text())}
    if not listed or listed != linked:
        found.append(f'the sitemap and the links between pages differ on {sorted(listed ^ linked)}')
    robots = (OUT / 'robots.txt').read_text() if (OUT / 'robots.txt').exists() else ''
    if 'Sitemap: https://motis.group/sitemap.xml' not in robots:
        found.append('robots.txt does not point to the sitemap')
    lost = (OUT / '404.html').read_text()
    for link in ('/', '/work/', '/contact/', '/start/'):
        if f'href="{link}"' not in lost:
            found.append(f'the "page not found" screen has no link to {link}')
    if '<title>Page not found | Stygian Consulting</title>' not in lost:
        found.append('the "page not found" screen has the wrong title')
    for r in sorted(linked):
        image = re.search(r'property="og:image" content="https://motis\.group/([^"?]+)', built(r))
        if not image or not (OUT / image[1]).exists():
            found.append(f'{r} has no picture for a shared link')
    return found


def failures():
    found = []
    pages = sorted(p for p in OUT.rglob('index.html') if p.parts[len(OUT.parts)] not in {'404', '_not-found'})
    if len(pages) != ROUTES:
        found.append(f'{len(pages)} built routes, want {ROUTES}')
    for page in pages:
        html = page.read_text()
        name = page.relative_to(OUT)
        if re.search('[—⊹]', re.sub(r'<script.*?</script>', '', html, flags=re.S)):
            found.append(f'{name} prints an em dash or a stray mark')
        if name.parts[0] == 'work' and len(name.parts) == 3 and not re.search(r'<dt class="label">Capabilities</dt><dd>(?:(?!</dd>).)*href="/capabilities/#', html):
            found.append(f'{name} does not link its capabilities')
        shown = re.sub(r'<script.*?</script>|(?:href|content)="(?:https?://|mailto:)[^"]*"', '', html, flags=re.S)
        if re.search(r'motis(?![.-]group)', shown, re.I):
            found.append(f'{name} still says Motis')
        if 'twenty minutes' in shown and not re.search(r'small business[^<]*(?:<[^>]*>)*[^<]*free', shown):
            found.append(f'{name} offers the first look without saying that it is free for a small business')
        if html.count('src="/images/logo.png"') != 2 or 'Stygian Consulting</title>' not in html and 'Stygian Consulting: ' not in html:
            found.append(f'{name} lacks the name in its title or the logo in its header and footer')
        if set(re.findall(r'[\w.]+@motis\.group', html)) - {'automation@motis.group'}:
            found.append(f'{name} gives an address other than automation@motis.group')
        if REMOTE_ASSET.search(html):
            found.append(f'{name} loads a remote asset')
        for src in re.findall(r'<img[^>]*src="([^"]*)"', html):
            if not src.startswith('/images/') or not (OUT / src.lstrip('/')).exists():
                found.append(f'{name} shows {src}: images are files in public/images/')
        for figure in re.findall(r'<figure class="plate.*?</figure>', html, re.S):
            if not re.search(r'<figcaption>[^<]*, (?:about )?\d{4}</figcaption>|<figcaption>[^<]*century</figcaption>', figure):
                found.append(f'{name} shows a painting without its title, painter and date')
        for route, anchor in re.findall(r'href="(/[a-z/-]*)#([a-z-]+)"', html):
            if f'id="{anchor}"' not in built(route):
                found.append(f'{name} links to {route}#{anchor}, which does not exist')
        if len(re.findall(r'<h1', html)) > 1:
            found.append(f'{name} has more than one h1')
        if re.search(r'class="label"><b>\d+(?:<!-- -->)? / |<b>Fig\. ', html):
            found.append(f'{name} numbers a label or figure that is not a step')
    for css in OUT.rglob('*.css'):
        if REMOTE_ASSET.search(css.read_text()):
            found.append(f'{css.relative_to(OUT)} loads a remote asset')
    start = (OUT / 'start/index.html').read_text() if (OUT / 'start/index.html').exists() else ''
    if len(re.findall(r'type="radio"', start)) != 16 or 'Answer all three to continue' not in start:
        found.append('start/ does not render 16 radio options and the disabled continue button')
    answers = {p.parent.relative_to(OUT / 'start'): p.read_text() for p in (OUT / 'start').glob('*/*/index.html')}
    named = {re.search(r'<h1[^>]*>(.*?)</h1>', html).group(1) for route, html in answers.items() if route.parts[0] != 'not-sure'}
    if len(named) != PROBLEMS:
        found.append(f'the quiz answers name {len(named)} problems, want {PROBLEMS}')
    for route, html in answers.items():
        if route.parts[0] == 'not-sure' and any(problem not in html for problem in named):
            found.append(f'start/{route} does not list every problem')
    for old, new in MOVED.items():
        stub = (OUT / old / 'index.html').read_text() if (OUT / old / 'index.html').exists() else ''
        if f'url={new}' not in stub:
            found.append(f'{old}/ does not redirect to {new}')
    work = (ROOT / 'site/work.ts').read_text()
    listed = set(re.findall(r"sector: '([A-Za-z]+)'", work))
    declared = set(re.findall(r"'([A-Za-z]+)'", re.search(r'SECTORS = \[([^\]]*)\]', work).group(1)))
    credited = set(re.findall(r"^  '?([a-z-]+)'?: '", (ROOT / 'site/Plate.tsx').read_text(), re.M))
    pictures = {p.stem for p in (ROOT / 'public/images').glob('*.webp')}
    if credited != pictures:
        found.append(f'paintings and credits do not match: {sorted(credited ^ pictures)}')
    if declared - listed:
        found.append(f'sectors listed without a case: {sorted(declared - listed)}')
    industries = built('/industries/').split('<main')[-1].split('</main>')[0]
    for slug in re.findall(r"slug: '([a-z-]+)'", work):
        if f'href="/work/{slug}/"' not in industries:
            found.append(f'industries does not link to the {slug} case')
        if not re.search(rf'class="plate work-{slug}"', built(f'/work/{slug}/')):
            found.append(f'work/{slug}/ has no painting')
    return found + positioning() + repeats() + findable()


if __name__ == '__main__':
    problems = failures()
    for p in problems:
        print('FAILED', p)
    print(f'{len(problems)} failures')
    sys.exit(1 if problems else 0)
