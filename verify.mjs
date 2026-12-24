import assert from 'node:assert/strict'
import {readFileSync, readdirSync, existsSync, statSync} from 'node:fs'
import {dirname, resolve, sep} from 'node:path'
import {fileURLToPath} from 'node:url'
import {Script} from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const root=resolve('dist')
import {siteOrigin as origin} from './source/data.mjs'
import {contact,work} from './source/data.mjs'
const email=contact.email
const text=f=>readFileSync(resolve(root,f),'utf8')
const routes=['index.html','work/vectormind/index.html','work/retrieval-intelligence-platform/index.html','work/ml-pipeline-monitor/index.html','work/nyaysaathi/index.html','work/earningslens/index.html','work/adaptive-rag/index.html','work/equipilot-ai/index.html','404.html']
const assets=['Aryan_Kondekar_Resume.pdf','DMMono_400Regular.woff','Inter_400Regular.woff','Inter_700Bold.woff','artwork.webp','dm-mono-license.txt','drift.svg','inter-license.txt','mark.svg','search.svg','site.css','site.js','language.svg','signals.svg','routes.svg','layers.svg']
const wanted=[...routes,'robots.txt','sitemap.xml',...assets.map(f=>'assets/'+f)]
function list(dir=''){
 const out=[]
 for (const e of readdirSync(resolve(root,dir),{withFileTypes:true})){
   const f=dir+e.name
   assert(!e.isSymbolicLink(),'Unexpected symbolic link '+f)
   if(e.isDirectory())out.push(...list(f+'/'))
   else out.push(f)
 }
 return out
}
assert.deepEqual(list().sort(),wanted.sort(),'Unexpected or missing files in dist. Review the diff. Do not publish unknown files.')
const map=text('sitemap.xml'), robots=text('robots.txt')
assert(robots.includes('Sitemap: '+origin+'/sitemap.xml')&&robots.includes('Allow: /'))
assert.equal((map.match(/<loc>/g)||[]).length,8)
assert(!map.includes('chatgpt.site'))
let checked=0
for(const route of routes){
 const html=text(route),url=origin+'/'+route.replace(/index\.html$/,'')
 assert(!/chatgpt\.site|C\+\+|\bDSA\b|data structures and algorithms|inframesh|undefined/i.test(html),route)
 assert.equal((html.match(/<h1(?: |>)/g)||[]).length,1)
 assert(html.includes('<link rel="canonical" href="'+url+'">'),route+' canonical URL')
 assert.equal(map.includes('<loc>'+url+'</loc>'),route!=='404.html')
 assert.equal(html.includes('name="robots" content="noindex"'),route==='404.html')
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
 assert.equal(ids.length,new Set(ids).size,route+' duplicate id')
 const links=[...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(m=>m[1].replaceAll('&amp;','&'))
 const mail=links.filter(s=>s.startsWith('mailto:'))
 const gmail=new URL(links.find(x=>x.startsWith('https://mail.google.com/')))
 assert.equal(mail.length,2)
 assert.equal(gmail.searchParams.get('to'),email)
 assert.equal(gmail.searchParams.get('view'),'cm')
 assert(html.includes('>'+email+'</a>')&&html.includes('id="copy-feedback" aria-live="polite"'))
 for(const m of mail){
  const a=new URL(m)
  assert.equal(a.pathname,email)
  assert(a.searchParams.get('subject'))
  assert.equal(a.searchParams.get('subject'),gmail.searchParams.get('su'))
 }
 assert(links.some(l=>l.endsWith('/assets/Aryan_Kondekar_Resume.pdf')))
 if(route.startsWith('work/'))assert(html.includes('type="range"')&&html.includes('<output'))
 for(const href of links){
   if(/^(https:|mailto:)/i.test(href)){new URL(href);continue}
   const [path,frag]=href.split('#')
   const source=resolve(root,route)
   let target=path?resolve(path.startsWith('/')?root:dirname(source),path.replace(/^\//,'')):source
   assert(target===root||target.startsWith(root+sep))
   if(existsSync(target)&&statSync(target).isDirectory())target=resolve(target,'index.html')
   assert(existsSync(target),route+' is missing '+href)
   if(frag)assert(readFileSync(target,'utf8').includes('id="'+frag+'"'),route+' anchor '+frag)
   checked++
 }
}
for(const f of assets)assert(statSync('dist/assets/'+f).size>0,f)
for(const ref of text('assets/site.css').matchAll(/url\("([^"]+)"\)/g))assert(assets.includes(ref[1]))
new Script(text('assets/site.js'))
const pdf=readFileSync('dist/assets/Aryan_Kondekar_Resume.pdf')
assert.equal(pdf.subarray(0,5).toString(),'%PDF-')
assert(pdf.subarray(-64).toString().includes('%%EOF'))
const config=JSON.parse(readFileSync('vercel.json','utf8'))
assert.equal(config.outputDirectory,'dist')
assert.equal(config.trailingSlash,true)
for(const r of config.redirects)assert.equal(r.destination,'/assets/Aryan_Kondekar_Resume.pdf')
const home=text('index.html')
assert.equal((home.match(/aria-label="Case study for /g)||[]).length,7)
assert.equal((home.match(/class="other"/g)||[]).length,4)
const cases=routes.filter(path=>path.startsWith('work/'))
for(const [i,route] of cases.entries()){
 const h=text(route)
 const slug=route.split('/')[1]
 assert(home.includes('href="./work/'+slug+'/"'))
 assert(h.includes('href="../'+cases[(i+1)%cases.length].split('/')[1]+'/"'))
 assert.equal(work[i].slug,slug)
 const repo=contact.github+'/'+work[i].repo
 assert(h.includes('href="'+repo+'"'),slug+' repository')
 assert(h.includes('href="'+repo+'/blob/'),slug+' source')
 assert(h.includes('href="'+contact.linkedin+'"')&&h.includes('href="'+contact.x+'"'))
 assert(h.includes('<h1>'+work[i].title+'</h1>'))
 assert.equal((h.match(/data-lab="/g)||[]).length,1)
 assert(!h.includes("expired at 60 seconds."))
 assert.equal((h.match(/<input disabled /g)||[]).length,1)
}
console.log('PASS | '+routes.length+' pages | '+checked+' internal references | 7 linked case studies | 1 PDF | contact URLs | metadata | deployment files')
console.log('Check the deployed preview in a browser before approving production. External destinations and mail delivery require separate checks.')
