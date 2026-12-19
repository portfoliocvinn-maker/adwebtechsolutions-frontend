import React, {useEffect, useState} from 'react';

export default function LeadClientLink({api, token, item, saving, setSaving, onExpired, onLinked}) {
  const [open,setOpen]=useState(false), [state,setState]=useState(null);
  const [error,setError]=useState(''), [selected,setSelected]=useState('');
  const [revision,refresh]=useState(0);
  const path=api+'/api/admin/enquiries/'+item.id+'/client-link';
  useEffect(()=>{
    if(!open)return;
    const abort=new AbortController();
    setState(null);setError('');setSelected('');
    fetch(path,{headers:{Authorization:'Bearer '+token},cache:'no-store',signal:abort.signal})
      .then(async response=>{
        if(abort.signal.aborted)return;
        if(response.status===401||response.status===403){onExpired('Session expired. Please sign in again.');return;}
        if(!response.ok)throw new Error('Unable to load client matches. Please retry.');
        const result=await response.json();
        if(!abort.signal.aborted)setState(result);
      }).catch(err=>{if(!abort.signal.aborted)setError(err.message);});
    return ()=>abort.abort();
  },[open,path,token,revision]);

  async function link(){
    if(!state||state.linked||saving)return;
    const createNew=state.matches.length===0;
    if(!createNew&&!selected)return;
    setSaving(true);setError('');
    try{
      const response=await fetch(path,{method:'POST',cache:'no-store',
        headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify(createNew?{createNew:true}:{clientId:Number(selected)})});
      if(response.status===401||response.status===403){onExpired('Session expired. Please sign in again.');return;}
      if(response.status===409)throw new Error('Client matches or an existing link may have changed. Refresh and review before retrying.');
      if(!response.ok)throw new Error('Unable to link the client. Refresh and review before retrying.');
      const linked=await response.json();
      setState({linked,matches:[]});
      onLinked(linked.id);
    }catch(err){setError(err.message);}
    finally{setSaving(false);}
  }

  return <section className="crm-panel" aria-label="Lead to client">
    <h4>Client record</h4>
    {!open?<button type="button" className="btn secondary" disabled={saving} onClick={()=>setOpen(true)}>Review client link</button>:
      <>
        <p className="fine">Link this enquiry to a client without changing the lead stage or sending an invitation.</p>
        {error&&<p role="alert" className="crm-error">{error}</p>}
        {!state&&!error&&<p role="status">Checking for matching clients…</p>}
        {error&&<button type="button" className="btn secondary" disabled={saving} onClick={()=>refresh(r=>r+1)}>Refresh client matches</button>}
        {state?.linked&&<p role="status">Linked to client #{state.linked.id}: {state.linked.businessName} ({state.linked.contactName})</p>}
        {state&&!state.linked&&!error&&<div className="form">
          {state.matches.length>0?<>
            <label>Matching client<select value={selected} onChange={e=>setSelected(e.target.value)} disabled={saving}>
              <option value="">Select the correct existing client</option>
              {state.matches.map(client=><option key={client.id} value={client.id}>{client.businessName} · {client.contactName} · #{client.id}</option>)}
            </select></label>
            <p className="fine">Matches use the enquiry email. Confirm the business and contact before linking. If none is correct, review the client directory instead.</p>
          </>:<>
            <p>No existing client matches the email {item.email}.</p>
            <p className="fine">Create a client with the business name, contact name, email and available phone from this enquiry. Private notes are not copied.</p>
          </>}
          <button type="button" className="btn primary" disabled={saving||(state.matches.length>0&&!selected)} onClick={link}>
            {saving?'Saving…':state.matches.length?'Link selected client':'Create and link client'}
          </button>
        </div>}
      </>}
  </section>;
}
