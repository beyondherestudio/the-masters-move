from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height in [(360, 740), (1280, 850)]:
        page = browser.new_page(viewport=dict(width=width, height=height), has_touch=True)
        page.set_default_timeout(5000)
        errors = []
        page.on("pageerror", lambda e: errors.append(e))
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri())
        def play(name):
            page.get_by_role('button', name=name, exact=True).tap()
        def jump(number):
            page.fill('#moveNumber',str(number))
            page.tap('#jumpOK')
        def stones():
            return page.locator('#stones g').count()
        for name in ['A2','A1','B1','J9']:
            play(name)
        assert stones()==3
        jump(2)
        assert stones()==2 and 'ดำกินได้ 0' in page.inner_text('#captures')
        assert page.inner_text('#turn')=='กำลังดูตาที่ 2 จาก 4'
        play('E5')
        assert stones()==2 and page.is_disabled('#pass')
        page.tap('#redo')
        assert stones()==2 and 'ดำกินได้ 1' in page.inner_text('#captures')
        page.fill('#moveNumber','0')
        page.press('#moveNumber','Enter')
        assert stones()==0
        for bad in ['','-1','2.5','5','abc']:
            jump(bad)
            assert page.inner_text('#jumpError') and stones()==0
        for code in ['en','ko','ja','zh-Hans','th']:
            page.select_option('#language',code)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
        page.tap('#latest')
        assert stones()==3 and page.is_enabled('#pass')
        page.tap('#pass')
        page.tap('#pass')
        page.tap('#finish')
        jump(5)
        assert page.inner_text('#notice')=='ดำผ่าน'
        jump(6)
        assert page.is_visible('#result')
        page.reload()
        page.select_option('#mode','absolute')
        page.tap('#start')
        play('C3')
        assert page.is_disabled('#jumpOK')
        page.once('dialog',lambda d:d.accept())
        page.tap('#resign')
        assert page.input_value('#moveNumber')=='1'
        jump(0)
        assert stones()==0
        page.tap('#latest')
        assert page.inner_text('#notice')=='ขาวยอมแพ้ · ดำชนะ'
        assert not errors
    browser.close()
