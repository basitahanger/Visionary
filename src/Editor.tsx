import {useEffect,useRef,useState} from 'react';
import {Stage,Layer,Group,Rect,Image as KImage,Text,Line,Transformer} from 'react-konva';
import type Konva from 'konva';
import {Undo2,Redo2,Download,Copy,Trash2,ArrowUp,ArrowDown,ZoomIn,ZoomOut,Maximize,X} from 'lucide-react';
import {useStore,type Item} from './store';
import {TEMPLATES,uid} from './templates';
import {bgUri,decoUri,DECOS} from './art';

function useImg(src?:string){const[img,set]=useState<HTMLImageElement>();
 useEffect(()=>{if(!src){set(undefined);return}let on=true;const i=new window.Image();i.onload=()=>on&&set(i);i.src=src;return()=>{on=false}},[src]);return img}

function Obj({i}:{i:Item}){
 const patch=useStore(s=>s.patch),img=useImg(i.kind==='photo'?i.src:i.deco?decoUri(i.deco):undefined);
 const{w,h}=i,pick=()=>useStore.setState({sel:i.id});
 const framed=i.frame&&i.frame!=='none',pad=framed?w*(i.frame==='slim'?.025:.06):0,bottom=i.frame==='polaroid'?w*.2:pad;
 const iw=w-pad*2,ih=h-pad-bottom;
 let crop;if(img&&i.kind==='photo'){const s=Math.max(iw/img.width,ih/img.height)*(i.zoom||1),cw=iw/s,ch=ih/s;
  crop={x:(img.width-cw)*(i.cx??.5),y:(img.height-ch)*(i.cy??.5),width:cw,height:ch}}
 const torn:number[]=[];if(i.card==='torn'){for(let k=0;k<=16;k++)torn.push(w*k/16,k%2?h*.05:0);for(let k=16;k>=0;k--)torn.push(w*k/16,h-(k%3)*h*.04)}
 const shadow={shadowColor:'#3b2a30',shadowBlur:w*.04,shadowOffsetY:w*.015,shadowOpacity:.25};
 return <Group id={i.id} x={i.x} y={i.y} offsetX={w/2} offsetY={h/2} rotation={i.r} draggable onMouseDown={pick} onTap={pick} onDragStart={pick}
  onDragEnd={e=>patch(i.id,{x:e.target.x(),y:e.target.y()})}
  onTransformEnd={e=>{const n=e.target,a=n.scaleX(),b=n.scaleY();n.scale({x:1,y:1});patch(i.id,{x:n.x(),y:n.y(),r:n.rotation(),w:w*a,h:h*b,fs:i.fs&&i.fs*a})}}>
  {i.kind==='photo'&&<>
   {framed&&<Rect width={w} height={h} fill="#fdfcf8" {...shadow}/>}
   <Rect x={pad} y={pad} width={iw} height={ih} fill="#d9d2ca"/>
   {img&&i.src?<KImage image={img} x={pad} y={pad} width={iw} height={ih} crop={crop}/>:<Text x={pad} y={pad} width={iw} height={ih} text="Add photo" align="center" verticalAlign="middle" fontFamily="DM Sans" fontSize={w*.08} fill="#62555a"/>}
   {i.frame==='tape'&&<Rect x={w*.32} y={-w*.05} width={w*.36} height={w*.11} fill="#e8b4c0" opacity={.75} rotation={-3}/>}
  </>}
  {i.kind==='deco'&&img&&<KImage image={img} width={w} height={h}/>}
  {i.kind==='text'&&<>
   {i.card==='note'&&<Rect width={w} height={h} fill="#fffaf0" {...shadow}/>}
   {i.card==='label'&&<Rect width={w} height={h} fill="#f3cbd3" cornerRadius={h*.12} {...shadow}/>}
   {i.card==='torn'&&<Line points={torn} closed fill="#f7f0e4" {...shadow}/>}
   <Rect width={w} height={h}/>
   <Text width={w} height={h} padding={w*.04} text={i.text} fontFamily={i.font} fontSize={i.fs} fill={i.color} align="center" verticalAlign="middle" lineHeight={1.15}/>
  </>}
 </Group>
}

const RATIOS:[string,number,number][]=[['Desktop 16:9',2560,1440],['Phone 9:19.5',1170,2532],['Instagram 4:5',1080,1350],['Square 1:1',2048,2048]];
const FONTS=['Caveat','Fraunces','DM Sans'];

