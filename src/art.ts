const uri=(w:number,h:number,b:string)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg>`);
const star='M50 4 62 36 96 38 69 60 79 94 50 74 21 94 31 60 4 38 38 36Z';
const S=(f:string,x='')=>`<path d="${star}" fill="${f}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${x}`;
const pin=(c:string)=>`<ellipse cx="60" cy="72" rx="24" ry="12" opacity=".2"/><path d="M50 56 46 92" stroke="#999" stroke-width="4"/><circle cx="50" cy="42" r="30" fill="${c}"/><circle cx="40" cy="32" r="9" fill="#fff" opacity=".7"/>`;
const tape=(c:string,p='')=>`<path d="M4 34 96 30 92 40 97 50 92 66 4 70 9 58 3 48Z" fill="${c}" opacity=".78"/>${p}`;
const line=(d:string,c:string,w=5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const DECOS:Record<string,string>={
pinPink:pin('#d9708f'),pinSilver:pin('#a8adb3'),pinPearl:pin('#eee6de'),pinBlue:pin('#5b76a8'),
tack:'<circle cx="52" cy="54" r="34" opacity=".2"/><circle cx="50" cy="50" r="34" fill="#b58a48"/><circle cx="50" cy="50" r="20" fill="#d8b679"/>',
paperclip:line('M35 30V75a15 15 0 0 0 30 0V22a11 11 0 0 0-22 0V70a5 5 0 0 0 10 0V32','#8d9299'),
binderclip:line('M35 50 40 14H60L65 50','#aaa',7)+'<path d="M14 48H86L94 84H6Z" fill="#2d2a2c"/>',
safetypin:line('M20 75 75 20a8 8 0 0 1 11 11L32 80a10 10 0 1 1-12-5L80 38','#a3937a'),
tapePink:tape('#eeb4c2',line('M20 34V68M45 33V68M70 32V66','#fff',7)),
tapeKraft:tape('#c9ab85'),
starPink:S('#e9a9b8',`<path d="${star}" fill="none" stroke="#fff" stroke-dasharray="4 4" transform="translate(10 10) scale(.8)"/>`),
starDots:S('#f4ece2','<g fill="#222"><circle cx="50" cy="28" r="3"/><circle cx="38" cy="50" r="3"/><circle cx="62" cy="50" r="3"/><circle cx="50" cy="66" r="3"/><circle cx="24" cy="42" r="3"/><circle cx="76" cy="42" r="3"/></g>'),
starChrome:'<linearGradient id="g" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#8b9097"/><stop offset="1" stop-color="#eee"/></linearGradient>'+S('url(#g)'),
doodle:line(star,'#4a3b42',3),
spiral:line('M50 50a5 5 0 0 1 10 0a10 10 0 0 1-20 0a15 15 0 0 1 30 0a20 20 0 0 1-40 0a25 25 0 0 1 50 0','#7a1f2e'),
heart:line('M50 85C5 55 8 20 30 18c12 0 18 9 20 16 2-7 8-16 20-16 22 2 25 37-20 67Z','#c65f7c'),
bow:line('M50 45C20 10 5 35 15 55S45 55 50 45C80 10 95 35 85 55S55 55 50 45L30 90M50 45 70 90','#d68ca0'),
flower:'<g fill="#e7a5b4"><circle cx="50" cy="24" r="18"/><circle cx="76" cy="43" r="18"/><circle cx="66" cy="73" r="18"/><circle cx="34" cy="73" r="18"/><circle cx="24" cy="43" r="18"/></g><circle cx="50" cy="50" r="14" fill="#f3d57c"/>',
moon:'<path d="M65 8a44 44 0 1 0 27 66A36 36 0 0 1 65 8Z" fill="#d9bd72"/>'};
export const decoUri=(k:string)=>uri(100,100,DECOS[k]);

/** Background = paper colour + printed pattern + mat + crumple grain, drawn at exact output size. */
export function bgUri(W:number,H:number,paper:string,pattern:string,mat:string,accent:string){
 const u=Math.min(W,H)/100, full=`width="${W}" height="${H}"`;
 const tile=(s:number,b:string)=>`<pattern id="p" width="${s*u}" height="${s*u}" patternUnits="userSpaceOnUse"><g transform="scale(${u})">${b}</g></pattern><rect ${full} fill="url(#p)"/>`;
 const P:Record<string,string>={
  dots:tile(3,'<circle cx="1.5" cy="1.5" r=".22" fill="#555"/>'),
  grid:tile(4,'<path d="M0 0H4M0 0V4" stroke="#56606e" stroke-width=".22" opacity=".55" fill="none"/>'),
  lines:tile(5,'<path d="M0 4H5" stroke="#6b87a8" stroke-width=".2" opacity=".6"/>'),
  gingham:tile(10,`<path d="M0 0H5V10H0ZM0 0H10V5H0Z" fill="${accent}" opacity=".35"/>`),
  stars:tile(30,`<path d="${star}" fill="${accent}" opacity=".45" transform="translate(2 3) scale(.14)"/><path d="${star}" fill="${accent}" opacity=".3" transform="translate(19 19) rotate(18) scale(.07)"/>`),
  floral:tile(24,`<g fill="${accent}" opacity=".45" transform="translate(6 6)"><circle r="2" cy="-2.4"/><circle r="2" cx="2.4"/><circle r="2" cy="2.4"/><circle r="2" cx="-2.4"/></g><path d="M16 18q4-4 6 0q-3 4-6 0" fill="#8a9a78" opacity=".4"/>`),
  doodle:tile(36,`<g fill="none" stroke="${accent}" stroke-width=".4"><path d="M4 8q4-6 8 0t8 0M26 22a3 3 0 1 0 1 0"/><path d="${star}" transform="translate(6 20) scale(.09)" stroke-width="4"/></g>`),
  cork:tile(9,'<g fill="#7b5332" opacity=".45"><circle cx="1" cy="2" r=".5"/><circle cx="5" cy="1" r=".3"/><circle cx="7" cy="6" r=".7"/><circle cx="3" cy="7" r=".35"/><circle cx="4" cy="4" r=".2"/></g>'),
  news:tile(26,'<path d="M1 3H24" stroke="#333" stroke-width="1.4" opacity=".35"/><path d="M1 7H12M1 9H12M1 11H11M1 13H12M1 15H10M14 7H25M14 9H25M14 11H23M14 13H25M14 15H25M1 19H25M1 21H20" stroke="#333" stroke-width=".5" opacity=".25"/>'),
  draft:tile(20,'<path d="M0 0H20M0 0V20" stroke="#39587c" stroke-width=".25" fill="none"/><path d="M0 5H20M0 10H20M0 15H20M5 0V20M10 0V20M15 0V20" stroke="#39587c" stroke-width=".08" fill="none"/>')};
 const torn=(m:number)=>{const p:string[]=[],n=30,j=(i:number)=>((i*37)%11-5)*u*.22;
  for(let i=0;i<=n;i++)p.push(`${m+(W-2*m)*i/n},${m+j(i)}`);for(let i=1;i<=n;i++)p.push(`${W-m+j(i+3)},${m+(H-2*m)*i/n}`);
  for(let i=1;i<=n;i++)p.push(`${W-m-(W-2*m)*i/n},${H-m+j(i+7)}`);for(let i=1;i<n;i++)p.push(`${m+j(i+5)},${H-m-(H-2*m)*i/n}`);return p.join(' ')};
 const M:Record<string,string>={
  torn:`<polygon points="${torn(7*u)}" fill="#f4efe6" stroke="#fff" stroke-width="${u}"/>`,
  header:`<rect width="${W}" height="${10*u}" fill="#34394d"/><path d="M0 ${13*u}H${W}M0 ${H-3*u}H${W}" stroke="#222" stroke-width="${.4*u}"/>`,
  frame:`<rect x="${3*u}" y="${3*u}" width="${W-6*u}" height="${H-6*u}" fill="none" stroke="${accent}" stroke-width="${1.2*u}"/>`,
  wood:`<rect width="${W}" height="${H}" fill="none" stroke="#8b603d" stroke-width="${7*u}"/>`,
  spine:`<path d="M${9*u} 0V${H}" stroke="${accent}" stroke-width="${.4*u}"/>`+Array.from({length:14},(_,i)=>`<circle cx="${4*u}" cy="${(i+.5)*H/14}" r="${1.5*u}" fill="#453c3c"/>`).join(''),
  blocks:`<path d="M0 0H${W*.6}L${W*.52} ${H*.36}L0 ${H*.3}Z" fill="${accent}"/><path d="M${W} ${H}H${W*.3}L${W*.4} ${H*.7}L${W} ${H*.62}Z" fill="#5d7d86"/>`};
 const grain=`<filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${.035/u*3}" numOctaves="4" seed="7"/><feDiffuseLighting surfaceScale="${2.5*u/5}" lighting-color="#fff"><feDistantLight azimuth="45" elevation="60"/></feDiffuseLighting></filter><rect ${full} filter="url(#n)" opacity=".22" style="mix-blend-mode:multiply"/>`;
 return uri(W,H,`<rect ${full} fill="${paper}"/>${M.torn&&mat==='torn'?'':P[pattern]||''}${M[mat]||''}${mat==='torn'?'':''}${grain}`);
}
