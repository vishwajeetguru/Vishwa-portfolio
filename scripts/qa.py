from playwright.sync_api import sync_playwright
from pathlib import Path
import os
BASE=os.environ.get('PORTFOLIO_URL','http://localhost:8080')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 desktop=browser.new_page(viewport={'width':1440,'height':900},device_scale_factor=1)
 errors=[];bad=[]
 desktop.on('pageerror',lambda e:errors.append(str(e)))
 desktop.on('response',lambda r: bad.append((r.status,r.url)) if r.status>=400 else None)
 desktop.goto(BASE,wait_until='networkidle');desktop.wait_for_timeout(2000)
 desktop.screenshot(path='/tmp/pf-canvas.png')
 for nav in ['Engine','Worlds','Next']:
  desktop.get_by_role('navigation').get_by_text(nav,exact=False).click()
  desktop.wait_for_timeout(1600)
  assert desktop.locator('.chapter.is-active').get_attribute('id')=='chapter-'+nav.lower()
  desktop.screenshot(path='/tmp/pf-'+nav.lower()+'.png')
  if nav=='Engine':
   desktop.get_by_role('button',name='React / Next.js',exact=True).click()
   assert desktop.get_by_role('status').is_visible()
  if nav=='Worlds':
   for i in range(4):
    desktop.locator('.chapter.is-active .project-hotspot').nth(i).click()
    assert desktop.locator('dialog').is_visible()
    desktop.keyboard.press('Escape')
    assert not desktop.locator('dialog').is_visible()
  if nav=='Next':
   assert desktop.get_by_text('DOWNLOAD RESUME').first.is_visible()
   with desktop.expect_download() as d:desktop.locator('.chapter.is-active a[download]').click()
   assert d.value.suggested_filename.endswith('.pdf')
   desktop.locator('.chapter.is-active .waveform').click();assert desktop.locator('.chapter.is-active .waveform').get_attribute('aria-pressed')=='true'
   desktop.locator('.chapter.is-active .waveform').click()
   desktop.get_by_role('button',name='WhatsApp Direct',exact=False).click()
   assert desktop.get_by_text('Message on Instagram').is_visible()
 desktop.locator('.chapter.is-active .scroll-cue').click();desktop.wait_for_timeout(1600)
 assert desktop.locator('.chapter.is-active').get_attribute('id')=='chapter-canvas'
 for width,height in [(390,844),(360,800),(844,390)]:
  page=browser.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce')
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(BASE,wait_until='networkidle');page.wait_for_timeout(500)
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1')
  page.screenshot(path=f'/tmp/pf-mobile-{width}.png',full_page=True)
  page.get_by_role('navigation').get_by_text('Worlds',exact=False).click();page.wait_for_timeout(400)
  page.get_by_role('button',name='Open Fabiia London case study').click()
  assert page.locator('dialog').is_visible();page.keyboard.press('Escape')
  assert not page.locator('dialog').is_visible()
  page.close()
 print('Desktop + 3 mobile viewports; four chapter navigation, 4 project dialogs, skill, PDF, audio, contact fallback verified')
 print('pageErrors',errors,'httpErrors',bad)
 assert not errors and not bad
 browser.close()
