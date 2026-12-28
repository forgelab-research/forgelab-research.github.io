const isAppendix = document.body.classList.contains('appendix-page');
const oldAppendixIds = isAppendix ? [] : ["appendix", "previous-token", "fig-previous", "two-digit", "flag-map", "components-270m", "uncertainty", "bag-of-heuristics", "fig-uncertainty", "search-budget", "search-270m", "fig-search", "fig-size", "induction-comparison", "fig-induction", "tracr-evaluation", "query-budget", "find-failures-before-querying-the-model", "fig-pools", "diagnosis", "diagnose-a-fault-from-its-effects", "repair-results", "full-answer", "fig-menu", "fig-which", "repair-predictor", "fig-added", "next-token", "fig-effects", "selective-repair", "repair-fits", "head-selection", "selector", "cb4", "cb4-1", "cb4-2", "dual", "path-tests", "bound-positions", "occupation-program", "fig-occupation-program", "steering-rules"];
const rail=document.querySelector('.toc'), menu=document.querySelector('#menu'), all=document.querySelector('#all');
// Directory URLs on the site also work when the two pages are opened from disk.
const localFile=location.protocol==='file:';
if(localFile){
  document.querySelectorAll('a[href^="appendix/"], a[href^="../"]').forEach(a=>{
    const url=new URL(a.href);
    url.pathname+='index.html';
    a.href=url.href;
  });
}
const items=[...document.querySelectorAll('article details')], progress=document.querySelector('#progress');
const groups=[...rail.querySelectorAll('.group')];
const entries=[...rail.querySelectorAll('a')].map(a=>({a,el:document.getElementById(a.hash.slice(1)),group:a.closest('.group')}));
const mobile=()=>matchMedia('(max-width:58rem)').matches;
let active, activeGroup;
function toggle(group,open){
  const btn=group.querySelector('.toggle');
  if(!btn)return;
  btn.setAttribute('aria-expanded',String(open));
  group.querySelector('.children').hidden=!open;
}
function locate(){
  const full=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/full))+')';
  const next=scrollY>=full-2?entries.at(-1):entries.findLast(({el})=>
     el.getBoundingClientRect().top<=Math.max(110,innerHeight*.21)) || entries[0];
  if(next===active)return;
  if(activeGroup!==next.group){
    if(activeGroup)activeGroup.classList.remove('active');
    activeGroup=next.group;
    activeGroup.classList.add('active');
    if(!rail.contains(document.activeElement)&&menu.getAttribute('aria-expanded')==='false')groups.forEach(g=>toggle(g,g===activeGroup));
  }
  if(active)active.a.removeAttribute('aria-current');
  active=next;
  active.a.setAttribute('aria-current','location');
  if(!mobile() && !rail.contains(document.activeElement)){
    const pos=active.a.getBoundingClientRect(),box=rail.getBoundingClientRect();
    if(pos.height && (pos.top<box.top || pos.bottom>box.bottom))rail.scrollTop+=pos.top-box.top-rail.clientHeight*.34;
  }
}
function label(){
  if(all)all.textContent=items.every(d=>d.open)?'Collapse all details':'Expand all details';
  locate();
}
function setMenu(show){
  menu.setAttribute('aria-expanded',String(show));
  if(!show)document.getElementById('sections').scrollTop=0;
}
function reveal(el){
  if(!el)return;
  const item=el.closest('details');
  if(item)item.open=true;
  const entry=entries.find(t=>t.el===(item||el));
  if(entry)groups.forEach(g=>toggle(g,g===entry.group));
}
function showTarget(){
  // Preserve review links to the former disclosures.
  const hash=location.hash.slice(1);
  const id=isAppendix && (hash==='dual'||hash==='path-tests')?'selector':
    isAppendix && hash==='bound-positions'?'vote-program':
    (hash==='retrieval'||hash==='fig-paths')?'compare-mechanisms-across-independently-trained-models':
    hash==='carry-score'?'fig-carry':
    (hash==='verification'||hash==='induction-search')?'fig-induction':hash;
  if(oldAppendixIds.includes(id)){
    location.replace('appendix/'+(localFile?'index.html':'')+(id==='appendix'?'':'#'+id));
    return;
  }
  const dest=document.getElementById(id);
  if(!dest)return;
  reveal(dest);
  requestAnimationFrame(()=>{
    dest.scrollIntoView({block:'start'});
    locate();
  });
}
groups.forEach(group=>{
 const btn=group.querySelector('.toggle');
 if(!btn)return;
 btn.onclick=()=>{
   const opening=btn.getAttribute('aria-expanded')!=='true';
   if(mobile()&&opening)groups.forEach(g=>toggle(g,false));
   toggle(group,opening);
   if(opening){
     const scroller=mobile()?document.getElementById('sections'):rail;
     const offset=group.getBoundingClientRect().top-scroller.getBoundingClientRect().top;
     if(mobile()||offset>scroller.clientHeight*.65||offset<0)scroller.scrollTop+=offset-4;
   }
 };
});
rail.addEventListener('click',e=>{
 const link=e.target.closest('a');
 if(!link)return;
 const el=document.getElementById(link.hash.slice(1));
 if(!el)return;
 e.preventDefault();
 setMenu(false);
 reveal(el);
 if(location.hash!==link.hash)history.pushState(null,'',link.hash);
 el.tabIndex=-1;
 el.focus({preventScroll:true});
 el.scrollIntoView({block:'start'});
 locate();
});
items.forEach(d=>d.addEventListener('toggle',label));
if(all)all.onclick=()=>{
 const anchor=entries.findLast(({el})=>el.getBoundingClientRect().top<innerHeight*.28)?.el;
 const pos=anchor?.getBoundingClientRect().top, open=!items.every(d=>d.open);
 items.forEach(d=>d.open=open);
 setMenu(false);
 if(anchor)scrollBy(0,anchor.getBoundingClientRect().top-pos);
 label();
};
menu.onclick=()=>{
 const opening=menu.getAttribute('aria-expanded')==='false';
 setMenu(opening);
 if(opening)groups.forEach(g=>toggle(g,g===activeGroup));
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){setMenu(false);menu.focus()}
});
document.addEventListener('click',e=>{if(mobile()&&!rail.contains(e.target))setMenu(false)});
addEventListener('hashchange',showTarget);
addEventListener('scroll',locate,{passive:true});
addEventListener('resize',locate);
function enableCopy(button,source){
  const caption=button.textContent;
  let reset;
  button.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.textContent='Copied';
    }catch{
      source.hidden=false;
      const range=document.createRange();
      range.selectNodeContents(source);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent='Selected for copying';
    }
    clearTimeout(reset);
    reset=setTimeout(()=>button.textContent=caption,2600);
  });
}
const copyCitation=document.getElementById('copy-citation');
if(copyCitation)enableCopy(copyCitation,document.getElementById('citation-text'));
document.querySelectorAll('.reference').forEach(entry=>{
  const source=entry.querySelector('.source-url');
  const back=document.createElement('a'),copy=document.createElement('button');
  copy.type='button';
  copy.textContent='Copy source URL';
  copy.setAttribute('aria-live','polite');
  enableCopy(copy,source);
  source.hidden=true;
  source.parentElement.classList.add('reference-actions');
  source.before(back,copy);
  // A note must itself be the target to reopen it on a narrow screen.
  const mentions=document.querySelectorAll('a[href="#'+entry.id+'"]');
  function returnTo(link){
    const note=link.closest('.footnote');
    back.href='#'+(note||link).id;
    back.textContent=note?'Return to note '+note.id.slice(2):'Return to text';
  }
  returnTo(mentions[0]);
  mentions.forEach(link=>link.addEventListener('click',()=>returnTo(link)));
});
label();showTarget();
