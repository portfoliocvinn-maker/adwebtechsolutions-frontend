import React from 'react';
import {renderToString} from 'react-dom/server';
import App from './App.jsx';
import {defaultContent,readContent} from './siteContent.js';
import {staticRoutes,publicRoutes,siteOrigin,seoFor,structuredData} from './seo.js';
export {staticRoutes,publicRoutes,siteOrigin,seoFor,structuredData};
export async function loadSnapshot(){
 const api=import.meta.env.VITE_API_URL;
 if(process.env.VERCEL_ENV!=='production'||!api)return defaultContent;
 try{
  const u=new URL(api);
  if(u.protocol!=='https:'||u.username||u.password)throw Error('Invalid public API URL');
  return await readContent(api.replace(/\/$/,''),AbortSignal.timeout(6000));
 }catch{console.warn('Published CMS snapshot unavailable; using initial catalogue for static HTML. Live site still loads current content.');return defaultContent;}
}
export function renderPage(path,content){
 if(path==='/admin'||path==='/customer')return '<main class="shell section"><h1>Private '+(path==='/admin'?'owner':'customer')+' login</h1><p>Enable JavaScript to sign in securely.</p><a href="/">Back to website</a></main>';
 const previous=globalThis.location;
 try{globalThis.location=new URL(path,siteOrigin);return renderToString(<App initialContent={content}/>);}
 finally{if(previous===undefined)delete globalThis.location;else globalThis.location=previous;}
}
