const round = n => n.toFixed(2)
const layer = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('')
const frame = (art,fill) => `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="300" viewBox="0 0 960 300" preserveAspectRatio="xMidYMid slice"><rect width="960" height="300" fill="${fill}"/>${art}</svg>`
const cross=(x,y)=>`<path d="M${x-10} ${y}h20m-10 -10v20" stroke="white" opacity=".85" stroke-width="1.5"/>`
// An abstract, converging bundle of threads. The positions carry no measurements.
export function search(){
 const grid = `<defs><pattern id="g" patternUnits="userSpaceOnUse" width="11" height="11"><circle cx="1" cy="1" r="0.9" fill="#b1d6ff" opacity=".47"/></pattern></defs><rect width="960" height="300" fill="url(#g)"/>`
 let lines = layer(100,i=>{
   let k=i/99, y=26+246*k, lift=Math.sin(k*3.1415)*110
   return `<path d="M-8 ${round(y)} C 181 ${round(y-lift*1.25+42)} 202 ${round(316-310*k)} 439 ${round(149+13*Math.sin(k*Math.PI*2))} S 665 ${round(35+302*k+lift)} 970 ${round(17+259*k)}" stroke="${i%11===0?'white':'#bddcff'}" stroke-width="${i%11===0?1.7:0.93}" opacity="${round(.50+.29*k)}" fill="none"/>`
 })
 const lens=`<g transform="translate(444 150)"><circle r="82" stroke="white" opacity=".55" fill="none" stroke-dasharray="3 5"/><circle r="59" stroke="white" opacity=".82" fill="none" stroke-width="1.5"/><circle r="38" fill="#0c40df" stroke="white"/><circle r="7" fill="white"/></g>`
 return frame(grid+lines+lens+cross(39,43)+cross(919,257),'#133fe4')
}
export function drift(){
 const grid=`<defs><pattern id="d" patternUnits="userSpaceOnUse" width="6" height="6"><circle cx="2.4" cy="2.4" r="1.2" fill="#0038d3"/></pattern><pattern id="g" patternUnits="userSpaceOnUse" width="30" height="30"><path d="M0 0H30 M0 0V30" fill="none" stroke="#6585da" stroke-width="1.35" opacity=".32"/></pattern></defs><rect width="960" height="300" fill="url(#g)"/>`
 const ridge=(mu,sd,h,k)=>layer(121,i=>`${i?'L':'M'} ${i*8} ${round(252-h*Math.exp(-((i*8-mu)**2)/(2*sd*sd))*(1-k))}`)
 const family = (m,w,h,col) => layer(40,i=> `<path d="${ridge(m+(i-20)*0.6,w-i*.9,h,i/54)}" fill="none" stroke="${col}" opacity=".68" stroke-width="1.1"/>`)
 return frame(grid+`<path d="${ridge(344,122,201,0)} L960 252H0Z" fill="url(#d)"/>`+family(347,123,199,'#335fd5')+family(591,98,185,'#1435bb')+`<path d="M0 252H960M334 40V262M589 40V262" fill="none" stroke="#152668" stroke-width="1.6" stroke-dasharray="5 6"/><circle cx="334" cy="51" r="8" stroke="#1139c6" stroke-width="3" fill="white"/><circle cx="589" cy="67" r="8" stroke="#1139c6" stroke-width="3" fill="white"/>`,'#e3ebff')
}
// Four geometric studies. All graphics are decorative, with no implicit data scale.
const dotPaper = (color,step=13) => `<defs><pattern id="dots" width="${step}" height="${step}" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".95" fill="${color}"/></pattern></defs><rect width="960" height="300" fill="url(#dots)" opacity=".52"/>`
const scope = (x,y,col,sz=6) => `<circle cx="${x}" cy="${y}" r="${sz+6}" fill="none" stroke="${col}" opacity=".46"/><circle cx="${x}" cy="${y}" r="${sz}" fill="${col}"/>`
export function language(){
 const fan=layer(49,i=>{
  const t=i/48
  return `<path d="M480 ${225+t*43} C ${390-70*t} ${58+106*t} ${310-130*t} ${32+202*t} ${186-214*t} ${71+157*t}" stroke="${i%8===0?'#0b2689':'#194ffa'}" stroke-width="${i%8===0?1.7:1.05}" opacity=".88" fill="none"/>`
 })
 const center=`<path d="M480 20V280" stroke="#1446bb" stroke-dasharray="2 5" stroke-width="1.2"/>${scope(480,110,'#2148e5',6)}`
 const pages=layer(16,i=>`<path d="M${256+i*13} 46 Q${378+i*5} 81 480 211 Q${582-i*5} 81 ${704-i*13} 46" stroke="#416eff" stroke-width=".9" fill="none" opacity=".54"/>`)
 return frame(dotPaper('#7093e1')+pages+fan+`<g transform="translate(960 0) scale(-1 1)">${fan}</g>`+center,'#edf2ff')
}
export function signals(){
 const bars=layer(239,i=>{
  const x=4*i+4
  const pulse=(mu,sigma)=>Math.exp(-.5*((x-mu)/sigma)**2)
  const a=5+(27*pulse(80,30)+90*pulse(194,50)+50*pulse(344,23)+110*pulse(475,46)+97*pulse(694,60)+42*pulse(809,40)+60*pulse(910,24))*(.27+.75*Math.abs(Math.sin(i*1.712)*Math.cos(i*.428)))
  const b=6+(52*pulse(60,55)+84*pulse(237,41)+49*pulse(400,40)+106*pulse(529,44)+78*pulse(655,33)+84*pulse(798,50))*(.32+.7*Math.abs(Math.sin(i*.695)))
  return `<path d="M${x} 145v-${round(a)}" stroke="#bddeff" stroke-width="2.35"/><path d="M${x} 155v${round(b)}" stroke="#6e8dff" stroke-width="2.35"/>`
 })
 const lens=`<circle cx="480" cy="150" r="110" stroke="#b2d4ff" stroke-width="1.35" opacity=".65" stroke-dasharray="3 5" fill="none"/><clipPath id="lens"><circle cx="480" cy="150" r="93"/></clipPath><g clip-path="url(#lens)"><circle cx="480" cy="150" r="93" fill="#214cff"/><g transform="translate(-168 -52.5) scale(1.35)">${bars}</g></g><circle cx="480" cy="150" r="94" stroke="#f2f8ff" stroke-width="2" fill="none"/><path d="M480 25V275M0 150H960" stroke="#f1fcff" stroke-width="1" opacity=".7"/>`
 return frame(dotPaper('#5787f5',16)+bars+lens+cross(42,47)+cross(916,253),'#0a2167')
}
export function routes(){
 const braid=layer(3,j=>layer(23,i=>{
  const delta=i-11,y=150+(j-1)*93+delta*1.5,ink=['#b4e1ff','#ffffff','#92bcff'][j]
  return `<path d="M-5 ${150+(j-1)*34+delta*1.25} C140 ${170+delta+(j-1)*43} 198 ${150+delta} 263 ${150+delta*.3} C343 ${150+delta*.3} 345 ${y} 480 ${y} S617 ${150-delta*.35} 697 ${150-delta*.35} C782 ${150-delta} 838 ${134-delta+(j-1)*43} 969 ${150+(j-1)*34-delta*1.5}" stroke="${ink}" stroke-width="${i===11?1.85:.86}" fill="none" opacity="${i===11?1:.55}"/>`
 }))
 const stations=[[263,150],[480,57],[480,150],[480,243],[697,150]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i===2?22:16}" fill="#153ab8" stroke="white" stroke-width="1.3"/>${scope(x,y,'#fff',i===2?7:4)}`).join('')
 const grid=`<path d="M263 0V300M480 0V300M697 0V300" stroke="#d7e6ff" stroke-dasharray="2 5" opacity=".64"/>`
 return frame(dotPaper('#b6dcff',13)+grid+braid+stations+cross(38,43)+cross(922,257),'#204cdb')
}
export function layers(){
 const bg=layer(23,i=>`<path d="M${i*80-850} 0l980 300M${i*80-60} 0l-980 300" fill="none" stroke="#779aff" opacity=".37"/>`)
 const stacks=layer(4,i=>{
  const y=213-i*42
  const pts=`480,${y-60} 680,${y} 480,${y+60} 280,${y}`
  const body=`<polygon points="${pts}" fill="${['#0b267f','#1349eb','#739eff','#e3edff'][i]}" stroke="#143abd" stroke-width="1.5"/>`
  const mesh=layer(19,n=>{
    const k=(n+1)/20
    return `<path d="M${480-k*200} ${y-60+k*60}l200 60M${480+k*200} ${y-60+k*60}l-200 60" stroke="${i>1?'#184bea':'#9bcaff'}" opacity=".78" fill="none" stroke-width=".8"/>`
  })
  return body+mesh
 })
 const links=`<path d="M0 170H138L280 87M0 219H145L280 213M680 87L820 81H960M680 213L816 130H960M280 87v126M680 87v126" fill="none" stroke="#123fca" stroke-dasharray="5 4" stroke-width="1.5"/>`
 return frame(bg+links+stacks+scope(480,87,'#1035bb',7)+scope(144,219,'#2456ee')+scope(816,130,'#2456ee'),'#e2ebff')
}
