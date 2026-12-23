from playwright.sync_api import sync_playwright
import os
BASE=os.environ.get('PORTFOLIO_URL','http://localhost:8914')
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/tmp/chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader'])
 page=browser.new_page(viewport={'width':1280,'height':800},device_scale_factor=1)
 errors=[];logs=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('console',lambda msg:logs.append(msg.text) if msg.type=='error' else None)
 page.goto(BASE,wait_until='networkidle');page.wait_for_timeout(2300)
 page.locator('canvas[data-rendering="webgl"]').wait_for(timeout=20000)
 assert page.locator('img').count()==0
 page.wait_for_timeout(2000)
 canvas=page.locator('canvas')
 frames=canvas.get_attribute('data-frames');page.screenshot(path='/tmp/pfv2-0.png')
 print('webgl',canvas.get_attribute('data-rendering'),'frames',frames,flush=True)
 for i,nav in enumerate(['Engine','Worlds','Next'],1):
  page.get_by_role('navigation').get_by_text(nav,exact=False).click()
  page.wait_for_timeout(2700)
  assert page.locator('.scene-'+str(i)).is_visible()
  page.screenshot(path='/tmp/pfv2-'+str(i)+'.png')
  if i==1:
   page.get_by_role('button',name='React / Next.js',exact=True).click()
   assert page.get_by_role('status').is_visible()
  if i==2:
   for j in range(4):
    page.locator('.project-grid button').nth(j).click()
    assert page.locator('dialog').is_visible()
    page.keyboard.press('Escape')
  if i==3:
   with page.expect_download() as d:page.locator('a[download]').click()
   assert d.value.suggested_filename.endswith('.pdf')
   page.get_by_role('button',name='Enable ambient audio').click()
   assert page.get_by_role('button',name='Mute ambient audio').is_visible()
   page.get_by_role('button',name='WhatsApp / Contact options').click()
   assert page.get_by_text('Message on Instagram').is_visible()
  print('chapter',i,'frames',canvas.get_attribute('data-frames'),flush=True)
 page.get_by_role('button',name='Top ↑',exact=True).click();page.wait_for_timeout(2200)
 assert page.locator('.scene-0').is_visible()
 page.get_by_role('button',name='Auto story').click();assert page.get_by_role('button',name='Pause').is_visible()
 page.get_by_role('button',name='Pause').click()
 print('desktop errors',errors,'console errors',logs,flush=True)
 assert not errors and not any('Shader Error' in e or 'ERROR: 0:' in e for e in logs)
 page.close()
 mob=browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
 mob.goto(BASE,wait_until='networkidle');mob.wait_for_timeout(3300);mob.locator('canvas[data-rendering="webgl"]').wait_for(timeout=20000)
 assert mob.evaluate('document.documentElement.scrollWidth<=window.innerWidth+1')
 mob.screenshot(path='/tmp/pfv2-mobile.png')
 mob.get_by_role('navigation').get_by_text('Worlds',exact=False).click();mob.wait_for_timeout(2700)
 mob.get_by_role('button',name='Open Fabiia London case study').click();assert mob.locator('dialog').is_visible()
 mob.keyboard.press('Escape')
 mob.screenshot(path='/tmp/pfv2-mobile-worlds.png')
 print('desktop and mobile WebGL, all chapters, case studies, resume, controls verified',flush=True)
 browser.close()
