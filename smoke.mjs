import {makeServer} from './preview.mjs'
import {work} from './source/data.mjs'
import assert from 'node:assert/strict'
import {once} from 'node:events'
const server=makeServer()
server.listen(0,'127.0.0.1')
await once(server,'listening')
let count=0
const base='http://127.0.0.1:'+server.address().port
async function check(path,status,pattern){
 const res=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(5000)})
 assert.equal(res.status,status,path)
 if(pattern)assert.match(res.headers.get('content-type'),pattern,path)
 count++
 return res
}
try{
 const home=await (await check('/',200,/text\/html/)).text()
 for(const [i,p] of work.entries()){
  assert.ok(home.includes('Case study for '+p.title))
  const url='/work/'+p.slug+'/'
  const doc=await (await check(url,200,/text\/html/)).text()
  assert(doc.includes('<h1>'+p.title+'</h1>')&&doc.includes('href="../'+work[(i+1)%work.length].slug+'/"'))
  assert.equal((await check(url.slice(0,-1),308)).headers.get('location'),url)
  assert.equal(doc,await (await check(url+'index.html',200,/text\/html/)).text())
 }
 const pdf='/assets/Aryan_Kondekar_Resume.pdf'
 const bytes=await (await check(pdf,200,/application\/pdf/)).arrayBuffer()
 assert.equal(Buffer.from(bytes).subarray(0,5).toString(),'%PDF-')
 for(const old of ['/Resume_Aryan.pdf','/Resume04.pdf','/Aryan_Kondekar_Resume.pdf'])assert.equal((await check(old,307)).headers.get('location'),pdf)
 for(const bad of ['/work/unknown/','/source/data.mjs','/AGENTS.md','/private/test.txt','/package.json','/assets/unknown.svg'])assert((await (await check(bad,404,/text\/html/)).text()).includes('<h1>Page not found</h1>'))
 for(const [url,type]of [['/assets/site.css',/text\/css/],['/assets/site.js',/javascript/],['/assets/artwork.webp',/image\/webp/],['/sitemap.xml',/xml/],['/robots.txt',/text\/plain/]])await (await check(url,200,type)).arrayBuffer()
 console.log('PASS | '+count+' loopback HTTP checks including seven deep links, PDF, redirects and missing pages')
}finally{server.close();server.closeAllConnections()}
