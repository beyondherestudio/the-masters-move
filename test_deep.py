"""Exercise transitions between editing, history, timed play and SGF downloads."""
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch()
    for width in (360,1280):
        page=browser.new_page(viewport=dict(width=width,height=800))
        errors=[]
        page.on('pageerror',lambda error:errors.append(error))
        page.on('dialog',lambda dialog:dialog.accept())
        page.set_default_timeout(6000)
        page.clock.install()
        page.clock.pause_at(page.evaluate('new Date(Date.now()+3000).toISOString()'))
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri()+'?lang=th')
        def click(name):
            page.locator('#'+name).press('Enter')
        def play(point):
            page.get_by_role('button',name=point,exact=True).press('Enter')
        def save():
            with page.expect_download() as download:
                click('saveFile')
            return download.value.path().read_text()
        for point in ('A2','A1','B1'):
            play(point)
        click('undo')
        click('fork')
        play('C3')
        click('restore')
        assert page.is_enabled('#pass') and page.is_enabled('#redo')
        assert save().endswith(';B[ab];W[aa])')
        play('B1')
        assert page.is_disabled('#redo') and page.locator('#stones g').count()==2
        for raw in [b'(;SZ[9]PL[X])',b'(;SZ[9][19])',b'(;SZ[9]KM[0x10])']:
            page.set_input_files('#file',dict(name='invalid.sgf',mimeType='application/x-go-sgf',buffer=raw))
            page.wait_for_function("!document.querySelector('#openFile').disabled")
            assert page.inner_text('#fileError') and page.input_value('#moveNumber')=='3'
        assert save().endswith(';B[ab];W[aa];B[ba])')
        click('clearBoard')
        page.fill('#komi','1.5')
        click('resign')
        assert 'KM[1.5]RE[W+R]' in save()
        click('clearBoard')
        # A queued opponent must not play into an edited copy.
        page.select_option('#match','2')
        click('begin')
        play('E5')
        click('fork')
        page.clock.fast_forward(1000)
        assert page.input_value('#moveNumber')=='1'
        click('restore')
        page.clock.fast_forward(600)
        assert page.input_value('#moveNumber')=='2'
        click('clearBoard')
        page.select_option('#match','')
        page.select_option('#mode','absolute')
        page.fill('#minutes','1')
        click('start')
        play('D4')
        page.clock.fast_forward(59000)
        play('D4')  # Occupied. White must retain the clock.
        page.clock.fast_forward(1001)
        assert page.input_value('#moveNumber')=='1'
        assert page.is_disabled('#pass')
        assert 'RE[B+T];B[dd]' in save()
        assert not errors,errors
        page.close()
    browser.close()
