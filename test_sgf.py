from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch()
    for width in [360,1280]:
        page=browser.new_page(viewport=dict(width=width,height=800))
        page.set_default_timeout(4500)
        errors=[]
        page.on('pageerror',lambda e:errors.append(e))
        page.on('dialog',lambda d:d.accept())
        page.goto(Path(__file__).with_name('index.html').resolve().as_uri()+'?lang=en')
        def play(pos):
            page.get_by_role('button',name=pos,exact=True).click()
        def save():
            with page.expect_download() as d:
                page.click('#saveFile')
            return d.value.path().read_bytes()
        def load(data):
            page.set_input_files('#file',dict(name='example.sgf',mimeType='application/x-go-sgf',buffer=data))
            page.wait_for_function("!document.querySelector('#openFile').disabled")
        def go(n):
            page.fill('#moveNumber',str(n))
            page.click('#jumpOK')
        for pos in ['A2','A1','B1']:
            play(pos)
        page.click('#pass')
        page.click('#pass')
        page.click('#finish')
        data=save()
        assert b'RE[' in data and b';B[ab];W[aa];B[ba];W[];B[]' in data
        load(data)
        assert page.is_disabled('#pass') and save()==data
        go(2)
        page.click('#fork')
        play('E5')
        copy=save()
        assert b';B[ee]' in copy and b'RE[' not in copy
        page.click('#restore')
        assert save()==data
        page.click('#latest')
        assert page.locator('#stones g').count()==2
        load(copy)
        assert page.locator('#stones g').count()==3
        for bad in [b'(;SZ[19])',b'(;SZ[9];B[aa];W[aa])',b'not sgf']:
            load(bad)
            assert page.inner_text('#fileError') and save()==copy
        sample=br'(;SZ[9]RU[Chinese]KM[7.5]HA[2]AB[cc][gg];W[aa](;B[bb]C[x\]y])(;B[dd]))'
        load(sample)
        assert page.inner_text('#comment')=='x]y' and save()==sample
        assert page.input_value('#rule')=='cn' and page.input_value('#komi')=='7.5'
        for lang in ['th','ja','ko','zh-Hans','en']:
            page.select_option('#language',lang)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
        page.click('#fork')
        play('E5')
        edited=save()
        assert b';W[ee]' in edited and b'B[dd]' not in edited
        load(edited)
        assert page.locator('#stones g').count()==5
        assert not errors,errors
    browser.close()
