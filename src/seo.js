export const SITE_ORIGIN='https://adwebtechsolutions-frontend.vercel.app';
const origin=(value)=>{try{const u=new URL(value);if(u.protocol==='https:'&&u.origin===value)return value;}catch{}return SITE_ORIGIN;};
export const siteOrigin=origin(import.meta.env?.VITE_SITE_ORIGIN||SITE_ORIGIN);
const entries={
 '/':['Website Development in Guntur | ADWebTechSolutions','Professional website development in Guntur, Andhra Pradesh. Business websites, restaurant ordering websites, e-commerce catalogues and custom web applications.'],
 '/services':['Web Development Services | ADWebTechSolutions','Explore responsive business websites, custom web applications, website support and SEO services for local businesses.'],
 '/portfolio':['Website Portfolio & Interactive Demos | ADWebTechSolutions','Explore our web development projects and interactive website concepts for restaurants, stores and local businesses.'],
 '/pricing':['Website Development Packages & Pricing | ADWebTechSolutions','Explore website development packages for local businesses, restaurants and product catalogues. Request a personalised quotation.'],
 '/about':['About Our Guntur Web Development Studio | ADWebTechSolutions','Learn about ADWebTechSolutions, an independent web development studio in Guntur, Andhra Pradesh, and our design, build and support approach.'],
 '/contact':['Request a Website Quotation | ADWebTechSolutions','Contact ADWebTechSolutions in Guntur to discuss your business website, restaurant ordering site or custom web application.'],
 '/website-development-guntur':['Website Development in Guntur & Andhra Pradesh | ADWebTechSolutions','Responsive websites and digital solutions for businesses in Guntur, Vijayawada and Andhra Pradesh. Discuss your business needs and request a quote.'],
 '/restaurant-website-development':['Restaurant Website & Direct Food Ordering | ADWebTechSolutions','Branded websites for restaurants, hotels, messes and cloud kitchens with digital menus, cart and delivery or takeaway enquiry options.'],
 '/ecommerce-website-development':['E-commerce & Product Catalogue Websites | ADWebTechSolutions','Product catalogue and e-commerce website development for shops, manufacturers and wholesalers. Showcase products and receive retail and bulk enquiries.'],
 '/maintenance':['Website Maintenance & Support | ADWebTechSolutions','Explore ongoing website care, content updates and renewal support packages for local businesses.'],
 '/service-policy':['Project & Support Process | ADWebTechSolutions','Understand project scope, review, handover and support arrangements before accepting a quotation.'],
 '/privacy':['Privacy Notice | ADWebTechSolutions','How ADWebTechSolutions handles website enquiries and optional AI assistant processing.'],
 '/admin':['Owner Dashboard | ADWebTechSolutions','Private owner login.'],
 '/customer':['Customer Portal | ADWebTechSolutions','Private customer login.']
};
export const publicRoutes=Object.keys(entries).filter(p=>!['/admin','/customer','/privacy'].includes(p));
export const staticRoutes=Object.keys(entries);
export function routeFor(location){
 const pathname=location.pathname.replace(/\/+$/,'')||'/';
 const legacy=pathname==='/'&&location.hash.startsWith('#/')?location.hash.slice(1).split('?')[0]:null;
 return legacy||pathname;
}
export function legacyDestination(location){
 if(location.pathname!=='/'||!location.hash.startsWith('#/'))return null;
 const raw=location.hash.slice(1),[path,query]=raw.split('?');
 if(path==='/'||!staticRoutes.includes(path))return null;
 return path+(query?'?'+query:'');
}
export function seoFor(path){
 const entry=entries[path];const indexable=publicRoutes.includes(path);
 return {title:entry?.[0]||'Website Solutions | ADWebTechSolutions',description:entry?.[1]||'Explore ADWebTechSolutions website development services.',canonical:siteOrigin+(entry?path:'/'),indexable};
}
export function structuredData(){return {'@context':'https://schema.org','@type':'ProfessionalService',name:'ADWebTechSolutions',url:siteOrigin+'/',description:'Independent website development and digital solutions studio based in Guntur, India.',address:{'@type':'PostalAddress',addressLocality:'Guntur',addressRegion:'Andhra Pradesh',addressCountry:'IN'},areaServed:[{'@type':'City',name:'Guntur'},{'@type':'City',name:'Vijayawada'},{'@type':'State',name:'Andhra Pradesh'}]};}
export function updateSeo(path){
 const s=seoFor(path);document.title=s.title;
 for(const [attr,key,value] of [['name','description',s.description],['name','robots',s.indexable?'index, follow':'noindex, follow'],['property','og:title',s.title],['property','og:description',s.description],['property','og:url',s.canonical],['name','twitter:title',s.title],['name','twitter:description',s.description]]){
  let el=document.head.querySelector('meta['+attr+'="'+key+'"]');if(!el){el=document.createElement('meta');el.setAttribute(attr,key);document.head.append(el);}el.content=value;
 }
 let link=document.head.querySelector('link[rel="canonical"]');if(!link){link=document.createElement('link');link.rel='canonical';document.head.append(link);}link.href=s.canonical;
 const schema=document.head.querySelector('#agency-schema');if(schema&&path!=='/')schema.remove();else if(!schema&&path==='/'){const el=document.createElement('script');el.type='application/ld+json';el.id='agency-schema';el.textContent=JSON.stringify(structuredData());document.head.append(el);}
}
