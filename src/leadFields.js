export const leadOptions={
 preferredContact:[['EMAIL','Email'],['PHONE','Phone call']],
 businessCategory:[['RETAIL','Retail / shop'],['RESTAURANT','Restaurant / food'],['FITNESS','Gym / fitness'],['HEALTHCARE','Clinic / healthcare'],['SALON','Salon / beauty'],['PROFESSIONAL','Professional services'],['OTHER','Other']],
 projectType:[['NEW_WEBSITE','New website'],['REDESIGN','Redesign an existing website'],['WEB_APP','Custom web application'],['SUPPORT','Website maintenance / SEO'],['UNSURE','Not sure yet']],
 budgetRange:[['UNDER_5000','Under ₹5,000'],['FROM_5000_TO_10000','₹5,000–₹10,000'],['FROM_10000_TO_25000','₹10,000–₹25,000'],['ABOVE_25000','Above ₹25,000'],['UNSURE','Need guidance']],
 leadSource:[['SEARCH','Google / search engine'],['SOCIAL','Social media'],['REFERRAL','Referral'],['DIRECT','Already knew the business'],['OTHER','Other']]
};
export function labelFor(field,value){return leadOptions[field]?.find(([id])=>id===value)?.[1]||'Not provided';}
export function buildLeadPayload(data){
 const phone=String(data.phone||'').trim().replace(/[\s()-]/g,'');
 const preferredContact=data.preferredContact||'EMAIL';
 if(phone&&!/^\+?[0-9]{7,15}$/.test(phone))throw Error('Enter a valid mobile number with 7 to 15 digits.');
 if(preferredContact==='PHONE'&&!phone)throw Error('Enter a mobile number for a phone call.');
 const message=[data.interest&&'Interested in: '+String(data.interest).trim(),String(data.message||'').trim()].filter(Boolean).join('\n');
 if(message.length>2000)throw Error('Please shorten your project requirements.');
 const item={name:String(data.name||'').trim(),email:String(data.email||'').trim(),businessName:String(data.businessName||'').trim(),message,phone:phone||null,preferredContact};
 for(const field of ['businessCategory','projectType','budgetRange','leadSource']){
  const value=data[field]||null;
  if(value&&!leadOptions[field].some(([id])=>id===value))throw Error('Please choose an available option.');
  item[field]=value;
 }
 if(!leadOptions.preferredContact.some(([id])=>id===preferredContact))throw Error('Please choose a contact method.');
 return item;
}
