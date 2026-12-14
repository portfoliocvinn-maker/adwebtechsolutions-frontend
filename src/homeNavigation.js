// Keep hash-based page routing intact while allowing shareable home section links.
export const homeNav=[['Home','home'],['Services','services'],['Our work','work'],['Pricing','pricing'],['About','about']];
const sections=new Set([...homeNav.map(x=>x[1]),'contact','industry-packages','live-demos']);
export function homeHref(id){return '/#/?section='+encodeURIComponent(id);}
export function homeSection(hash){
 const [path,query='']=hash.replace(/^\/?#/,'').split('?');
 if(path!=='/')return null;
 const id=new URLSearchParams(query).get('section');
 return sections.has(id)?id:null;
}
export function scrollHome(id){
 if(!sections.has(id))return;
 const target=document.getElementById(id);
 if(!target)return;
 const header=document.querySelector('.header');
 const offset=(header?.getBoundingClientRect().height||0)+12;
 const top=id==='home'?0:Math.max(0,window.scrollY+target.getBoundingClientRect().top-offset);
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 target.focus({preventScroll:true});
 window.scrollTo({top,behavior:reduced?'instant':'smooth'});
}
