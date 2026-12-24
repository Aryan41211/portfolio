'use strict';
const one = (selector, scope = document) => scope.querySelector(selector);
const setMenu = (open, restore = false) => {
  const menu = one(".menu");
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
  one(".mast").classList.toggle("open",open);
  if (restore) menu.focus();
};
one(".menu").addEventListener("click", () => {
  const open = !one(".mast").classList.contains("open");
  setMenu(open);
  if(open) one("#navigation a").focus({preventScroll:true});
});
document.addEventListener("keydown",e => {
  if(e.key==="Escape" && one(".mast").classList.contains("open")) setMenu(false,true);
});
document.addEventListener("click",e => {
  if (one(".mast").classList.contains("open") && !e.target.closest(".menu")) setMenu(false);
});
one(".mast").addEventListener("focusout",e=>{
  if(e.relatedTarget && !one(".mast").contains(e.relatedTarget)) setMenu(false);
});
const desktop = window.matchMedia?.("(min-width: 761px)");
desktop?.addEventListener?.("change",()=>setMenu(false));
document.documentElement.classList.add('js');
const theme = one("#theme");
function renderTheme(){
  const dark = document.documentElement.dataset.theme === "dark";
  one("span",theme).textContent = dark ? "Light mode" : "Dark mode";
  one("meta[name='theme-color']").content = dark ? "#0a1222" : "#faf9f6";
}
theme.hidden=false;
renderTheme();
theme.addEventListener("click",()=>{
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme=next;
  try {localStorage.setItem("ak-theme",next)} catch {}
  renderTheme();
});
const copy = one('#copy');
const address = one('#email-address');
const feedback = one('#copy-feedback');
let copiedTimer;
copy.hidden = false;
copy.addEventListener('click', async () => {
  clearTimeout(copiedTimer);
  copy.disabled = true;
  const email = address.textContent.trim();
  feedback.textContent = '';
  try {
    await navigator.clipboard.writeText(email);
    copy.textContent = 'Copied';
    feedback.textContent = 'Email address copied.';
    copiedTimer = setTimeout(() => {
      copy.textContent = 'Copy email';
      feedback.textContent = '';
    }, 4000);
  } catch {
    copy.textContent = 'Copy email';
    feedback.textContent = 'Select the address above and copy it, or open Gmail.';
    const selection = window.getSelection?.();
    if (selection) {
      const range = document.createRange();
      range.selectNodeContents(address);
      selection.removeAllRanges();
      selection.addRange(range);
    }
  } finally {
    copy.disabled = false;
  }
});
for(const section of document.querySelectorAll('.lab')){
  const slider=one("input",section), label=one("label b",section), result=one("output",section);
  const render=()=>{
    const v=Number(slider.value);
    switch(section.dataset.lab){
      case "rank": {
        label.textContent=v;
        let hits=0;
        [...section.querySelectorAll("li")].forEach((li,i)=>{
          const hit=i<v && ["7","4"].includes(li.textContent);
          li.classList.toggle("in",i<v);li.classList.toggle("hit",hit);
          if(hit) hits++;
        });
        result.textContent=hits===0 ? "Miss. The first result is caption 9." :
          hits===1 ? "Hit. Caption 7 appears in the first two results." :
          "Hit. Both correct captions appear in the first "+v+" results.";
        break;
      }
      case "cache":
        label.textContent=v+" s";
        result.textContent=v<60 ? "Reuse the result. It has "+(60-v)+(v===59?" second":" seconds")+" left." : v===60 ? "Still valid at exactly 60 seconds. The entry expires as soon as its age exceeds the limit." : "Run a fresh search. The entry is more than 60 seconds old.";
        break;
      case "language": {
        const examples=[
          ["salary nahi mila","salary not paid","Keeping “not” preserves the meaning of the question."],
          ["jameen","land","The alternate spelling “zameen” maps to the same word."],
          ["thana","police station","One word expands to a phrase used in a procedure."],
          ["job se nikal diya","wrongful termination","This is a search term. A reviewer still needs to check whether it fits the facts."]
        ];
        const [before,after,note]=examples[v-1];
        label.textContent=v+" of 4";
        one("[data-input]",section).textContent=before;
        one("[data-normal]",section).textContent=after;
        slider.setAttribute("aria-valuetext","Phrase "+v+" of 4, "+before);
        result.textContent="“"+before+"” becomes “"+after+"”. "+note;
        break;
      }
      case "trend": {
        const error=(1+Math.abs(6-v))/2;
        label.textContent=v+" / 10";
        one("[data-trend]",section).textContent="5 → "+v;
        const verdict=v<5?"Opposite directions.":v===5?"The model sees no change.":"Both scores rise.";
        const meaning=v<5?"less evasive":v===5?"equally evasive":"more evasive";
        result.textContent=verdict+" The mean absolute error is "+error.toFixed(1)+(error===1?" point":" points")+(v<5?", yet the model says the second answer was ":" and the model rates the second answer as ")+meaning+".";
        break;
      }
      case "rewrite": {
        const drafts=["When does it expire?","When does a saved search expire?","How long does the search cache keep a result?"];
        const action=["Rewrite the question. Both rewrites are available.","Rewrite the question again. One rewrite remains before the graph moves on to generation.","Generate with the available passages. The graph has used both rewrites, even though the evidence is still weak."];
        one("[data-question]",section).textContent="“"+drafts[v]+"”";
        label.textContent=v+" of 2";
        result.textContent=action[v];
        break;
      }
      case "margin": {
        const ratio=v===0?null:Number((2000/v).toFixed(1));
        one("[data-revenue]",section).textContent=v;
        one("[data-ratio]",section).textContent=ratio===null?"N/A":ratio+"%";
        label.textContent=v+" units";
        result.textContent=ratio===null?
         "Margin unavailable. Revenue is zero, so there is no valid percentage to report.":
         "Operating margin is "+ratio+"%. The company earns "+ratio+" units of operating income per 100 units of revenue.";
        break;
      }
      case "drift":
        label.textContent=v.toFixed(2);
        result.textContent = v===0.12 ? "No alert. The score equals the cutoff of 0.12." :
          (v<0.12 ? "Alert. The score of 0.12 exceeds the cutoff of " : "No alert. The score of 0.12 is below the cutoff of ")+v.toFixed(2)+".";
    }
  };
  slider.disabled = false;
  slider.addEventListener("input",render);
  render();
}
if(location.protocol==="file:"){
  for(const a of document.querySelectorAll("a[href]")){
    const url=new URL(a.href);
    if(url.protocol==="file:"&&url.pathname.endsWith("/")){
      url.pathname+="index.html";a.href=url.href;
    }
  }
}
// Content stays visible without JavaScript and when motion is disabled.
const motion = window.matchMedia?.("(prefers-reduced-motion: no-preference)") || {matches:false};
const knot = one(".knot");
if(knot) {
  knot.addEventListener("pointermove", e=>{
    if(!motion.matches || e.pointerType === 'touch') return;
    const bounds=knot.getBoundingClientRect();
    knot.style.setProperty('--px',e.clientX-bounds.left+'px');
    knot.style.setProperty('--py',e.clientY-bounds.top+'px');
    knot.classList.add('active');
  });
  knot.addEventListener("pointerleave",()=>knot.classList.remove('active'));
  knot.addEventListener("pointerdown",()=>{
    if(motion.matches) one('.threads',knot).getAnimations?.().forEach(a=>{a.currentTime=0;a.play()});
  });
}
if(motion.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting){
      entry.target.classList.add('enter');
      observer.unobserve(entry.target);
    }
  },{threshold:.1});
  for(const element of document.querySelectorAll('.project,.split,.archive,.reach,.lab')){
    if(element.getBoundingClientRect().top>=innerHeight) observer.observe(element);
  }
}
