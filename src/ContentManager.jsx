import React,{useEffect,useState,useRef} from 'react';
import {defaultContent,withContentDefaults} from './siteContent.js';
import {projectCategories} from './projectCatalogue.js';

const specs={
 industryPackages:{label:'Industry packages',title:'name',fields:[['name','Package name'],['slug','Unique slug'],['price','Starting price (INR)'],['desc','Description','textarea'],['items','Included features (one per line)','lines']],blank:{name:'',slug:'',price:'',desc:'',items:[]}},
 liveDemos:{label:'Live demos',title:'name',fields:[['name','Demo name'],['slug','Unique slug'],['category','Category'],['text','Description','textarea'],['url','HTTPS demo link'],['alt','Screenshot description'],['image','Demo screenshot','image']],blank:{name:'',slug:'',category:'',text:'',url:'',alt:'',image:''}},
 projects:{label:'Portfolio projects',title:'name',fields:[['name','Project name'],['slug','Unique slug'],['domain','Website domain'],['category','Project category','projectCategory'],['alt','Screenshot description'],['theme','Preview theme','theme'],['image','Homepage screenshot','image']],blank:{name:'',slug:'',domain:'',category:'other',alt:'',theme:'generic',image:''}},
 demos:{label:'Website demos',title:'name',fields:[['name','Demo name'],['slug','Unique slug'],['category','Category'],['label','Short label'],['headline','Hero headline'],['text','Description','textarea'],['color','Background color','color'],['ink','Text color','color'],['offerings','Services (one per line)','lines']],blank:{name:'',slug:'',category:'',label:'',headline:'',text:'',color:'#dbeafe',ink:'#172554',offerings:[]}},
 services:{label:'Services',title:'title',fields:[['title','Service name'],['slug','Unique slug'],['tag','Short label'],['desc','Description','textarea'],['features','Features (one per line)','lines']],blank:{title:'',slug:'',tag:'',desc:'',features:[]}},
 plans:{label:'Pricing packages',title:'name',fields:[['name','Package name'],['price','Starting price (INR)'],['desc','Description','textarea'],['items','Included features (one per line)','lines']],blank:{name:'',price:'',desc:'',items:[]}},
 testimonials:{label:'Testimonials',title:'name',fields:[['name','Client name'],['business','Business name'],['quote','Approved client testimonial','textarea']],blank:{name:'',business:'',quote:''}}
};
const clone=x=>JSON.parse(JSON.stringify(x));
async function screenshot(file){
 if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024)throw Error('Choose a PNG, JPEG or WebP image under 10 MB.');
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(!img.width||!img.height||img.width*img.height>40000000)throw Error('Choose a smaller image.');
  const canvas=document.createElement('canvas');const scale=Math.min(1,1280/img.width,900/img.height);canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0,canvas.width,canvas.height);
  for(const quality of [.82,.65,.48,.32]){
   const data=canvas.toDataURL('image/webp',quality);
   if(data.startsWith('data:image/webp;base64,')&&data.length<330000)return data;
  }
  throw Error('Screenshot is too large after compression. Try a smaller image.');
 }finally{URL.revokeObjectURL(url);}
}
async function request(api,token,options={}){
 const res=await fetch(api+'/api/admin/content',{...options,cache:'no-store',headers:{Authorization:'Bearer '+token,...(options.body?{'Content-Type':'application/json'}:{})}});
 if(res.status===401||res.status===403){const e=Error('Session expired. Please sign in again.');e.expired=true;throw e;}
 if(!res.ok){if(res.status===409)throw Error('Another session published newer content. Copy your edits if needed, then reload.');if(res.status===400)throw Error('Check all fields, unique slugs, prices, image size and domain names.');throw Error('Unable to access content. Please retry.');}return res.json();
}
function EditorField({field,value,onChange,disabled,onError,onImageBusy}){
 const [key,label,type]=field;const [lines,setLines]=useState(Array.isArray(value)?value.join('\n'):'');
 if(type==='lines')return <label>{label}<textarea rows={5} disabled={disabled} value={lines} onChange={e=>{setLines(e.target.value);onChange(e.target.value.split('\n').map(x=>x.trim()).filter(Boolean));}}/></label>;
 if(type==='textarea')return <label>{label}<textarea rows={4} disabled={disabled} value={value} onChange={e=>onChange(e.target.value)}/></label>;
 if(type==='projectCategory')return <label>{label}<select disabled={disabled} value={value} onChange={e=>onChange(e.target.value)}>{projectCategories.map(c=><option value={c.id} key={c.id}>{c.label}</option>)}</select></label>;
 if(type==='theme')return <label>{label}<select disabled={disabled} value={value} onChange={e=>onChange(e.target.value)}>{['generic','medicine','tag','cv'].map(x=><option key={x}>{x}</option>)}</select></label>;
 if(type==='image')return <div className="cms-image-field"><label>{label}<input type="file" accept="image/png,image/jpeg,image/webp" disabled={disabled} onChange={async e=>{const file=e.target.files?.[0];e.target.value='';if(!file)return;onImageBusy(true);try{onChange(await screenshot(file));}catch(err){onError(err.message);}finally{onImageBusy(false);}}}/></label>{value&&<img className="cms-preview" src={value} alt="Current project screenshot"/>}<label>Or use an HTTPS image URL<input disabled={disabled} value={value?.startsWith('data:')?'':value} placeholder="https://..." onChange={e=>onChange(e.target.value)}/></label><button type="button" className="btn secondary crm-small" disabled={disabled} onClick={()=>onChange('')}>Remove screenshot</button></div>;
 return <label>{label}<input type={type==='color'?'color':'text'} disabled={disabled} value={value} onChange={e=>onChange(e.target.value)} placeholder={key==='slug'?'example-business':key==='domain'?'example.com':undefined}/></label>;
}
export default function ContentManager({api,token,onExpired}){
 const [draft,setDraft]=useState(null),[version,setVersion]=useState(0),[tab,setTab]=useState('projects'),[index,setIndex]=useState(null),[generation,setGeneration]=useState(0),[busy,setBusy]=useState(false),[imageBusy,setImageBusy]=useState(false),[dirty,setDirty]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState('');
 const active=useRef(true);
 useEffect(()=>{active.current=true;load();return()=>{active.current=false;};},[api,token]);
 function fail(e){if(e.expired)onExpired(e.message);else setError(e.message);}
 async function load(){setBusy(true);setError('');try{const s=await request(api,token);if(active.current){setDraft(clone(s.content?withContentDefaults(s.content):defaultContent));setVersion(s.version);setDirty(false);setIndex(null);setNotice('');setGeneration(x=>x+1);}}catch(e){if(active.current)fail(e);}finally{if(active.current)setBusy(false);}}
 function update(key,value){setDraft(d=>({...d,[tab]:d[tab].map((x,i)=>i===index?{...x,[key]:value}:x)}));setDirty(true);setNotice('');}
 function add(){setIndex(draft[tab].length);setDraft(d=>({...d,[tab]:[...d[tab],clone(specs[tab].blank)]}));setGeneration(x=>x+1);setDirty(true);}
 function remove(i){if(!window.confirm('Remove this item from the draft? It will disappear from the public website only after publishing.'))return;setDraft(d=>({...d,[tab]:d[tab].filter((_,n)=>n!==i)}));setIndex(null);setDirty(true);}
 function move(i,delta){setDraft(d=>{const rows=[...d[tab]];[rows[i],rows[i+delta]]=[rows[i+delta],rows[i]];return {...d,[tab]:rows};});setIndex(null);setDirty(true);}
 async function publish(){
  if(!window.confirm('Publish all draft sections to the public website now?'))return;
  setBusy(true);setError('');setNotice('');
  try{const payload=JSON.stringify({version,content:draft});if(payload.length>2000000)throw Error('Total content is too large. Reduce screenshot sizes.');const s=await request(api,token,{method:'POST',body:payload});if(active.current){setVersion(s.version);setDraft(clone(withContentDefaults(s.content)));setDirty(false);setNotice('Published successfully. Refresh the public website to see your changes.');}}
  catch(e){if(active.current)fail(e);}finally{if(active.current)setBusy(false);}
 }
 const locked=busy||imageBusy;const spec=specs[tab];
 return <section className="crm-panel cms-panel"><div className="crm-heading"><div><h3>Website content</h3><p className="fine">Edit in a draft, then publish all changes together. Existing website content is the initial template.</p></div><div className="actions"><button className="btn secondary" disabled={locked} onClick={()=>{if(!dirty||window.confirm('Discard unsaved edits and reload?'))load();}}>Reload</button><button className="btn primary" disabled={!draft||!dirty||locked} onClick={publish}>{busy?'Working…':'Publish changes ↗'}</button></div></div>
 {error&&<p role="alert" className="crm-error">{error}</p>}{notice&&<p role="status" className="crm-notice">{notice}</p>}{draft?<><p className="fine">{dirty?'Unsaved draft changes · ':''}Published version {version||'initial website'}</p><div className="filters cms-tabs">{Object.entries(specs).map(([k,v])=><button key={k} type="button" disabled={locked} aria-pressed={tab===k} onClick={()=>{setTab(k);setIndex(null);setError('');}}>{v.label} ({draft[k].length})</button>)}</div>
 {tab==='liveDemos'&&<p className="fine">Publish only demos you have permission to showcase. Label concepts clearly and do not imply that a business is a paying client.</p>}{tab==='testimonials'&&<p className="fine">Publish only genuine testimonials you have permission to display. No sample reviews are added.</p>}
 <div className="crm-heading"><h3>{spec.label}</h3><button className="btn secondary" disabled={locked||draft[tab].length>=40} onClick={add}>+ Add item</button></div>
 <div className="cms-items">{draft[tab].map((item,i)=><div className="cms-row" key={i}><strong>{item[spec.title]||'Untitled item'}</strong><div className="actions"><button className="btn secondary crm-small" disabled={locked||i===0} aria-label="Move up" onClick={()=>move(i,-1)}>↑</button><button className="btn secondary crm-small" disabled={locked||i===draft[tab].length-1} aria-label="Move down" onClick={()=>move(i,1)}>↓</button><button className="btn secondary crm-small" disabled={locked} onClick={()=>{setIndex(i);setGeneration(x=>x+1);}}>Edit</button><button className="btn secondary crm-small" disabled={locked} onClick={()=>remove(i)}>Remove</button></div></div>)}</div>
 {!draft[tab].length&&<p className="crm-empty">No items in this section.</p>}{index!==null&&draft[tab][index]&&<div className="crm-panel cms-editor"><div className="crm-heading"><h3>Edit item</h3><button className="btn secondary" disabled={locked} onClick={()=>setIndex(null)}>Done</button></div><div className="form">{spec.fields.map(field=><EditorField key={tab+generation+field[0]} field={field} value={draft[tab][index][field[0]]} disabled={locked} onChange={v=>update(field[0],v)} onError={setError} onImageBusy={setImageBusy}/>)}</div>{imageBusy&&<p role="status">Compressing screenshot…</p>}</div>}</>:busy?<p role="status">Loading website content…</p>:null}</section>;
}
