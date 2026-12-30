from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser=p.chromium.launch()
    for width in (360,1280):
        page=browser.new_page(viewport=dict(width=width,height=800),has_touch=True)
        page.set_default_timeout(5000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(e))
        page.goto((Path(__file__).parent/'dev/index.html').resolve().as_uri()+'?lang=th')
        page.tap('#school')
        page.wait_for_selector('#title')
        def tap(point):
            page.get_by_role('button',name=point,exact=True).tap()
        def score():
            return page.inner_text('#after b')
        for code in ['th','en','ko','ja','zh-Hans','th']:
            page.select_option('#language',code)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            assert 'undefined' not in page.inner_text('body')
        def check_turn(color,label):
            assert page.inner_text('#turn')==label
            assert page.get_attribute('#turn','data-stone')==color
            image=page.locator('#turn').evaluate("el=>getComputedStyle(el,'::before').backgroundImage")
            assert 'radial-gradient' in image
            assert ('rgb(89, 92, 93)' if color=='black' else 'rgb(255, 255, 255)') in image
        white=('white','ตาเดินของขาว')
        black=('black','ตาเดินของดำ')
        check_turn(*white)
        page.tap('#next')
        check_turn(*black)
        page.tap('#prev')
        page.tap('#exam')
        check_turn(*black)
        page.tap('#next')
        check_turn(*white)
        page.tap('#teach')
        check_turn(*white)
        baseline=score()
        tap('F2')
        assert page.is_disabled('#train')
        tap('A1')
        page.once('dialog',lambda d:d.dismiss())
        page.tap('#train')
        assert score()==baseline
        tap('G2')
        page.tap('#train')
        assert 'G2' in page.inner_text('#guess')
        trained=score()
        assert trained!=baseline
        page.tap('#undo')
        assert score()==baseline
        for i,point in enumerate(['G2','A2','A6','E5','D7','G9','E1','D6']):
            if i: page.tap('#next')
            tap(point)
            page.tap('#train')
        final=score()
        assert final=='9 / 12'
        assert '8 / 8' in page.inner_text('#lessonScore')
        page.tap('#findMistakes')
        def visible_ids():
            return page.locator('#numbers button').evaluate_all('buttons=>buttons.map(b=>Number(b.dataset.index)+1)')
        assert visible_ids()==[1,9,12]
        assert 'H7' in page.inner_text('#guess') and 'F5' in page.inner_text('#demo')
        assert page.locator('#facts td').all_text_contents()==['3','1','3','1','0','1']
        page.tap('#next')
        assert 'D6' in page.inner_text('#guess') and 'H4' in page.inner_text('#demo')
        assert page.locator('#facts td').all_text_contents()==['3','1','3','1','0','3']
        initial=page.locator('#stones circle').count()
        page.tap('#pupilMove')
        assert page.locator('#stones circle').count()==initial+1
        page.tap('#answerMove')
        assert page.locator('#stones circle').count()==initial-2
        page.tap('#numbers button[data-index="11"]')
        assert page.get_attribute('#original','aria-pressed')=='true'
        assert 'G7' in page.inner_text('#guess')
        assert '8 จาก 8' in page.inner_text('#history')
        for lang in ('ja','en','zh-Hans','ko','th'):
            page.select_option('#language',lang)
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            assert 'undefined' not in page.inner_text('body')
        page.tap('#next')
        assert 'H7' in page.inner_text('#guess')
        page.tap('#only')
        assert len(visible_ids())==12
        page.tap('#overview button[data-index="8"]')
        assert 'H4' in page.inner_text('#demo')
        for i in range(12):
            assert page.locator('.hit:visible').count()==0
            page.tap('#next')
        assert score()==final
        page.reload()
        assert score()==final
        page.tap('#exam')
        assert '8 จาก 8' in page.inner_text('#history')
        page.tap('#teach')
        page.tap('#storage')
        with page.expect_download() as download:
            page.tap('#save')
        data=download.value.path().read_bytes()
        page.once('dialog',lambda d:d.accept())
        page.tap('#reset')
        assert score()==baseline
        page.once('dialog',lambda d:d.accept())
        page.set_input_files('#file',dict(name='pupil.json',mimeType='application/json',buffer=data))
        page.wait_for_function("expected=>document.querySelector('#after b').textContent===expected",arg=final)
        page.set_input_files('#file',dict(name='wrong.json',mimeType='application/json',buffer=b'{}'))
        page.get_by_text('ไฟล์ไม่ตรงกับโมเดลนี้').wait_for()
        assert score()==final and not errors,errors
        page.close()
    browser.close()
