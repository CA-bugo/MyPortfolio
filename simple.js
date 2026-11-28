(()=>{const p=window.PORTFOLIO,$=s=>document.querySelector(s);const e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));function url(s){try{const u=new URL(s,location.href);return ['http:','https:','file:'].includes(u.protocol)?e(s):''}catch{return ''}}
$('#ridername').textContent=p.name;$('#role').textContent=p.role;$('#profile').textContent=p.profile;$('#education').textContent=p.education;$('#location').textContent=p.location||'';if(!p.location)$('#location').parentElement?.setAttribute('hidden','');$('#number').textContent=p.riderNumber||'LL';if(p.tagline)$('#tagline').textContent=p.tagline;document.title=p.name+' — Rider Portfolio';$('#footername').textContent=p.name+' / RIDER PORTFOLIO';if(p.portrait&&url(p.portrait))$('#portrait').innerHTML=`<img class="portrait" src="${url(p.portrait)}" alt="${e(p.name)}">`;
$('#projects').innerHTML=p.projects.map(x=>`<article class="project-card"><div class="project-visual">${x.image&&url(x.image)?`<img src="${url(x.image)}" alt="${e(x.title)}" loading="lazy">`:'<span>YOUR WORK</span>'}</div><small class="project-type">${e(x.type)}</small><h3>${e(x.title)}</h3><p>${e(x.description)}</p>${x.url&&url(x.url)?`<a href="${url(x.url)}" target="_blank" rel="noopener">View project</a>`:''}</article>`).join('');$('#skillslist').innerHTML=p.skills.map(x=>`<span>${e(x)}</span>`).join('');$('#timeline').innerHTML=p.experience.map(x=>`<article class="timeline-item"><small class="timeline-date">${e(x.date)}</small><h3>${e(x.title)}</h3><p>${e(x.description)}</p></article>`).join('');$('#email').textContent=p.email;$('#email').href='mailto:'+p.email;$('#socials').innerHTML=p.socials.map(x=>x.url&&url(x.url)?`<a href="${url(x.url)}" target="_blank" rel="noopener">${e(x.label)}</a>`:`<span class="pending">${e(x.label)} · add link</span>`).join('');$('#resume').innerHTML=p.resumeUrl&&url(p.resumeUrl)?`<div class="resume-actions"><a class="button" href="${url(p.resumeUrl)}" download>Download resume (PDF)</a><a href="${url(p.resumeUrl)}" target="_blank" rel="noopener">Open resume in new tab</a></div><object class="resume-preview" data="${url(p.resumeUrl)}" type="application/pdf" aria-label="Resume preview"><p>Your browser cannot display this PDF. <a href="${url(p.resumeUrl)}" target="_blank" rel="noopener">Open the resume</a> or use the download button above.</p></object>`:`<a class="button" href="mailto:${e(p.email)}?subject=Resume%20request">Request resume</a>`;
})();
// Quiet motion: one reveal per element, with all content visible by default.
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
 const animations=new Set();
 function reveal(el,delay=0){
  if(motion.matches||!el.animate)return;
  const animation=el.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay,easing:'cubic-bezier(.2,.7,.3,1)',fill:'backwards'});
  animations.add(animation);animation.onfinish=()=>animations.delete(animation);
 }
 document.querySelectorAll('.hero-copy > *').forEach((el,i)=>reveal(el,i*65));
 const targets=document.querySelectorAll('.section > .kicker,.section > h2,.split > div,.project-card,.skills span,.contact > .email');
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target);}});},{threshold:.12});
  targets.forEach(el=>observer.observe(el));
  const links=[...document.querySelectorAll('header nav a[href^="#"]')];
  const sections=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{if(link.hash==='#'+entry.target.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});}});},{rootMargin:'-15% 0px -55% 0px',threshold:0});
  links.forEach(link=>{const section=document.querySelector(link.hash);if(section)sections.observe(section);});
 }
 const art=document.querySelector('.hero-art'),bike=document.querySelector('.race-bike');
 function reset(){bike.style.removeProperty('--bike-x');bike.style.removeProperty('--bike-y');}
 art.addEventListener('pointermove',event=>{if(motion.matches||!fine.matches)return;const r=art.getBoundingClientRect();bike.style.setProperty('--bike-x',((event.clientX-r.left)/r.width-.5)*10+'px');bike.style.setProperty('--bike-y',((event.clientY-r.top)/r.height-.5)*7+'px');});
 art.addEventListener('pointerleave',reset);
 motion.addEventListener('change',()=>{if(motion.matches){animations.forEach(a=>a.cancel());animations.clear();reset();}});
})();
