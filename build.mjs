import {copy} from './source/copy.mjs'
import {mkdirSync, readFileSync, writeFileSync, cpSync, existsSync, readdirSync, lstatSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {contact as me,work,featured,archive,siteOrigin as origin} from './source/data.mjs'
import {search,drift,language,signals,routes,layers} from './source/illustrations.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const path='dist'
if (new URL(origin).origin!==origin || !origin.startsWith('https://')) throw new Error('Choose a valid HTTPS origin in source/data.mjs')
const seen=new Set()
for(const {slug,repo} of work){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) throw new Error('Bad or duplicate slug '+slug)
  if(!/^[a-zA-Z0-9_.-]+$/.test(repo)) throw new Error('Bad repository name')
  seen.add(slug)
}
function noLinks(folder){
  if(!existsSync(folder))return
  if(lstatSync(folder).isSymbolicLink()) throw new Error('Refusing linked path '+folder)
  for(const x of readdirSync(folder,{withFileTypes:true})){
    if(x.isSymbolicLink()) throw new Error('Refusing linked path '+x.name)
    if(x.isDirectory())noLinks(folder+'/'+x.name)
  }
}
noLinks('source')
noLinks(path)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')


const output=(f,s)=>{mkdirSync(path+'/'+f.split('/').slice(0,-1).join('/'),{recursive:true});writeFileSync(path+'/'+f,s+'\n')}
cpSync('source/assets','dist/assets',{recursive:true})
for(const [name,make] of Object.entries({search,drift,language,signals,routes,layers})) output('assets/'+name+'.svg',make())
const up=`<svg class="arr" aria-hidden="true" viewBox="0 0 20 20"><path d="M4.5 15.5 15.5 4.5 M4.8 4.5h10.7v10.7" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
const down=`<svg class="arr" aria-hidden="true" viewBox="0 0 20 20"><path d="M10 2v15m-6-6 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`
const brand=`<svg aria-hidden="true" viewBox="0 0 90 46"><path d="M4 42 30 4H40V42H31V33H20L14 42ZM24 26H31V15ZM40 20 55 4H67L47 23 68 42H56L40 27Z" fill-rule="evenodd" fill="currentColor"/><rect x="73" y="28" width="13" height="13" rx="1" fill="var(--blue)"/></svg>`
const github=(repo='')=>me.github+(repo?'/'+repo:'')
const link=(text,url,klass='plain')=>`<a class="${klass}" href="${url}">${text} ${up}</a>`
const artwork=(id,base)=>id==='mountain'?`<div class="art mountain" aria-hidden="true"><img loading="eager" src="${base}assets/artwork.webp" width="1536" height="1024" alt=""></div>`:`<div class="art generated" aria-hidden="true"><img src="${base}assets/${id}.svg" alt="" width="960" height="300" loading="lazy"></div>`
const top=(base)=>`<a href="#content" class="skip">Skip to content</a>
<header class="shell mast" id="home">
 <a class="brand" href="${base}#home" aria-label="Aryan Kondekar, home">${brand}</a>
 <nav aria-label="Main menu" id="navigation">${[['Work','projects'],['Experience','experience'],['About','about'],['Contact','contact']].map(([n,slug])=>`<a href="${slug==='contact'?'':base}#${slug}">${n}</a>`).join('')}</nav>
 <a class="resume" href="${base}assets/Aryan_Kondekar_Resume.pdf" target="_blank" rel="noopener" aria-label="Résumé, PDF opens in a new tab">Résumé ${up}</a>
 <button class="menu" aria-expanded="false" aria-controls="navigation" aria-label="Open navigation" type="button"><span></span><span></span></button>
</header>`
const subject=encodeURIComponent('Hello Aryan — I saw your portfolio')
const emailLink='mailto:'+me.email+'?subject='+subject
const compose='https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to='+encodeURIComponent(me.email)+'&amp;su='+subject
const footer=(base)=>`<footer class="shell" id="contact" tabindex="-1" aria-labelledby="contact-title">
 <div class="reach">
  <h2 id="contact-title">Get in touch<span>.</span></h2>
  <div class="contact-body">
   <p>${esc(copy.contactCopy)}</p>
   <div class="mail"><a id="email-address" href="${emailLink}">${me.email}</a></div>
   <div class="contact-actions">
    <a class="primary" href="${emailLink}">Email me</a>
    <a class="gmail" href="${compose}" target="_blank" rel="noopener noreferrer" aria-label="Open a draft in Gmail in a new tab">Open Gmail</a>
    <button type="button" id="copy" hidden>Copy email</button>
   </div>
   <p role="status" id="copy-feedback" aria-live="polite" aria-atomic="true"></p>
  </div>
 </div>
 <div class="end"><a class="brand" href="${base}#home" aria-label="Home">${brand}</a><div class="social">${link('GitHub',me.github)}${link('LinkedIn',me.linkedin)}${link('X',me.x)}</div>
 <button id="theme" type="button" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.7" fill="none"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15Z" fill="currentColor"/></svg><span>Dark mode</span></button></div>
</footer>`
function doc(title,desc,base,slug,body){
 const url=origin+slug
 const schema={'@context':'https://schema.org','@type':'Person',name:me.name,url:origin+'/',sameAs:[me.github,me.linkedin,me.x]}
 return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>

<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#faf9f6">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${origin}/assets/artwork.webp"><meta property="og:image:alt" content="Aryan Kondekar’s portfolio with a blue knot and selected projects."><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="${base}assets/mark.svg">
<link rel="preload" href="${base}assets/Inter_700Bold.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${base}assets/site.css">
<script>try{if(localStorage.getItem("ak-theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}</script>
<script type="application/ld+json">${JSON.stringify(schema)}</script>
<script defer src="${base}assets/site.js"></script>
</head><body>${top(base)}<main id="content" class="shell" tabindex="-1">${body}</main>${footer(base)}</body></html>`
}
const intro=`<section class="hero" aria-labelledby="name">
<div class="intro">
 <p class="eyebrow location"><i aria-hidden="true"></i>Open to internships <span>/</span> Pune, India</p>
 <h1 id="name">Aryan Nitin<br>Kondekar<span class="dot" aria-hidden="true">.</span></h1>
 <p class="role">${esc(me.role)}</p>
 <p class="pitch">${esc(me.pitch)}</p>
 <div class="actions"><a class="primary" href="#projects">View projects ${down}</a>${link("GitHub",me.github)}</div>
</div>
<figure class="visual" aria-hidden="true">
 <div class="knot"><img alt="" src="./assets/artwork.webp" width="1536" height="1024" fetchpriority="high">
  <svg class="threads" viewBox="0 0 680 496" aria-hidden="true" fill="none">
   <path pathLength="1200" d="M240 355 C224 242 306 98 395 80 C532 51 496 250 386 302 C275 357 66 412 65 290 C62 178 302 104 480 221 C646 330 563 478 387 399 C291 356 252 289 240 219"/>
  </svg>
 </div>
 <figcaption class="eyebrow">Fig. 01 &nbsp; / &nbsp; Embedding space</figcaption>
</figure>
</section>`
const projects=`<section id="projects" class="selected" aria-labelledby="work-title">
 <div class="bar"><h2 id="work-title">Selected work</h2>${link("All repositories",me.github+'?tab=repositories')}</div>
 ${featured.map((p,i)=>`<article class="project">
  <div class="cover" aria-hidden="true">${artwork(p.art,'./')}</div>
  <div class="project-copy">
    <p class="eyebrow">0${i+1} &nbsp; / &nbsp; ${esc(p.category)}</p>
    <h3>${esc(p.title)}</h3><p class="summary">${esc(p.description)}</p>
    <a class="plain" href="./work/${p.slug}/" aria-label="Case study for ${esc(p.title)}">Case study ${up}</a>
  </div></article>`).join('')}
</section>
<section class="archive rule" aria-labelledby="more"><h2 id="more">More case studies</h2>
 ${archive.map(p=>`<a href="./work/${p.slug}/" class="other" aria-label="Case study for ${esc(p.title)}">
  ${artwork(p.art,'./')}<strong>${esc(p.title)}</strong><span class="short">${esc(p.description)}</span><span class="study-link">Case study ${up}</span></a>`).join('')}
</section>`
const bio=`<section class="split rule" id="experience">
<h2>Experience</h2><div>
<p class="eyebrow blue">March – May 2026</p>
<h3>Machine Learning Intern</h3><p class="company">Pratinik Infotech</p>
<p>${esc(copy.roleCopy)}</p>
<p>${esc(copy.alertsCopy)}</p>
</div></section>
<section class="split rule" id="about"><h2>About me</h2><div>
<p>${esc(copy.aboutCopy)}</p>
<div class="facts"><div id="education"><h3 class="eyebrow">Education</h3><p>B.Tech in Computer Science Engineering<br>Savitribai Phule Pune University<br>2024 – present</p></div>
<div id="skills"><h3 class="eyebrow">Tools I use</h3><p>Python, SQL and PyTorch<br>FAISS and FastAPI<br>Docker and pytest</p></div></div>
</div></section>`
output("index.html",doc(me.name+' | '+me.role,me.pitch+' Explore my projects in image search, document search and machine learning.','./','/',intro+projects+bio))
for(const [i,p] of work.entries()){
 const n=work[(i+1)%work.length],base='../../',slug='/work/'+p.slug+'/'
 const body=`<article class="case">
  <div class="case-top"><a href="../../#projects" class="back">All projects</a>${link('View repository',github(p.repo))}</div>
  <div class="lead"><p class="eyebrow blue">0${i+1} &nbsp; / &nbsp; ${esc(p.category)}</p><h1>${esc(p.title)}</h1><p>${esc(p.question)}</p></div>
  ${artwork(p.art,base)}
  <div class="reading"><p class="tools">${esc(p.tags)}</p>
  ${readFileSync('source/pages/'+p.slug+'.html','utf8').replace('<input ', '<input disabled ')}
  <div class="sources">${link('GitHub repository',github(p.repo))}<a class="plain" href="../../#${i<featured.length?'projects':'more'}">${i<featured.length?'Back to selected work':'Back to more case studies'}</a></div></div>
  <a class="next" href="../${n.slug}/"><small class="eyebrow">Next case study</small><span>${esc(n.title)} ${up}</span></a></article>`
 output(slug.slice(1)+'index.html',doc(p.title+' | '+me.name,p.description,base,slug,body))
}
output('404.html',doc('Page not found | Aryan Kondekar','Return to the portfolio.', '/','/404.html',`<div class="lead"><p class="eyebrow blue">404</p><h1>Page not found</h1><a class="plain" href="/#projects">Explore selected work</a></div>`).replace('<meta charset','<meta name="robots" content="noindex"><meta charset'))
output('robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml')
output('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...work.map(p=>'/work/'+p.slug+'/')].map(s=>'<url><loc>'+origin+s+'</loc></url>').join('\n')+'</urlset>')
console.log('Built the portfolio with',work.length,'case studies and',archive.length,'compact project rows for',origin)
