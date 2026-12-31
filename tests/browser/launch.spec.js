import {test,expect} from '@playwright/test';
const api='http://127.0.0.1:8080';
test.beforeEach(async({page})=>{
 await page.route(api+'/api/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname;
  const headers={'access-control-allow-origin':'http://127.0.0.1:4173','access-control-allow-methods':'GET, POST, OPTIONS','access-control-allow-headers':'Content-Type, Authorization'};
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  if(path==='/api/content')return route.fulfill({json:{content:null},headers});
  if(path==='/api/assistant/status')return route.fulfill({json:{aiAvailable:false},headers});
  if(path==='/api/assistant')return route.fulfill({json:{answer:'Example published pricing answer.',mode:'knowledge',sources:[{route:'#/pricing'}]},headers});
  if(path==='/api/enquiries'&&req.method()==='POST'){
   const body=req.postDataJSON();
   expect(body.businessName).toBe('Browser test business');
   expect(body.message).toContain('Essential care');
   return route.fulfill({status:201,json:{id:1},headers});
  }
  if(path==='/api/admin/login'||path==='/api/customer/login')return route.fulfill({status:401,json:{message:'Invalid credentials.'},headers});
  return route.fulfill({status:404,json:{message:'Unexpected mocked endpoint'},headers});
 });
});
test('marketing routes render and the legacy admin link is preserved',async({page})=>{
 for(const path of ['/','/services','/portfolio','/pricing','/about','/contact','/website-development-guntur','/restaurant-website-development','/ecommerce-website-development','/maintenance','/service-policy']){
  await page.goto(path);await expect(page.locator('main h1')).toBeVisible();
 }
 await page.goto('/#/admin');await expect(page).toHaveURL(/\/admin$/);await expect(page.getByRole('heading',{name:'Admin login'})).toBeVisible();
 await page.goto('/customer');await expect(page.getByRole('heading',{name:'Customer login'})).toBeVisible();
 await page.getByRole('button',{name:'Have an activation code?'}).click();
 await expect(page.getByLabel('Activation code')).toBeVisible();
});
test('maintenance enquiry prefill and submission use mocked API',async({page})=>{
 await page.goto('/maintenance');
 await page.getByRole('link',{name:/Discuss care plan/}).first().click();
 await expect(page.getByLabel('Interested in')).toHaveValue('Essential care');
 await page.getByLabel('Your name').fill('Browser test');
 await page.getByLabel('Email',{exact:true}).fill('browser@example.test');
 await page.getByLabel('Business name').fill('Browser test business');
 await page.getByLabel('Project requirements').fill('Example request for a care plan.');
 await page.getByRole('checkbox').check();
 await page.getByRole('button',{name:/Request a quote/}).click();
 await expect(page.getByText('Thank you! Your enquiry has been received.')).toBeVisible();
});
test('assistant returns published answer and navigates to source',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:/Ask our assistant/}).click();
 await page.getByRole('button',{name:'What are your website prices?'}).click();
 await expect(page.getByText('Example published pricing answer.')).toBeVisible();
 await page.locator('.assistant-sources').getByRole('link',{name:/Pricing/}).click();
 await expect(page).toHaveURL(/\/pricing$/);
});
test('mobile menu scrolls to the selected home section',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 const toggle=page.getByRole('button',{name:'Menu',exact:true});
 await expect(toggle).toBeVisible();await toggle.click();
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Services',exact:true}).click();
 await expect(page).toHaveURL(/section=services/);
 await expect(page.locator('#services')).toBeFocused();
 await expect(toggle).toHaveAttribute('aria-expanded','false');
});
test('homepage and portfolio group the six advertised websites',async({page})=>{
 for(const path of ['/','/portfolio']){
  await page.goto(path);
  const business=page.getByRole('region',{name:'Business Websites',exact:true});
  const personal=page.getByRole('region',{name:'Personal Branding & Portfolios',exact:true});
  await expect(business.locator('article')).toHaveCount(3);
  await expect(personal.locator('article')).toHaveCount(3);
  for(const [section,domains] of [[business,['owntag.in','ownmymedicine.in','portfoliocv.in']],[personal,['vajrabilash.in','revathiyeduri.in','teamjayadeepika.com']]]){
   const actual=await section.locator('.project-info a').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
   expect(actual).toEqual(domains.map(domain=>'https://'+domain));
  }
 }
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await expect(page.getByRole('region',{name:'Personal Branding & Portfolios',exact:true})).toBeVisible();
 expect(await page.locator('body').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBeTruthy();
});

test('New Year wishes appear below header only during the IST window and disappear on an open page',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.clock.install({time:new Date('2027-01-01T18:28:00Z')});
 await page.goto('/');
 const greeting=page.getByRole('region',{name:'Happy New Year 2027!'});
 await expect(greeting).toBeVisible();
 await expect(greeting.getByText('With warm wishes from Team ADWebTechSolutions')).toBeVisible();
 await expect(page.locator('main').locator('section').first()).toHaveClass('adw-new-year-wish');
 expect(await page.locator('body').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBeTruthy();
 await page.clock.fastForward(61000);
 await expect(greeting).toHaveCount(0);
 await expect(page.locator('#home h1')).toBeVisible();
 await page.reload();
 await expect(greeting).toHaveCount(0);
});
test('New Year greeting is absent before start and from other routes',async({page})=>{
 await page.clock.setFixedTime(new Date('2026-12-31T18:29:59Z'));
 await page.goto('/');
 await expect(page.getByRole('region',{name:'Happy New Year 2027!'})).toHaveCount(0);
 await page.clock.setFixedTime(new Date('2027-01-01T06:00:00Z'));
 await page.goto('/portfolio');
 await expect(page.getByRole('region',{name:'Happy New Year 2027!'})).toHaveCount(0);
});
