import {test,expect} from '@playwright/test';
const headers={'access-control-allow-origin':'*','access-control-allow-headers':'content-type,authorization','access-control-allow-methods':'GET,POST,OPTIONS'};
const lead={id:42,name:'Test Contact',email:'lead@example.test',businessName:'Test Store',message:'Website',createdAt:'2026-12-18T10:00:00Z',status:'NEW',notes:'',phone:'+919876543210'};
const client={id:81,businessName:'Test Store',contactName:'Test Contact',email:lead.email};
async function setup(page,matches){
 let submitted=[];
 await page.route('**/api/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname;
  if(req.method()==='OPTIONS')return route.fulfill({status:204,headers});
  let json={};
  if(path==='/api/admin/login')json={token:'fixture-token',expiresIn:1800};
  else if(path==='/api/admin/overview')json={total:1,counts:{NEW:1},recent:[lead]};
  else if(path==='/api/admin/enquiries/new-count')json={count:1};
  else if(path==='/api/admin/enquiries/42/client-link'){
    if(req.method()==='POST'){submitted.push(req.postDataJSON());json=client;}
    else json={linked:null,matches};
  }else return route.fulfill({status:503,headers,json:{message:'Not required'}});
  return route.fulfill({status:200,headers,json});
 });
 await page.goto('/admin');
 await page.getByLabel('Email or username').fill('fixture-owner');
 await page.getByLabel('Password').fill('fixture-password');
 await page.getByRole('button',{name:/Sign in/}).click();
 await page.getByRole('button',{name:'View / edit'}).click();
 await page.getByRole('button',{name:'Review client link'}).click();
 return submitted;
}
test('owner explicitly creates a client from an unmatched lead',async({page})=>{
 const submitted=await setup(page,[]);
 const panel=page.getByRole('region',{name:'Lead to client'});
 await expect(panel.getByText('No existing client matches', {exact:false})).toBeVisible();
 expect(submitted).toHaveLength(0);
 await panel.getByRole('button',{name:'Create and link client'}).click();
 await expect(panel.getByRole('status')).toContainText('Linked to client #81');
 expect(submitted).toEqual([{createNew:true}]);
});
test('owner explicitly selects a matching client instead of creating a duplicate',async({page})=>{
 const submitted=await setup(page,[client]);
 const panel=page.getByRole('region',{name:'Lead to client'});
 await expect(panel.getByRole('button',{name:'Link selected client'})).toBeDisabled();
 await expect(panel.getByRole('button',{name:'Create and link client'})).toHaveCount(0);
 await panel.getByLabel('Matching client').selectOption('81');
 await panel.getByRole('button',{name:'Link selected client'}).click();
 await expect(panel.getByRole('status')).toContainText('Linked to client #81');
 expect(submitted).toEqual([{clientId:81}]);
});
