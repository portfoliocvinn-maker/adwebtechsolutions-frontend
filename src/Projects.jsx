import React,{useState} from 'react';

const projects=[
 {name:'OwnMyMedicine',domain:'ownmymedicine.in',slug:'ownmymedicine',theme:'medicine',alt:'OwnMyMedicine homepage showing online medicine ordering and doorstep delivery'},
 {name:'OwnTag',domain:'owntag.in',slug:'owntag',theme:'tag',alt:'OwnTag homepage featuring a vehicle QR tag and contact options'},
 {name:'PortfolioCV',domain:'portfoliocv.in',slug:'portfoliocv',theme:'cv',alt:'PortfolioCV homepage showing career tools and a portfolio preview'}];

// Reconstructed preview remains available if the supplied screenshot has not been uploaded yet.
function HomepageIllustration({project}){
 const medicine=project.slug==='ownmymedicine', tag=project.slug==='owntag';
 return <div className={'homepage-illustration '+project.theme} aria-hidden="true">
  <div className="mini-nav"><b>{project.name}</b><span>{medicine?'Home　Products　Login':tag?'Home　Track Order　Login':'Home　Features　Templates'}</span></div>
  {!medicine&&!tag&&<div className="mini-community">PortfolioCV Connect <small>Weekly community sessions</small></div>}
  <div className="mini-hero"><div><small>{medicine?'SIMPLE • FAST • CONVENIENT':tag?'SMART VEHICLE QR TAG':'YOUR CAREER. YOUR IDENTITY.'}</small>
   <strong>{medicine?<>Your Medicines,<br/><em>Delivered to Your Door.</em></>:tag?<>Never Lose Contact With<br/><em>Your Vehicle</em></>:<>Build your career.<br/><em>Show the world</em><br/>what you can do.</>}</strong>
   <p>{medicine?'Order medicines easily from your home.':tag?'Contact a vehicle owner by scanning a QR tag.':'Build your resume and professional portfolio.'}</p>
   <span className="mini-button">{medicine?'Order Medicines':tag?'Get your QR tag':'Get started'}</span>
  </div><div className="mini-product">{medicine?<><b>Your order,<br/>made simple.</b><span>✓ Medicine request</span><span>▤ Prescription</span><span>✓ Door delivery</span></>:tag?<><b>Own<span>Tag</span></b><small>YOUR VEHICLE. YOUR IDENTITY.</small><div className="mini-tag-contact">CALL OWNER · WHATSAPP</div></>:<><small>HELLO, I'M</small><b>John Doe.</b><span>Professional profile</span><span>Resume ready ✓</span></>}</div></div>
 </div>;
}
function ProjectPreview({project}){
 const [missing,setMissing]=useState(false);
 return <a className="project-visual screenshot-preview" href={'https://'+project.domain} target="_blank" rel="noopener noreferrer" aria-label={'Visit '+project.name}>
  <div className="project-browser" aria-hidden="true"><i/><i/><i/><span>{project.domain}</span></div>
  <div className="project-screen">{missing?<HomepageIllustration project={project}/>:<img src={'/projects/'+project.slug+'.webp'} alt={project.alt} width="1265" height="641" loading="lazy" decoding="async" onError={()=>setMissing(true)}/>}</div>
  <span className="preview-visit" aria-hidden="true">Visit website ↗</span>
 </a>;
}
export function ProjectCards(){return <div className="cards real-projects">{projects.map(p=><article className="card project-card" key={p.domain}><ProjectPreview project={p}/><div className="project-info"><small>LIVE WEBSITE</small><h3>{p.name}</h3><p>{p.domain}</p><a className="arrow" href={'https://'+p.domain} target="_blank" rel="noopener noreferrer">Visit website ↗</a></div></article>)}</div>}
