// Keep the six owner-supplied project links in the requested order.
export const projectCategories=[
 {id:'business',label:'Business Websites'},
 {id:'personal',label:'Personal Branding & Portfolios'},
 {id:'other',label:'Other Websites'}
];
const defaults=[
 {name:'OwnTag',domain:'owntag.in',slug:'owntag',category:'business',theme:'tag',alt:'OwnTag homepage featuring a vehicle QR tag and contact options',image:'/projects/owntag.webp'},
 {name:'OwnMyMedicine',domain:'ownmymedicine.in',slug:'ownmymedicine',category:'business',theme:'medicine',alt:'OwnMyMedicine homepage showing online medicine ordering and doorstep delivery',image:'/projects/ownmymedicine.webp'},
 {name:'PortfolioCV',domain:'portfoliocv.in',slug:'portfoliocv',category:'business',theme:'cv',alt:'PortfolioCV homepage showing career tools and a portfolio preview',image:'/projects/portfoliocv.webp'},
 {name:'Vajrabilash',domain:'vajrabilash.in',slug:'vajrabilash',category:'personal',theme:'generic',alt:'Vajrabilash personal branding website',image:''},
 {name:'Revathi Yeduri',domain:'revathiyeduri.in',slug:'revathiyeduri',category:'personal',theme:'generic',alt:'Revathi Yeduri personal branding website',image:''},
 {name:'Team Jaya Deepika',domain:'teamjayadeepika.com',slug:'teamjayadeepika',category:'personal',theme:'generic',alt:'Team Jaya Deepika portfolio website',image:''}
];
export const defaultProjects=defaults;
const byDomain=new Map(defaultProjects.map(p=>[p.domain,p.category]));
export function projectCategory(project){
 if(projectCategories.some(c=>c.id===project.category))return project.category;
 const domain=String(project.domain??'').trim().toLowerCase().replace(/^www\./,'');
 return byDomain.get(domain)??'other';
}
export function withProjectCategories(content){
 return {...content,projects:(content.projects??[]).map(project=>({...project,category:projectCategory(project)}))};
}
export function groupedProjects(projects){
 return projectCategories.map(category=>({...category,projects:projects.filter(project=>projectCategory(project)===category.id)})).filter(category=>category.projects.length);
}
