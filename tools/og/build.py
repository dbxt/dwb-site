#!/usr/bin/env python3
"""Render the 1200x630 social-share cards in public/assets/og/ from tools/og/card.html.

Needs Chromium and Pillow. Re-run after changing a card, then commit the JPEGs:  python3 tools/og/build.py
Screenshots are WebP in public/assets/, which Chromium reads but some social scrapers do not, hence the JPEG output.
"""
import pathlib, shutil, subprocess, sys, tempfile, urllib.parse
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
CARD = ROOT / 'tools' / 'og' / 'card.html'
OUT = ROOT / 'public' / 'assets' / 'og'
CHROME = shutil.which('chromium') or shutil.which('chromium-browser') or shutil.which('google-chrome')

CARDS = {
    'default':      dict(kicker='Engineering Leader', title='David Wayne Baxter', sub='Reliable platforms, and the teams that want to stay on them.', image='headshot-20260906-960.webp', portrait='1'),
    'about':        dict(kicker='About', title='Trust and respect beat panic and confusion', sub='How I lead, and what I do when I’m not.', image='headshot-20260906-960.webp', portrait='1'),
    'now':          dict(kicker='Now', title='What I’m doing this month', sub='Building, learning, the lab, and the rest of it.'),
    'ai':           dict(kicker='Work', title='Things I built, and what they got wrong first', sub='At work and on my own time, with the decisions behind them.', image='em-dashboard-board-light.webp'),
    'bug-manager':  dict(kicker='Work · Case study', title='Agentic bug management', sub='A ranked list a team can burn down.', image='bug-manager-find-light.webp'),
    'sprint-ledger': dict(kicker='Work · Case study', title='Sprint Ledger', sub='Who’s overloaded, who’s stuck, what’s waiting on review.', image='em-dashboard-board-light.webp'),
    'drop-shipping': dict(kicker='Work · Case study', title='My first AI business', sub='Nine AI agents, from request to live listing.', image='ai-dsa-workflow.webp'),
    'homepage':     dict(kicker='Work · Case study', title='A private dashboard configured with AI', sub='Live cards for every service in the lab.', image='ai-homepage-cards.webp'),
    'content-delivery': dict(kicker='Work · Case study', title='From 30–60 seconds to 30–60 milliseconds', sub='Replacing the service that carries a sportsbook’s client data.'),
    'ai-leadership': dict(kicker='Writing · Essay', title='AI doesn’t replace engineering management', sub='It changes what managers manage.'),
    'ai-trust':     dict(kicker='Writing · Essay', title='AI didn’t make us faster', sub='Trust is why.'),
    'retention':    dict(kicker='Writing · Essay', title='Six promotions, one departure', sub='What keeps engineers on a team.'),
    'ideas':        dict(kicker='Writing', title='Notes on leading engineers, and lately, agents', sub='One idea per essay, argued with something I actually saw.'),
    'fun':           dict(kicker='Fun', title='Things I do for fun', sub='Stories from outside the engineering org.', image='fun-card.webp'),
    'kindness-claus': dict(kicker='Fun · Story', title='The Kindness Claus', sub='A white beard, a panicked phone call, and a million lights.', image='fun-card.webp'),
    'engineering-lab': dict(kicker='Lab', title='The lab', sub='A hypervisor, a firewall, a service host, and tested restores.'),
}

def main():
    if not CHROME: sys.exit('chromium not found')
    OUT.mkdir(parents=True, exist_ok=True)
    for name, params in CARDS.items():
        png = pathlib.Path(tempfile.mkdtemp(dir=ROOT / 'tools' / 'og')) / f'{name}.png'
        url = CARD.as_uri() + '?' + urllib.parse.urlencode(params)
        subprocess.run([CHROME, '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
                        '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=4000',
                        f'--screenshot={png}', url], check=True, capture_output=True)
        Image.open(png).convert('RGB').save(OUT / f'og-{name}.jpg', 'JPEG', quality=86, optimize=True, progressive=True)
        shutil.rmtree(png.parent)
        print(f'og-{name}.jpg', (OUT / f'og-{name}.jpg').stat().st_size // 1024, 'KB')

if __name__ == '__main__':
    main()
