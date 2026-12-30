from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height in [(360, 740), (1280, 850)]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True)
        errors = []
        page.on("pageerror", lambda e: errors.append(e))
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        assert page.locator('.hit').count() == 81
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        for pos in ['A9','E5','E5']:
            page.get_by_role('button', name=pos, exact=True).tap()
        assert page.locator('#stones g').count()==2
        assert page.locator('#turn').inner_text()=='ตาที่ 3 · ดำ'
        page.click('#undo')
        assert page.locator('#stones g').count()==1
        page.click('#redo')
        page.click('#undo')
        page.get_by_role('button', name='J1').press('Enter')
        assert page.is_disabled('#redo')
        assert page.locator('#stones [stroke]').count()==1
        page.once('dialog', lambda d: d.accept())
        page.click('#clearBoard')
        assert page.locator('#stones g').count()==0
        assert not errors
        print(width,'passed')
    browser.close()
