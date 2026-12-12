const nav=document.getElementById('nav');
const menuBtn=document.getElementById('menuBtn');
if(menuBtn&&nav){menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

// Duplicate each marquee's content for a seamless continuous left-to-right loop.
document.querySelectorAll('.marquee-track').forEach(track=>{
  const original=track.innerHTML;
  track.insertAdjacentHTML('beforeend',original);
  track.querySelectorAll('a').forEach((a,i)=>{if(i>=track.children.length/2)a.setAttribute('aria-hidden','true');});
});

// Delegated lightbox handling also covers duplicated marquee items.
const lightbox=document.getElementById('lightbox');
const lightboxImg=document.getElementById('lightboxImg');
const lightboxCaption=document.getElementById('lightboxCaption');
const closeLightbox=()=>{
  if(!lightbox)return;
  lightbox.classList.remove('show');
  lightbox.setAttribute('aria-hidden','true');
  if(lightboxImg)lightboxImg.src='';
};
document.addEventListener('click',event=>{
  const link=event.target.closest('.lightbox-trigger');
  if(link){
    event.preventDefault();
    if(!lightbox)return;
    lightboxImg.src=link.getAttribute('href');
    lightboxCaption.textContent=link.dataset.caption||link.querySelector('img')?.alt||'Portfolio image';
    lightbox.classList.add('show');
    lightbox.setAttribute('aria-hidden','false');
  }
});
document.getElementById('lightboxClose')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeLightbox();});

// Reveal content gently as it enters the viewport.
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
    });
  },{threshold:.12});
  document.querySelectorAll('.section-heading,.about-card,.fact-card,.project-card,.skill-group,.journey>div,.achievement-card').forEach(el=>observer.observe(el));
}
