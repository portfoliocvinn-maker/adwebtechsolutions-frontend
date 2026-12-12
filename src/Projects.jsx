import React from 'react';
const projects=[
 {name:'OwnMyMedicine',domain:'ownmymedicine.in',initials:'OM',theme:'medicine',label:'LIVE WEBSITE'},
 {name:'OwnTag',domain:'owntag.in',initials:'OT',theme:'tag',label:'LIVE WEBSITE'},
 {name:'PortfolioCV',domain:'portfoliocv.in',initials:'CV',theme:'cv',label:'LIVE WEBSITE'}];
export function ProjectCards(){return <div className="cards real-projects">{projects.map(p=><article className="card project-card" key={p.domain}><div className={'project-visual '+p.theme} aria-hidden="true"><div className="project-browser"><i/><i/><i/><span>{p.domain}</span></div><div className="project-monogram">{p.initials}<span>.</span></div><div className="project-pattern"/></div><div className="project-info"><small>{p.label}</small><h3>{p.name}</h3><p>{p.domain}</p><a className="arrow" href={'https://'+p.domain} target="_blank" rel="noopener noreferrer">Visit website ↗</a></div></article>)}</div>}