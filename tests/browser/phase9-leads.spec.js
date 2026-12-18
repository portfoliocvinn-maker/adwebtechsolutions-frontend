import {test,expect} from '@playwright/test';
const headers={'access-control-allow-origin':'*','access-control-allow-headers':'content-type,authorization','access-control-allow-methods':'GET,POST,OPTIONS'};
const lead={id:42,name:'Lead fixture',email:'lead@example.test',businessName:'Example Store',message:'New website',createdAt:'2026-01-01T00:00:00Z',status:'NEW',notes:'',followUpDate:null,phone:'+919876543210',preferredContact:'PHONE',businessCategory:'RETAIL',projectType:'NEW_WEBSITE',budgetRange:'FROM_5000_TO_10000',leadSource:'REFERRAL'};
test('quotation form sends validated structured lead fields',async({page})=>{
 let captured;
 await page.route('**/api/**',async route=>{
  const req=route.request();const path=new URL(req.url()).pathname;
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  if(path==='/api/enquiries'&&req.method()==='POST'){captured=req.postDataJSON();return route.fulfill({status:201,headers,json:{id:42}});}
  return route.fulfill({status:200,headers,json:{content:null}});
 });
 await page.goto('/contact?interest=Professional');
 await page.getByLabel('Your name').fill('Lead fixture');
 await page.getByLabel('Email',{exact:true}).fill('lead@example.test');
 await page.getByLabel('Business name').fill('Example Store');
 await page.getByLabel('Preferred contact').selectOption('PHONE');
 await page.getByLabel('Mobile number (required)').fill('+91 98765 43210');
 await page.getByLabel('Business category').selectOption('RETAIL');
 await page.getByLabel('Project type').selectOption('NEW_WEBSITE');
 await page.getByLabel('Estimated budget').selectOption('FROM_5000_TO_10000');
 await page.getByLabel('How did you hear about us?').selectOption('REFERRAL');
 await page.getByLabel('Project requirements').fill('New website');
 await page.getByRole('checkbox',{name:/I agree/}).check();
 await page.getByRole('button',{name:/Request a quote/}).click();
 await expect(page.getByRole('status')).toHaveText('Thank you! Your enquiry has been received.');
 expect(captured).toMatchObject({phone:'+919876543210',preferredContact:'PHONE',businessCategory:'RETAIL',projectType:'NEW_WEBSITE',budgetRange:'FROM_5000_TO_10000',leadSource:'REFERRAL',message:'Interested in: Professional\nNew website'});
});
test('owner sees new lead count, source filter and private details',async({page})=>{
 let source;
 await page.route('**/api/**',async route=>{
  const req=route.request();const url=new URL(req.url());
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  let json={};
  if(url.pathname==='/api/admin/login')json={token:'fixture-token',expiresIn:1800};
  else if(url.pathname==='/api/admin/overview')json={total:1,counts:{NEW:1},recent:[lead]};
  else if(url.pathname==='/api/admin/enquiries/new-count')json={count:1};
  else if(url.pathname==='/api/admin/enquiries'){source=url.searchParams.get('source');json={total:1,items:[lead],pages:1};}
  else return route.fulfill({status:503,headers,json:{message:'Fixture not required'}});
  return route.fulfill({status:200,headers,json});
 });
 await page.goto('/admin');
 await page.getByLabel('Email or username').fill('fixture-owner');
 await page.getByLabel('Password').fill('fixture-password');
 await page.getByRole('button',{name:/Sign in/}).click();
 await expect(page.locator('.lead-count')).toHaveText('1');
 await page.getByRole('button',{name:'Enquiries & leads',exact:true}).click();
 await page.getByLabel('Lead source').selectOption('REFERRAL');
 await expect.poll(()=>source).toBe('REFERRAL');
 await page.getByRole('button',{name:'View / edit'}).click();
 const detail=page.getByRole('region',{name:'Enquiry details'});
 await expect(detail.getByRole('link',{name:'+919876543210'})).toHaveAttribute('href','tel:+919876543210');
 await expect(detail.getByText('Referral',{exact:true})).toBeVisible();
 await expect(detail.getByText('₹5,000–₹10,000',{exact:true})).toBeVisible();
});
