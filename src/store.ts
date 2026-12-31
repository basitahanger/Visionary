import {create} from 'zustand';
import {TEMPLATES,compose,uid} from './templates';
export type Item={id:string;kind:'photo'|'deco'|'text';x:number;y:number;w:number;h:number;r:number;src?:string;deco?:string;
 text?:string;font?:string;color?:string;fs?:number;card?:string;frame?:string;zoom?:number;cx?:number;cy?:number;fromTpl?:boolean};
export type Doc={items:Item[];tpl:number;W:number;H:number};
type State={doc:Doc;past:Doc[];future:Doc[];sel:string|null;assets:string[];name:string;last:string;
 commit:(d:Partial<Doc>,key?:string)=>void;patch:(id:string,p:Partial<Item>,key?:string)=>void;add:(i:Item)=>void;
 remove:()=>void;duplicate:()=>void;order:(n:number)=>void;undo:()=>void;redo:()=>void;
 setTemplate:(n:number)=>void;resize:(W:number,H:number)=>void;upload:(f:FileList)=>string;removeAsset:(u:string)=>void};
let at=0;
export const useStore=create<State>((set,get)=>({
 doc:{items:compose(0,1170,2532),tpl:0,W:1170,H:2532},past:[],future:[],sel:null,assets:[],name:'My vision board',last:'',
 commit:(d,key='')=>set(s=>{const merge=!!key&&key===s.last&&Date.now()-at<900;at=Date.now();
  return{doc:{...s.doc,...d},past:merge?s.past:[...s.past.slice(-59),s.doc],future:[],last:key}}),
 patch:(id,p,key)=>get().commit({items:get().doc.items.map(i=>i.id===id?{...i,...p}:i)},key),
 add:i=>{get().commit({items:[...get().doc.items,i]});set({sel:i.id})},
 remove:()=>{const{sel,doc}=get();if(!sel)return;get().commit({items:doc.items.filter(i=>i.id!==sel)});set({sel:null})},
 duplicate:()=>{const{sel,doc}=get(),i=doc.items.find(i=>i.id===sel);if(i)get().add({...i,id:uid(),x:i.x+40,y:i.y+40,fromTpl:false})},
 order:n=>{const a=[...get().doc.items],k=a.findIndex(i=>i.id===get().sel),to=k+n;if(k<0||to<0||to>=a.length)return;[a[k],a[to]]=[a[to],a[k]];get().commit({items:a})},
 undo:()=>set(s=>s.past.length?{doc:s.past.at(-1)!,past:s.past.slice(0,-1),future:[s.doc,...s.future],sel:null,last:''}:s),
 redo:()=>set(s=>s.future.length?{doc:s.future[0],future:s.future.slice(1),past:[...s.past,s.doc],sel:null,last:''}:s),
 setTemplate:tpl=>{const{doc}=get();get().commit({tpl,items:[...compose(tpl,doc.W,doc.H),...doc.items.filter(i=>!i.fromTpl)]});set({sel:null})},
 resize:(W,H)=>{const d=get().doc,a=W/d.W,b=H/d.H,k=Math.min(W,H)/Math.min(d.W,d.H);
  get().commit({W,H,items:d.items.map(i=>({...i,x:i.x*a,y:i.y*b,w:i.w*k,h:i.h*k,fs:i.fs&&i.fs*k}))},'size')},
 upload:files=>{const ok=[...files].filter(f=>/^image\/(png|jpeg|webp|gif)$/.test(f.type)&&f.size<=30e6);
  set(s=>({assets:[...s.assets,...ok.map(f=>URL.createObjectURL(f))]}));
  return ok.length<files.length?'Some files were skipped. Use PNG, JPG, WEBP or GIF under 30 MB.':''},
 removeAsset:u=>{URL.revokeObjectURL(u);const clean=(d:Doc)=>({...d,items:d.items.map(i=>i.src===u?{...i,src:undefined}:i)});
  set(s=>({assets:s.assets.filter(a=>a!==u),doc:clean(s.doc),past:s.past.map(clean),future:s.future.map(clean)}))}
}));
export {TEMPLATES};
