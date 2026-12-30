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
        # Reconstruct the reported board before White D1 (formerly D9).
        black='C1 E1 F1 B2 D2 E2 E3 G3 B4 C4 D4 H4 F5 G5 A7 C7 D7 F7 G7 H7 B8 E8'.split()
        white='G1 C2 F2 B3 C3 D3 F3 E4 F4 G4 B5 H5 B6 C6 D6 E6 F6 G6 H6 B7 E7 D1'.split()
        assert page.locator('#grid text[x="20"]').all_text_contents()==list('123456789')
        for b,w in zip(black,white,strict=True):
            page.get_by_role('button',name=b,exact=True).tap()
            if w=='D1':
                assert page.locator('#stones g').count()==43
            page.get_by_role('button',name=w,exact=True).tap()
        assert page.locator('#stones g').count()==39
        assert 'ขาวกินได้ 5 เม็ด' in page.inner_text('#captures')
        for name in ('D2','E2','E3','E1','F1'):
            x=50+50*'ABCDEFGHJ'.index(name[0])
            y=50*int(name[1])
            assert not page.locator(f'#stones g[transform="translate({x} {y})"]').count()
        page.click('#undo')
        assert page.locator('#stones g').count()==43
        assert 'ขาวกินได้ 0 เม็ด' in page.inner_text('#captures')
        page.click('#redo')
        assert page.locator('#stones g').count()==39
        assert not errors
        page.reload()
        # White captures F4 at F3. Black may not immediately recapture.
        for point in 'F2 C4 C3 E4 E3 G4 G3 B5 B4 F5 D4 B6 C5 G6 C6 C7 D7 F7 F4 F3 F4'.split():
            page.get_by_role('button', name=point, exact=True).tap()
        assert page.inner_text('#notice')=='ติดกฎ Kō (劫; โค) ต้องเดินที่อื่นก่อนจับกินคืน'
        assert page.inner_text('#turn')=='ตาที่ 21 · ดำ'
        assert not errors
        page.tap('#pass')
        assert page.inner_text('#notice')=='ดำผ่าน'
        assert page.inner_text('#turn')=='ตาที่ 22 · ขาว'
        page.tap('#pass')
        assert page.inner_text('#turn')=='ตรวจคะแนน'
        assert page.is_disabled('#pass') and page.is_disabled('#resign')
        page.get_by_role('button',name='A1',exact=True).tap()
        assert page.inner_text('#turn')=='ตรวจคะแนน'
        page.tap('#undo')
        page.once('dialog',lambda d:d.dismiss())
        page.tap('#resign')
        assert page.inner_text('#turn')=='ตาที่ 22 · ขาว'
        page.once('dialog',lambda d:d.accept())
        page.tap('#resign')
        assert page.inner_text('#notice')=='ขาวยอมแพ้ · ดำชนะ'
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        assert not errors
        page.reload()
        assert page.input_value('#komi')=='5.5'
        for rule,default,margin in [('jp','5.5','5.5'),('cn','7.5','3.5')]:
            page.select_option('#rule',rule)
            assert page.input_value('#komi')==default
            for point in 'B1 D1 B2 D2 B3 D3 B4 D4 B5 D5 B6 D6 B7 D7 B8 A3 B9 A4'.split():
                page.get_by_role('button',name=point,exact=True).tap()
            assert page.is_disabled('#komi')
            page.tap('#pass')
            page.tap('#pass')
            page.get_by_role('button',name='A4',exact=True).tap()
            assert page.locator('#marks path').count()==2
            assert page.inner_text('#result')==f'ผลเบื้องต้น · ดำชนะ {margin} แต้ม'
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            page.tap('#resume')
            assert page.inner_text('#turn')=='ตาที่ 19 · ดำ'
            page.tap('#pass')
            page.tap('#pass')
            page.get_by_role('button',name='A3',exact=True).tap()
            page.tap('#finish')
            assert page.inner_text('#result')==f'ผลการแข่งขัน · ดำชนะ {margin} แต้ม'
            page.once('dialog',lambda d:d.accept())
            page.tap('#clearBoard')
        page.fill('#komi','1.5')
        page.tap('#pass')
        page.tap('#pass')
        assert page.inner_text('#result')=='ผลเบื้องต้น · ขาวชนะ 1.5 แต้ม'
        assert not errors
        assert page.is_hidden('#sekiMode')
        page.reload()
        for name in 'E1 H1 F1 J2 G1 D1 E2 D2 G2 E3 F3 F4 G3 G4 H3 H4 J3 J4 A9 B9'.split():
            page.get_by_role('button',name=name,exact=True).tap()
        page.tap('#pass')
        page.tap('#pass')
        page.tap('#sekiMode')
        for name in ['E1','H1','J2']:
            page.get_by_role('button',name=name,exact=True).tap()
        assert page.locator('.seki').count()==11
        assert page.locator('#marks rect').count()==0
        assert page.locator('#rows td').all_text_contents()==['0','0','0','0','0','0','5.5','5.5']
        assert page.evaluate('document.body.scrollWidth<=innerWidth')
        page.tap('#finish')
        assert page.is_hidden('#tools')
        assert page.locator('.seki').count()==11
        assert not errors
        page.reload()
        assert page.input_value('#mode')=='none'
        assert page.is_hidden('#clocks')
        page.clock.install()
        for kind in ['absolute','jp','ca','fischer']:
            page.select_option('#mode',kind)
            page.fill('#minutes','0' if kind in ('jp','ca') else '1')
            if kind in ('jp','ca'):
                page.fill('#period','20')
                page.fill('#quota','3')
            assert page.is_disabled('#pass')
            page.tap('#start')
            assert page.is_visible('#clocks')
            assert page.is_disabled('#mode')
            page.get_by_role('button',name='D4',exact=True).tap()
            assert page.is_disabled('#undo')
            assert page.locator('#clock1.running').count()==1
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            if kind=='absolute':
                page.clock.fast_forward(61000)
                assert page.inner_text('#notice')=='ขาวหมดเวลา · ดำชนะ'
                assert page.is_disabled('#pass')
            else:
                page.tap('#pass')
                page.tap('#pass')
                before=page.inner_text('#clocks')
                page.clock.fast_forward(180000)
                assert page.inner_text('#clocks')==before
                page.tap('#resume')
                assert page.locator('#clock1.running').count()==1
                page.clock.fast_forward(180000)
                assert page.inner_text('#notice')=='ขาวหมดเวลา · ดำชนะ'
            page.once('dialog',lambda d:d.accept())
            page.tap('#clearBoard')
        page.select_option('#mode','none')
        assert page.is_enabled('#pass')
        assert not errors
        languages={'th':'ผ่าน','ja':'パス','zh-Hans':'停一手','ko':'한 수 쉼','en':'Pass'}
        for code,label in languages.items():
            page.select_option('#language',code)
            assert page.inner_text('#pass')==label
            assert page.locator('html').get_attribute('lang')==code
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
        page.reload()
        assert page.input_value('#language')=='en'
        page.select_option('#mode','fischer')
        page.tap('#start')
        page.get_by_role('button',name='E5',exact=True).tap()
        page.clock.fast_forward(15000)
        page.select_option('#language','ja')
        assert page.inner_text('#turn')=='2手目 · 白番'
        assert page.inner_text('#time1').startswith('4:')
        assert page.locator('#stones g').count()==1
        page.get_by_role('button',name='E5',exact=True).tap()
        page.select_option('#language','zh-Hans')
        assert page.inner_text('#notice')=='此处已有棋子。'
        page.tap('#pass')
        page.tap('#pass')
        page.tap('#sekiMode')
        page.get_by_role('button',name='E5',exact=True).tap()
        for code in languages:
            page.select_option('#language',code)
            assert page.locator('.seki').count()==1
            assert page.locator('#rows td').all_text_contents()[-1]=='5.5'
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            assert 'undefined' not in page.inner_text('body')
        page.tap('#finish')
        page.select_option('#language','ko')
        assert page.inner_text('#result')=='대국 결과 · 백 5.5집 승'
        page.reload()
        assert page.input_value('#language')=='ko'
        page.once('dialog',lambda d:d.accept())
        page.tap('#resign')
        page.select_option('#language','en')
        assert page.inner_text('#notice')=='Black resigned · White wins'
        assert not errors
        base=Path(__file__).with_name('index.html').resolve().as_uri()
        for code,label in languages.items():
            short='zh' if code=='zh-Hans' else code
            page.goto(base+'?lang='+short)
            assert page.input_value('#language')==code
            assert page.inner_text('#pass')==label
        page.goto(base+'?lang=ja&fbclid=test')
        assert page.inner_text('#pass')=='パス'
        page.goto(base+'?lang=invalid')
        assert page.input_value('#language')=='en'
        assert not errors
    browser.close()
