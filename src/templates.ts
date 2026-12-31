import type {Item} from './store';
export const uid=()=>Math.random().toString(36).slice(2,9);
// photo slots as [x, y, width, rotation]; x/y are fractions, width is a fraction of the short side
const L:Record<string,number[][]>={
 hero:[[.5,.42,.66,-2],[.34,.73,.38,-6],[.68,.76,.36,5]],
 stack:[[.36,.28,.48,-5],[.64,.52,.48,4],[.38,.76,.48,-3]],
 grid:[[.29,.32,.4,0],[.71,.32,.4,0],[.29,.6,.4,0],[.71,.6,.4,0]],
 scatter:[[.3,.25,.4,-9],[.72,.36,.36,7],[.34,.56,.34,5],[.68,.67,.44,-4],[.3,.83,.3,8]],
 column:[[.5,.28,.52,0],[.5,.55,.52,0],[.5,.82,.52,0]],
 solo:[[.5,.5,.76,1]],
 diary:[[.62,.3,.5,4],[.38,.66,.55,-3]]};
type T={name:string;paper:string;pattern:string;mat:string;accent:string;layout:string;frame:string;deco:string;title:string};
const t=(name:string,paper:string,pattern:string,mat:string,accent:string,layout:string,frame:string,title:string,deco:string):T=>({name,paper,pattern,mat,accent,layout,frame,title,deco});
export const TEMPLATES:T[]=[
t('Dotted page','#fbfbf9','dots','','#888','diary','tape','this year','paperclip:.82,.13,.13,15'),
t('Crumpled note','#efe4d2','','','#b89','solo','polaroid','one big dream','tapeKraft:.5,.24,.34,-4'),
t('Graph paper','#fafaf7','grid','','#789','grid','slim','the plan','tapePink:.12,.19,.24,-40;tapePink:.88,.73,.24,-40'),
t('Star paper','#fffaf9','stars','','#e59aad','scatter','polaroid','wish list','starPink:.86,.12,.2,12;doodle:.12,.68,.12,-10'),
t('Pastel doodles','#fffdf8','doodle','','#8fb4d4','stack','polaroid','little joys','heart:.82,.24,.14,10;bow:.18,.55,.2,-8;spiral:.84,.8,.1,0'),
t('Sketchbook','#e9ddc4','lines','spine','#a4554e','diary','tape','field notes','doodle:.82,.64,.12,8;paperclip:.18,.14,.13,-20'),
t('Drafting sheet','#f5f1e4','draft','header','#39587c','hero','slim','blueprint','binderclip:.5,.04,.22,0;starChrome:.1,.08,.16,-12'),
t('Dusty scrapbook','#d9aab2','','torn','#a8657a','scatter','polaroid','dear future me','safetypin:.85,.08,.2,0;starPink:.9,.14,.22,10;starDots:.1,.9,.2,-12'),
t('Torn cream','#d7a7b6','','torn','#9b5c72','hero','polaroid','in bloom','starPink:.08,.62,.26,-15;starDots:.14,.7,.18,10;spiral:.9,.2,.09,0;starChrome:.86,.86,.12,0'),
t('Stationery desk','#cfd4cd','grid','frame','#556b5d','stack','slim','make it happen','binderclip:.3,.14,.18,-6;tack:.82,.25,.09,0;paperclip:.86,.66,.14,30'),
t('Pressed flowers','#f8efe9','floral','','#d98c9f','column','tape','grow gently','flower:.14,.14,.2,0;flower:.86,.9,.14,20'),
t('Pink gingham','#fff6f7','gingham','','#e48aa2','grid','polaroid','sweet things','bow:.5,.15,.22,0;heart:.9,.82,.11,12'),
t('Newsprint','#e6e1d3','news','','#a33','stack','slim','headline news','tapeKraft:.2,.14,.28,-12;spiral:.85,.3,.1,0'),
t('Polaroid wall','#e9e4de','','frame','#fff','scatter','polaroid','memories to make','pinSilver:.3,.15,.08,0;pinPink:.72,.28,.08,0;pinBlue:.68,.57,.08,0'),
t('Cork pinboard','#c99c6e','cork','wood','#855','grid','polaroid','pinned goals','pinPink:.29,.23,.09,0;pinPearl:.71,.23,.09,0;pinBlue:.29,.51,.09,0;tack:.71,.51,.08,0'),
t('Monochrome','#f1f1ef','','frame','#1c1c1c','column','none','focus','doodle:.86,.1,.09,0'),
t('Night wishes','#d9d4ea','stars','frame','#fff','hero','slim','moon and back','moon:.82,.14,.18,0;starChrome:.14,.2,.11,15;starChrome:.9,.6,.08,-10'),
t('Bullet journal','#fdfaf2','dots','spine','#6d8b74','grid','none','monthly intentions','heart:.86,.12,.09,8;tapeKraft:.5,.8,.3,3'),
t('Retro collage','#efd9a7','','blocks','#d4694c','diary','slim','big summer','starDots:.16,.42,.2,-15;spiral:.82,.56,.16,0'),
t('Mixed media','#e4ddd6','lines','blocks','#c99aa6','hero','tape','made by me','pinPearl:.5,.26,.09,0;safetypin:.12,.55,.18,-30;flower:.88,.9,.17,0;tapePink:.85,.1,.3,35')];
export function compose(n:number,W:number,H:number):Item[]{
 const T=TEMPLATES[n],m=Math.min(W,H),land=W>H,ratio=Math.max(W,H)/m,k=Math.min(1,.62+(ratio-1)*.5);
 const at=(x:number,y:number)=>land?{x:y*W,y:x*H}:{x:x*W,y:y*H};
 const photos:Item[]=L[T.layout].map(([x,y,w,r])=>({id:uid(),kind:'photo',...at(x,y),w:w*m*k,h:w*m*k*(T.frame==='polaroid'?1.2:1),r,frame:T.frame,zoom:1,cx:.5,cy:.5,fromTpl:true}));
 const title:Item={id:uid(),kind:'text',x:W/2,y:H*.075,w:m*.72,h:m*.14,r:-1,text:T.title,font:'Caveat',fs:m*.09,color:'#33272c',card:T.pattern==='news'||T.mat==='header'||T.mat==='blocks'?'note':'none',fromTpl:true};
 const decos:Item[]=T.deco.split(';').map(s=>{const[k2,v]=s.split(':'),[x,y,w,r]=v.split(',').map(Number);return{id:uid(),kind:'deco',deco:k2,x:x*W,y:y*H,w:w*m,h:w*m,r,fromTpl:true}});
 return[...photos,title,...decos];
}
