/* HOMES by Javier. Spreads, the dealt-cards opening, and the story sheet. No dependencies. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const d=$('#spreads'),sps=$$('.sp',d),data=JSON.parse($('#data').textContent),usd=n=>'$'+n.toLocaleString('en-US');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.16,1,.3,1)';

/* links that jump to a spread; buyer and seller links fill in the form */
document.addEventListener('click',e=>{
  const j=e.target.closest('[data-jump]');
  if(j){e.preventDefault();const t=$(j.getAttribute('href'));if(j.dataset.pick)$('select',t).value=j.dataset.pick;t.scrollIntoView({block:'start'});return}
  if(e.target.closest('.wm')&&!e.target.closest('dialog')){e.preventDefault();d.scrollTo({top:0})}
});

/* the big words: letters for plain words, a pair of brackets around the others */
$$('.word',d).forEach(w=>{const t=w.textContent.trim(),p=t.match(/^\((.+)\)$/);
  w.innerHTML=p?`<span class="pl">(</span><span class="pw"><span>${p[1]}</span></span><span class="pr">)</span>`
    :[...t].map((c,i)=>`<span class="ch" style="--i:${i}"><span>${c}</span></span>`).join('')});

/* tick marks, one per spread */
const tk=$('#tk');tk.innerHTML=sps.map((s,i)=>`<button type="button" aria-label="Spread ${i+1} of ${sps.length}"></button>`).join('');
const tks=$$('button',tk);tks.forEach((b,i)=>b.onclick=()=>sps[i].scrollIntoView({block:'start'}));
const at=()=>Math.round(d.scrollTop/d.clientHeight);
const mark=()=>tks.forEach((b,k)=>b.setAttribute('aria-current',k===at()));
d.addEventListener('scroll',()=>requestAnimationFrame(mark),{passive:true});mark();
addEventListener('keydown',e=>{
  if($('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(e.target.tagName))return;
  const dn=['ArrowDown','PageDown',' '].includes(e.key),up=['ArrowUp','PageUp'].includes(e.key);if(!dn&&!up)return;
  e.preventDefault();(sps[at()+(dn?1:-1)]||sps[at()]).scrollIntoView({block:'start'})});

/* each spread sets itself when it arrives */
let hold=false;
if(!still&&'IntersectionObserver' in window){
  d.classList.add('mo');
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.intersectionRatio>.5){if(!(hold&&e.target===sps[0]))e.target.classList.add('on')}
    else if(e.intersectionRatio<.02)e.target.classList.remove('on','landed')}),{root:d,threshold:[0,.02,.5,.6]});
  sps.forEach(s=>io.observe(s));
  /* the opening, once per visit (add ?intro to the address to see it again):
     photographs are dealt onto a white sheet and the last one lands as the first spread's photograph */
  let seen=false;try{seen=sessionStorage.getItem('hbj-intro')==='1';sessionStorage.setItem('hbj-intro','1')}catch{}
  if((!seen||location.search.includes('intro'))&&d.scrollTop<4){
    hold=true;
    const first=sps[0],el=document.createElement('div');el.id='intro';el.setAttribute('aria-hidden','true');
    const names=['door','still','stair','chair','arch','kitchen'],rot=[-9,6,-4,8,-3,2],dx=[-19,17,-8,10,-2,3];
    el.innerHTML=names.map(n=>`<img src="img/${n}.jpg" alt="">`).join('');document.body.append(el);
    const cards=$$('img',el),last=cards[5],anims=[],timers=[];let done=false,landed=false;
    const A=(n,kf,o)=>anims.push(n.animate(kf,{fill:'both',easing:E,...o}));
    const later=(ms,f)=>timers.push(setTimeout(()=>{if(!done)f()},ms));
    const land=()=>{if(landed)return;landed=true;hold=false;first.classList.add('on','landed')};
    const end=()=>{if(done)return;done=true;land();timers.forEach(clearTimeout);anims.forEach(a=>a.cancel());el.remove();
      ['wheel','touchmove','keydown'].forEach(t=>removeEventListener(t,end))};
    el.onclick=end;setTimeout(()=>{if(!done)['wheel','touchmove','keydown'].forEach(t=>addEventListener(t,end,{passive:true}))},300);
    Promise.race([Promise.all(cards.map(i=>i.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,2500))]).then(()=>{if(done)return;
      cards.forEach((m,i)=>A(m,[{transform:`translate(${innerWidth*.9}px,${8-i*3}vh) rotate(${rot[i]+22}deg)`},{transform:`translate(${dx[i]}vw,${i%2?-2:2}vh) rotate(${rot[i]}deg)`}],{duration:1150,delay:120+i*130}));
      const T=2150,r=$('.pic',first).getBoundingClientRect(),bw=last.offsetWidth,bh=last.offsetHeight,bx=el.clientWidth/2,by=el.clientHeight/2;
      A(last,[{transform:`translate(${dx[5]}vw,-2vh) rotate(${rot[5]}deg)`,boxShadow:'0 18px 40px -24px rgba(20,16,8,.5)'},
              {transform:`translate(${r.left+r.width/2-bx}px,${r.top+r.height/2-by}px) scale(${r.width/bw},${r.height/bh})`,boxShadow:'0 0 0 0 rgba(20,16,8,0)'}],
        {duration:1150,delay:T,easing:'cubic-bezier(.7,0,.12,1)',fill:'forwards'});
      cards.slice(0,-1).forEach((m,i)=>A(m,[{opacity:1},{opacity:0,transform:`translate(${dx[i]*1.6}vw,${i%2?-6:6}vh) rotate(${rot[i]*1.6}deg)`}],{duration:650,delay:T,easing:'ease-in',fill:'forwards'}));
      later(T+1160,()=>{land();A(el,[{opacity:1},{opacity:0}],{duration:380,easing:'linear'})});later(T+1600,end)});
  }
}

