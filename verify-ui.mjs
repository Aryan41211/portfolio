// Local unit checks against the bundled script. These use controlled test doubles, independent of browser permissions.
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const js=readFileSync(new URL('./dist/assets/site.js',import.meta.url),'utf8')
import {contact} from './source/data.mjs'
const email=contact.email
function element(textContent='') {
 const listeners={}
 return {listeners,dataset:{},textContent,setAttribute(){},addEventListener(k,cb){listeners[k]=cb},classList:{toggle(){},add(){},remove(){}},querySelector(){return element()}}
}
for (const mode of ['allowed','denied','missing']){
 const nodes=Object.fromEntries(['.menu','.mast','#theme',"meta[name='theme-color']",'#copy','#email-address','#copy-feedback'].map(x=>[x,element()]))
 nodes['#email-address'].textContent=email
 let selected, clipboardVal,timer
 const labs=['rank','cache','drift','language','trend','rewrite','margin'].map(n=>{
   const route={rank:'vectormind',cache:'retrieval-intelligence-platform',drift:'ml-pipeline-monitor',language:'nyaysaathi',trend:'earningslens',rewrite:'adaptive-rag',margin:'equipilot-ai'}[n]
   const html=readFileSync(new URL('./dist/work/'+route+'/index.html',import.meta.url),'utf8')
   assert(html.includes('data-lab="'+n+'"'))
   const l=element();l.dataset.lab=n
   const v={input:element(),'label b':element(),output:element()}
   for(const key of ['input','normal','trend','question','revenue','ratio'])v['[data-'+key+']']=element()
   v.input.value=html.match(/<input[^>]+ value="([^"]+)"/)[1]
   l.values=v
   l.querySelector=k=>v[k]
   l.querySelectorAll=()=>['9','7','4','2','5'].map(element)
   return l
 })
 const doc={querySelector:s=>nodes[s],querySelectorAll:k=>k==='.lab'?labs:[],documentElement:element(),addEventListener(){},createRange:()=>({selectNodeContents:e=>{selected=e.textContent}})}
 const navigator=mode==='missing'?{}:{clipboard:{writeText:async v=>{if(mode==='denied')throw Error('denied');clipboardVal=v}}}
 const context={navigator,document:doc,window:{getSelection:()=>({removeAllRanges(){},addRange(){}})},location:{protocol:'https:'},clearTimeout(){},setTimeout(cb){timer=cb}}
 runInNewContext(js,context)
 const c=nodes['#copy'],fb=nodes['#copy-feedback']
 await c.listeners.click()
 assert.equal(c.disabled,false)
 if(mode==='allowed'){
 assert.equal(clipboardVal,email)
 assert.equal(c.textContent,'Copied')
 assert.equal(fb.textContent,'Email address copied.')
 timer()
 assert.equal(fb.textContent,'')
 }else{
 assert.equal(selected,email)
 assert.match(fb.textContent,/Select the address/)
 assert.equal(c.textContent,'Copy email')
 }
 let count=0
 for(const [idx,values]of [
  [[1,/^Miss/],[2,/Hit. Caption 7/],[3,/Both correct/],[5,/Both correct/]],
  [[0,/60 seconds left/],[59,/1 second left/],[60,/Still valid at exactly 60 seconds/],[61,/fresh search/],[90,/fresh search/]],
  [[0.05,/^Alert/],[0.12,/equals/],[0.25,/^No alert/]],
  [[1,/salary not paid/],[2,/land/],[3,/police station/],[4,/wrongful termination/]],
  [[1,/3.0 points/],[4,/Opposite directions/],[5,/no change/],[6,/0.5 points/],[10,/Both scores rise/]],
  [[0,/Both rewrites/],[1,/One rewrite/],[2,/Generate with/]],
  [[0,/Margin unavailable/],[20,/margin is 100%/],[60,/margin is 33.3%/],[100,/margin is 20%/],[200,/margin is 10%/]]
 ].entries())for(const [input,pattern] of values){
  const v=labs[idx].values
  v.input.value=String(input)
  v.input.listeners.input()
  assert.match(v.output.textContent,pattern)
  if(idx===6)assert.equal(v['[data-ratio]'].textContent,input===0?'N/A':(Number((2000/input).toFixed(1))+'%'))
  assert(!/NaN|Infinity|undefined/.test(v.output.textContent))
  count++
 }
 console.log('Production JS with simulated UI | copy '+mode+' tested, '+count+' slider cases passed')
}
