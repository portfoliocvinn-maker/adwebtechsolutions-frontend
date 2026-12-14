import React,{createContext,useContext} from 'react';
import {services,plans,demos} from './catalogue.js';
import {withIndustryDefaults} from './industryCatalogue.js';
const projects=[
 {name:'OwnMyMedicine',domain:'ownmymedicine.in',slug:'ownmymedicine',theme:'medicine',alt:'OwnMyMedicine homepage showing online medicine ordering and doorstep delivery'},
 {name:'OwnTag',domain:'owntag.in',slug:'owntag',theme:'tag',alt:'OwnTag homepage featuring a vehicle QR tag and contact options'},
 {name:'PortfolioCV',domain:'portfoliocv.in',slug:'portfoliocv',theme:'cv',alt:'PortfolioCV homepage showing career tools and a portfolio preview'}].map(p=>({...p,image:'/projects/'+p.slug+'.webp'}));
export const defaultContent=withIndustryDefaults({services,plans,demos,projects,testimonials:[]});
export const ContentContext=createContext(defaultContent);
export const useSiteContent=()=>useContext(ContentContext);
export async function readContent(api,signal){
 const res=await fetch(api+'/api/content',{cache:'no-store',signal});
 if(!res.ok)throw new Error('Unable to load published content.');
 const result=await res.json();
 return result.content?withIndustryDefaults(result.content):defaultContent;
}
