from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch()
    for width in (360,1280):
        page=browser.new_page(viewport=dict(width=width,height=800))
        page.set_default_timeout(6000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(e))
        page.on('dialog',lambda d:d.accept())
        page.clock.install()
        page.clock.pause_at(page.evaluate('new Date(Date.now()+3000).toISOString()'))
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri()+'?lang=th')
        def turn():
            return int(page.input_value('#moveNumber'))
        def click(key):
            page.locator('#'+key).evaluate('el=>el.click()')
        page.select_option('#match','2')
        for lang in ('ja','ko','zh-Hans','en','th'):
            page.select_option('#language',lang)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
        click('begin')
        page.get_by_role('button',name='E5',exact=True).press('Enter')
        page.get_by_role('button',name='D4',exact=True).press('Enter')
        assert turn()==1 and page.is_disabled('#pass')
        page.clock.fast_forward(300)
        page.select_option('#language','en')
        page.clock.fast_forward(250)
        page.select_option('#language','th')
        assert turn()==2 and page.is_enabled('#pass')
        click('undo')
        assert turn()==0
        click('redo')
        assert turn()==2
        click('pass')
        click('clearBoard')
        page.clock.fast_forward(1000)
        assert turn()==0
        page.select_option('#match','1')
        click('begin')
        page.clock.fast_forward(600)
        assert turn()==1 and page.is_disabled('#undo')
        click('resign')
        assert 'ขาวยอมแพ้' in page.inner_text('#notice')
        click('clearBoard')
        page.select_option('#match','watch')
        page.select_option('#mode','absolute')
        click('start')
        for i in range(300):
            page.clock.fast_forward(400)
            if page.is_visible('#summary'):
                break
        assert page.is_visible('#summary') and turn()>10
        click('finish')
        assert page.is_enabled('#saveFile') and page.is_enabled('#jumpOK')
        assert not errors,errors
    browser.close()