/* the story sheet: a home from the issue opens as an article */
const pdp=$('#pdp');let open_=null;
document.addEventListener('click',e=>{
  if(e.target.closest('[data-shut]'))return pdp.close();
  if(e.target.closest('#p-a')){e.preventDefault();pdp.close();const t=$('#d-view');$('select',t).value='Buying';t.scrollIntoView({block:'start'});return}
  const o=e.target.closest('[data-open]');if(!o)return;const h=open_=data.find(x=>x.id===o.dataset.open);if(!h)return;
  $('#p-k').textContent=`${h.hood}${h.status?'. '+h.status:''}`;$('#p-t').textContent=h.title;$('#p-d').textContent=h.note;
  [0,1,2].forEach(i=>{const m=$('#p-i'+i);m.src=`img/${h.ph[i]}.jpg`;m.alt=i?'':`${h.title}: ${h.st}, ${h.hood}`});
  $('#p-c').innerHTML=[`${h.hl} This one is on ${h.st}: a ${h.type.toLowerCase()} built in ${h.built}, with ${h.bd} ${h.bd===1?'bedroom':'bedrooms'} and room to argue about which is whose.`,
    `What a home is made of matters as much as its floor plan. ${h.mat}`,
    'Javi’s advice is the same for every home. Come twice, once in daylight and once after dark, and bring the person who will disagree with you.'].map(p=>`<p>${p}</p>`).join('');
  $('#p-f').innerHTML=[['Address',`${h.st}, ${h.hood}`],['Bedrooms',h.bd],['Bathrooms',h.ba],['Square feet',h.sf.toLocaleString('en-US')],['Built',h.built],['Asking',usd(h.price)]]
    .map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('#p-m').textContent='Sample photograph.';$('#p-by').textContent=`Listed by ${h.by}. [Listing broker’s phone or email]`;
  $('#p-ff').hidden=!h.fa;$('.s3').classList.toggle('one',!h.fa);if(h.fa){$('#p-fa').src=`img/${h.fa}.webp`;$('#p-fa').alt=`The front of ${h.st}`}
  pdp.showModal();pdp.scrollTop=0;
});

/* the form is not connected yet */
$$('[data-form]').forEach(f=>f.onsubmit=e=>{e.preventDefault();$('output',f).textContent='This is a prototype, so nothing was sent. Javi’s inbox gets connected at launch.'});
}
