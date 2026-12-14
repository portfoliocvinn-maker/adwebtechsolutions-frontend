import React,{useState} from 'react';
import {useSiteContent} from './siteContent.js';
import {safeDemoUrl} from './industryCatalogue.js';
const quote=name=>'/contact?interest='+encodeURIComponent(name);
export function IndustryPackages({heading:Heading='h2'}={}){
 const {industryPackages}=useSiteContent();
 if(!industryPackages.length)return null;
 return <section className="section shell" id="industry-packages" tabIndex={-1}><p className="kicker">INDUSTRY SOLUTIONS / BUILT FOR YOUR BUSINESS</p><Heading>Sell, serve and grow online.</Heading><p className="intro">Choose a website around the way your business actually works. Direct ordering and product enquiries can help you build customer relationships on your own website.</p><div className="cards industry-grid">{industryPackages.map((p,i)=><article className="card industry-card" key={p.slug}><small>INDUSTRY / {String(i+1).padStart(2,'0')}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="price"><span>From</span> ₹{p.price}</div><ul>{p.items.map((item,j)=><li key={j}>{item}</li>)}</ul><a className="btn primary" href={quote(p.name)}>Discuss this package ↗</a></article>)}</div><p className="fine">Indicative starting prices. No ADWebTechSolutions per-order commission for the direct-order package. Domain, hosting, ongoing management, payment processing, delivery and advanced integrations are scoped separately. No guarantee of sales or savings.</p></section>;
}
function DemoVisual({demo}){
 const [failed,setFailed]=useState(false);
 return <div className="industry-demo-art">{demo.image&&!failed?<img src={demo.image} alt={demo.alt} loading="lazy" onError={()=>setFailed(true)}/>:<div className="industry-demo-concept" aria-hidden="true"><div className="industry-demo-window"><div><i/><i/><i/><small>WEBSITE CONCEPT</small></div><strong>{demo.name}</strong><span>{demo.category} / DIGITAL EXPERIENCE</span><div className="industry-demo-tiles"><i/><i/><i/></div></div></div>}</div>;
}
export function LiveDemoCatalogue(){
 const {liveDemos}=useSiteContent();const [filter,setFilter]=useState('All');
 const categories=['All',...new Set(liveDemos.map(d=>d.category).filter(c=>c!=='All'))];
 const current=categories.includes(filter)?filter:'All';
 if(!liveDemos.length)return null;
 return <section className="section shell" id="live-demos" tabIndex={-1}><p className="kicker">INTERACTIVE / LIVE WEBSITE CONCEPTS</p><h2>Try the experience yourself.</h2><p className="intro">Open working demonstrations to explore menu browsing, product enquiries and customer-facing flows. These are proposal concepts, not official business websites or confirmed client engagements.</p><div className="filters">{categories.map(c=><button type="button" key={c} aria-pressed={current===c} onClick={()=>setFilter(c)}>{c}</button>)}</div><div className="cards industry-demo-grid">{liveDemos.filter(d=>current==='All'||d.category===current).map(d=>{const url=safeDemoUrl(d.url);return <article className="card industry-demo-card" key={d.slug}><DemoVisual key={d.image} demo={d}/><div className="demoinfo"><small>{d.category} · LIVE CONCEPT</small><h3>{d.name}</h3><p>{d.text}</p><p className="fine">Demo only · No real orders or payments.</p><div className="actions">{url&&<a className="btn primary" href={url} target="_blank" rel="noopener noreferrer">Open live demo ↗</a>}<a className="btn secondary" href={quote('Website like '+d.name)}>Build similar ↗</a></div></div></article>;})}</div></section>;
}
