// Local preview only. No dependencies. Serve only generated pages and their assets.
import http from "node:http"
import {execFileSync} from "node:child_process"
import {readFileSync,readdirSync,lstatSync} from "node:fs"
import {dirname,join,extname,resolve} from "node:path"
import {fileURLToPath} from "node:url"
const here=dirname(fileURLToPath(import.meta.url))
const root=join(here,'dist')
const config=JSON.parse(readFileSync(join(here,'vercel.json'),'utf8'))
const oldPdfs=new Map(config.redirects.map(({source,destination})=>[source,destination]))
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8','.woff':'font/woff','.svg':'image/svg+xml','.pdf':'application/pdf','.webp':'image/webp'}
function signature(file) {
  const st=lstatSync(file)
  if(st.isSymbolicLink())throw new Error('Linked path in source')
  return st.isDirectory()?readdirSync(file).sort().map(s=>signature(join(file,s))).join('|'):file+':'+st.mtimeMs+':'+st.size
}
let previous
function refresh() {
  const next=signature(join(here,'source'))+signature(join(here,'build.mjs'))
  if(next===previous)return
  for(const script of ['build.mjs','verify.mjs'])execFileSync(process.execPath,[script],{cwd:here,stdio:'inherit'})
  previous=next
}
export function makeServer({rebuild=false}={}){
  if(rebuild)refresh()
  return http.createServer((req,res)=>{
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    function reply(code,body,type='text/plain; charset=utf-8'){
      res.writeHead(code,{'Content-Type':type})
      res.end(req.method==='HEAD'?undefined:body)
    }
    try {
      if(!['GET','HEAD'].includes(req.method))return reply(405,'Use GET or HEAD')
      const url=new URL(req.url,'http://127.0.0.1')
      const path=url.pathname
      if(rebuild&&(path.endsWith('/')||path.endsWith('.html')))refresh()
      const redirect=oldPdfs.get(path)
      if(redirect){res.setHeader('Location',redirect);return reply(307,'Redirecting to resume')}
      const validCases=new Set(readdirSync(join(root,'work'),{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>'/work/'+d.name))
      if(validCases.has(path)){res.setHeader('Location',path+'/'+url.search);return reply(308,'Use a trailing slash')}
      const asset=/^\/assets\/[a-zA-Z0-9_-]+\.(webp|woff|js|css|txt|svg|pdf)$/.test(path)
      const valid=asset || ['/','/index.html','/sitemap.xml','/robots.txt'].includes(path) ||
        (/^\/work\/[a-z0-9-]+\/(index\.html)?$/.test(path)&&validCases.has(path.replace(/\/(index\.html)?$/,'')))
      const missing=()=>reply(404,readFileSync(join(root,'404.html')),types['.html'])
      if(!valid)return missing()
      const file=join(root,path.slice(1)+(path.endsWith('/')?'index.html':''))
      try{
        if(!lstatSync(file).isFile())return missing()
        return reply(200,readFileSync(file),types[extname(file)])
      } catch(err){if(err.code==='ENOENT')return missing();throw err}
    } catch(error){
      console.error('Preview error:',error.message)
      reply(500,'Check the terminal for a build or file error. Save a correction, then refresh.')
    }
  })
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const port=Number(process.argv[2]||4173)
  if(!Number.isInteger(port)||port<1024||port>65535)throw Error("Choose a port between 1024 and 65535")
  const server=makeServer({rebuild:true})
  server.once("error",e=>{console.error(e.code==='EADDRINUSE'?'Port occupied. Try node preview.mjs 4174':e.message);process.exitCode=1})
  server.listen(port,"127.0.0.1",()=>console.log('Open http://127.0.0.1:'+port+'/  •  Edit source, save and refresh the page. Ctrl+C stops the preview.'))
}