export default function Editor({home}:{home:()=>void}){
 const s=useStore(),{doc,sel}=s,{W,H}=doc,item=doc.items.find(i=>i.id===sel);
 const[tab,setTab]=useState('Photos'),[zoom,setZoom]=useState(1),[box,setBox]=useState({w:600,h:600}),[msg,setMsg]=useState('');
 const[cw,setCw]=useState(W),[ch,setCh]=useState(H),[,setFonts]=useState(0);
 const wrap=useRef<HTMLDivElement>(null),stage=useRef<Konva.Stage>(null),tr=useRef<Konva.Transformer>(null);
 const bg=(T=TEMPLATES[doc.tpl],w=W,h=H)=>bgUri(w,h,T.paper,T.pattern,T.mat,T.accent);
 const bgImg=useImg(bg());
 const scale=Math.max(.02,Math.min((box.w-32)/W,(box.h-32)/H))*zoom;
 useEffect(()=>{const o=new ResizeObserver(([e])=>setBox({w:e.contentRect.width,h:e.contentRect.height}));o.observe(wrap.current!);
  Promise.all(FONTS.map(f=>document.fonts.load(`40px "${f}"`))).then(()=>setFonts(1));return()=>o.disconnect()},[]);
 useEffect(()=>{const n=sel?stage.current?.findOne('#'+sel):null;tr.current?.nodes(n?[n]:[])},[sel,doc]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if((e.target as HTMLElement).matches('input,textarea,select'))return;
   const a=useStore.getState(),k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
   if(mod&&k==='z'){e.preventDefault();e.shiftKey?a.redo():a.undo()}else if(mod&&k==='y'){e.preventDefault();a.redo()}
   else if(mod&&k==='d'){e.preventDefault();a.duplicate()}else if(k==='delete'||k==='backspace')a.remove();else if(k==='escape')useStore.setState({sel:null})};
  const leave=(e:BeforeUnloadEvent)=>e.preventDefault();
  addEventListener('keydown',key);addEventListener('beforeunload',leave);return()=>{removeEventListener('keydown',key);removeEventListener('beforeunload',leave)}},[]);

 const centre={x:W/2,y:H/2},m=Math.min(W,H);
 const addPhoto=(src:string,at?:{x:number;y:number})=>{if(item?.kind==='photo'&&!item.src&&!at)return s.patch(item.id,{src,fromTpl:false});
  s.add({id:uid(),kind:'photo',...(at||centre),w:m*.45,h:m*.54,r:-3,src,frame:'polaroid',zoom:1,cx:.5,cy:.5})};
 const download=(type:'png'|'jpeg')=>{const st=stage.current!;tr.current!.visible(false);st.size({width:W,height:H});st.scale({x:1,y:1});
  const c=st.toCanvas({pixelRatio:1});st.size({width:W*scale,height:H*scale});st.scale({x:scale,y:scale});tr.current!.visible(true);
  c.toBlob(b=>{if(!b)return setMsg('Export failed. Try a smaller canvas size.');const u=URL.createObjectURL(b),a=document.createElement('a');
   a.href=u;a.download=`${s.name||'vision-board'}.${type==='jpeg'?'jpg':'png'}`;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)},'image/'+type,.93)};
 const size=(w:number,h:number)=>{const f=(n:number)=>Math.min(4096,Math.max(320,Math.round(n)||320));s.resize(f(w),f(h));setCw(f(w));setCh(f(h));setZoom(1)};
 const set=(p:Partial<Item>,key:string)=>item&&s.patch(item.id,p,key+item.id);
 const range=(label:string,k:'zoom'|'cx'|'cy',min:number,max:number)=><label>{label}<input type="range" min={min} max={max} step=".01" value={item?.[k]??1} onChange={e=>set({[k]:+e.target.value},k)}/></label>;
 const Btn=({label,on,children,off}:{label:string;on:()=>void;children:React.ReactNode;off?:boolean})=><button title={label} aria-label={label} onClick={on} disabled={off}>{children}</button>;

 return <div className="editor">
  <header>
   <button className="brand" onClick={home}>Visionary</button>
   <input aria-label="Project name" value={s.name} onChange={e=>useStore.setState({name:e.target.value})}/>
   <Btn label="Undo" on={s.undo} off={!s.past.length}><Undo2/></Btn><Btn label="Redo" on={s.redo} off={!s.future.length}><Redo2/></Btn>
   <button className="primary" onClick={()=>download('png')}><Download/>PNG</button><button className="primary" onClick={()=>download('jpeg')}><Download/>JPEG</button>
  </header>
  <aside>
   <nav>{['Photos','Text','Stickers','Templates','Size'].map(t=><button key={t} aria-pressed={t===tab} onClick={()=>setTab(t)}>{t}</button>)}</nav>
   <div className="panel">
   {tab==='Photos'&&<>
    <label className="file">Upload photos<input type="file" accept="image/png,image/jpeg,image/webp,image/gif" multiple onChange={e=>{if(e.target.files)setMsg(s.upload(e.target.files));e.target.value=''}}/></label>
    <p>{s.assets.length?'Tap a photo to add it, or drag it onto the board. Select an empty frame first to fill it.':'No photos yet. They stay on this device, and an unsaved board is lost if you refresh.'}</p>
    <div className="thumbs">{s.assets.map(a=><div key={a}><img src={a} alt="Your upload" draggable onDragStart={e=>e.dataTransfer.setData('text/plain',a)} onClick={()=>addPhoto(a)}/><Btn label="Remove upload" on={()=>s.removeAsset(a)}><X/></Btn></div>)}</div></>}
   {tab==='Text'&&['Heading','Quote','Affirmation','Goal','Caption'].map((t,n)=><button key={t} onClick={()=>s.add({id:uid(),kind:'text',...centre,w:m*.6,h:m*.22,r:0,text:['My year','Bloom where you are','I am ready for this','This year I will','a happy day'][n],font:FONTS[n%3],fs:m*(n?.055:.1),color:'#33272c',card:['none','torn','note','note','label'][n]})}>Add {t.toLowerCase()}</button>)}
   {tab==='Stickers'&&<div className="thumbs">{Object.keys(DECOS).map(k=><button key={k} aria-label={k} title={k} onClick={()=>s.add({id:uid(),kind:'deco',deco:k,...centre,w:m*(k.startsWith('pin')||k==='tack'?.09:.2),h:m*(k.startsWith('pin')||k==='tack'?.09:.2),r:0})}><img src={decoUri(k)} alt=""/></button>)}</div>}
   {tab==='Templates'&&<div className="thumbs">{TEMPLATES.map((T,n)=><button key={T.name} aria-pressed={n===doc.tpl} onClick={()=>s.setTemplate(n)}><img src={bg(T,200,300)} alt=""/>{T.name}</button>)}</div>}
   {tab==='Size'&&<>{RATIOS.map(([n,w,h])=><button key={n} onClick={()=>size(w,h)}>{n} ({w}×{h})</button>)}
    <label>Width<input type="number" value={cw} onChange={e=>setCw(+e.target.value)}/></label><label>Height<input type="number" value={ch} onChange={e=>setCh(+e.target.value)}/></label>
    <button onClick={()=>size(cw,ch)}>Use custom size</button><p>320 to 4096 pixels per side.</p></>}
   {msg&&<p role="alert">{msg}</p>}
   </div>
  </aside>
  <main>
   <div className="canvas" ref={wrap} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const src=e.dataTransfer.getData('text/plain');if(!s.assets.includes(src))return;const r=stage.current!.container().getBoundingClientRect();addPhoto(src,{x:(e.clientX-r.left)/scale,y:(e.clientY-r.top)/scale})}}>
    <div className="sheet"><Stage ref={stage} width={W*scale} height={H*scale} scaleX={scale} scaleY={scale} onMouseDown={e=>e.target.name()==='bg'&&useStore.setState({sel:null})} onTap={e=>e.target.name()==='bg'&&useStore.setState({sel:null})}>
     <Layer><KImage name="bg" image={bgImg} width={W} height={H}/>{doc.items.map(i=><Obj key={i.id} i={i}/>)}</Layer>
     <Layer><Transformer ref={tr} keepRatio={item?.kind!=='text'} enabledAnchors={['top-left','top-right','bottom-left','bottom-right']} anchorSize={matchMedia('(pointer:coarse)').matches?22:11}/></Layer>
    </Stage></div>
   </div>
   <div className="zoom"><Btn label="Zoom out" on={()=>setZoom(z=>Math.max(.4,z/1.25))}><ZoomOut/></Btn><Btn label="Fit to screen" on={()=>setZoom(1)}><Maximize/></Btn><Btn label="Zoom in" on={()=>setZoom(z=>Math.min(4,z*1.25))}><ZoomIn/></Btn></div>
   {item&&<div className="context">
    <Btn label="Duplicate" on={s.duplicate}><Copy/></Btn><Btn label="Bring forward" on={()=>s.order(1)}><ArrowUp/></Btn><Btn label="Send backward" on={()=>s.order(-1)}><ArrowDown/></Btn><Btn label="Delete" on={s.remove}><Trash2/></Btn>
    {item.kind==='photo'&&<><select aria-label="Frame" value={item.frame} onChange={e=>{const f=e.target.value;set({frame:f,h:item.w*(f==='polaroid'?1.2:1)},'f')}}><option value="polaroid">Polaroid</option><option value="slim">Slim border</option><option value="tape">Taped</option><option value="none">No frame</option></select>
     {item.src&&<>{range('Crop zoom','zoom',1,3)}{range('Left / right','cx',0,1)}{range('Up / down','cy',0,1)}</>}</>}
    {item.kind==='text'&&<><textarea aria-label="Text" value={item.text} onChange={e=>set({text:e.target.value},'t')}/>
     <select aria-label="Font" value={item.font} onChange={e=>set({font:e.target.value},'ff')}>{FONTS.map(f=><option key={f}>{f}</option>)}</select>
     <select aria-label="Paper" value={item.card} onChange={e=>set({card:e.target.value},'c')}><option value="none">No paper</option><option value="note">Note card</option><option value="torn">Torn paper</option><option value="label">Pink label</option></select>
     <label>Size<input type="range" min={m*.02} max={m*.2} value={item.fs} onChange={e=>set({fs:+e.target.value},'fs')}/></label>
     <input type="color" aria-label="Text colour" value={item.color} onChange={e=>set({color:e.target.value},'col')}/></>}
   </div>}
  </main>
 </div>
}
