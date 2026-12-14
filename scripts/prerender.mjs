import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {staticRoutes,publicRoutes,siteOrigin,seoFor,structuredData,loadSnapshot,renderPage} from '../.prerender/prerender.js';
const template=await readFile('dist/index.html','utf8');
const snapshot=await loadSnapshot();
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const token=process.env.GOOGLE_SITE_VERIFICATION||'';
if(token&&!/^[A-Za-z0-9_-]+$/.test(token))throw Error('GOOGLE_SITE_VERIFICATION must contain only the verification token.');
function html(path){
 const s=seoFor(path);
 const meta=[['name','description',s.description],['name','robots',s.indexable?'index, follow':'noindex, follow'],['property','og:type','website'],['property','og:title',s.title],['property','og:description',s.description],['property','og:url',s.canonical],['name','twitter:card','summary'],['name','twitter:title',s.title],['name','twitter:description',s.description]].map(([a,k,v])=>'<meta '+a+'="'+k+'" content="'+escape(v)+'">').join('');
 const json=path==='/'?'<script id="agency-schema" type="application/ld+json">'+JSON.stringify(structuredData()).replaceAll('<','\\u003c')+'</script>':'';
 const verification=path==='/'&&token?'<meta name="google-site-verification" content="'+escape(token)+'">':'';
 const head='<title>'+escape(s.title)+'</title>'+meta+'<link rel="canonical" href="'+escape(s.canonical)+'">'+verification+json;
 const cleaned=template.replace(/<title>[^<]*<\/title>/i,'').replace(/<meta\s+(?:name="description"|property="og:[^"]+")[^>]*>/gi,'');
 if(!cleaned.includes('<div id="root"></div>'))throw Error('Missing app root in build output.');
 return cleaned.replace('</head>',head+'</head>').replace('<div id="root"></div>',()=>'<div id="root">'+renderPage(path,snapshot)+'</div>');
}
for(const route of [...staticRoutes,'/404']){
 const file=route==='/'?'dist/index.html':join('dist',route.slice(1)+'.html');
 await mkdir(dirname(file),{recursive:true});
 const page=html(route);if(!page.includes('<h1')||!page.includes('rel="canonical"'))throw Error('Incomplete prerender: '+route);
 await writeFile(file,page);
}
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+publicRoutes.map(p=>'  <url><loc>'+escape(siteOrigin+p)+'</loc></url>').join('\n')+'\n</urlset>\n');
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+siteOrigin+'/sitemap.xml\n');
console.log('Generated '+staticRoutes.length+' static pages, 404, sitemap and robots.txt.');
