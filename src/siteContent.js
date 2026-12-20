import React,{createContext,useContext} from 'react';
import {services,plans,demos} from './catalogue.js';
import {withIndustryDefaults} from './industryCatalogue.js';
import {defaultProjects,withProjectCategories} from './projectCatalogue.js';
export const withContentDefaults=content=>withProjectCategories(withIndustryDefaults(content));
export const defaultContent=withContentDefaults({services,plans,demos,projects:defaultProjects,testimonials:[]});
export const ContentContext=createContext(defaultContent);
export const useSiteContent=()=>useContext(ContentContext);
export async function readContent(api,signal){
 const res=await fetch(api+'/api/content',{cache:'no-store',signal});
 if(!res.ok)throw new Error('Unable to load published content.');
 const result=await res.json();
 return result.content?withContentDefaults(result.content):defaultContent;
}
