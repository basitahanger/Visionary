import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {inject} from '@vercel/analytics';
import {useStore} from './store';
import {TEMPLATES,compose} from './templates';
import {bgUri,decoUri} from './art';
import Editor from './Editor';
import '@fontsource/caveat';import '@fontsource/fraunces';import '@fontsource/dm-sans';
import './style.css';
inject();
/** Miniature of a template's real default composition. */
function Preview({n}:{n:number}){const T=TEMPLATES[n],W=360,H=540;
 return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={T.name}><image href={bgUri(W,H,T.paper,T.pattern,T.mat,T.accent)} width={W} height={H}/>
  {compose(n,W,H).map(i=><g key={i.id} transform={`translate(${i.x} ${i.y}) rotate(${i.r}) translate(${-i.w/2} ${-i.h/2})`}>
   {i.kind==='photo'?<><rect width={i.w} height={i.h} fill="#fdfcf8" stroke="#0002"/><rect x={i.w*.06} y={i.w*.06} width={i.w*.88} height={i.h-i.w*(i.frame==='polaroid'?.26:.12)} fill="#d9c9c6"/></>
   :i.kind==='deco'?<image href={decoUri(i.deco!)} width={i.w} height={i.h}/>
   :<text x={i.w/2} y={i.h*.65} textAnchor="middle" fontFamily="Caveat" fontSize={i.fs} fill={i.color}>{i.text}</text>}</g>)}</svg>}
function App(){
 const[page,setPage]=useState<'home'|'pick'|'edit'>('home');
 if(page==='edit')return <Editor home={()=>setPage('home')}/>;
 const choose=(n:number)=>{useStore.getState().setTemplate(n);setPage('edit')};
 return <div className="site">
  <nav><button className="brand" onClick={()=>setPage('home')}>Visionary</button><button onClick={()=>setPage('pick')}>Templates</button></nav>
  {page==='home'&&<section className="hero"><div><h1>Pin down the year you want.</h1><p>Add your photos, write your goals, stick on a few things, and take it home as a wallpaper. Your pictures never leave your device.</p>
   <button className="primary" onClick={()=>setPage('pick')}>Create your vision board</button></div>
   <div className="pile">{[14,7,3].map(n=><Preview key={n} n={n}/>)}</div></section>}
  <h2>{page==='home'?'A few of the styles':'Choose your paper'}</h2>
  <div className="gallery">{TEMPLATES.map((T,n)=>(page==='pick'||[0,8,11,18].includes(n))&&<button key={T.name} onClick={()=>choose(n)}><Preview n={n}/>{T.name}</button>)}</div>
 </div>}
createRoot(document.getElementById('root')!).render(<App/>);
