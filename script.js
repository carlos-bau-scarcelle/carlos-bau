/* AGRINHO 2026 — NEO-BRUTALISM VERMELHO JS */

// LOADER
window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('ldr').classList.add('gone'),2000)});

// PROGRESS
window.addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-window.innerHeight;document.getElementById('prg').style.width=(window.scrollY/h*100)+'%'});

// REVEAL
function rv(){document.querySelectorAll('.rv').forEach(e=>{if(e.getBoundingClientRect().top<window.innerHeight-40)e.classList.add('on')})}
window.addEventListener('scroll',rv);window.addEventListener('load',rv);

// COUNTERS
function ctr(){document.querySelectorAll('.ctr').forEach(c=>{if(c.dataset.d)return;if(c.getBoundingClientRect().top<window.innerHeight){c.dataset.d=1;const t=+c.dataset.target;let n=0;const i=t/45;const tm=setInterval(()=>{n+=i;if(n>=t){c.textContent=t;clearInterval(tm)}else c.textContent=Math.floor(n)},20)}})}
window.addEventListener('scroll',ctr);window.addEventListener('load',ctr);

// MOBILE MENU
const nH=document.getElementById('nHam'),mob=document.getElementById('mob'),mX=document.getElementById('mobX');
nH.addEventListener('click',()=>mob.classList.add('open'));
mX.addEventListener('click',()=>mob.classList.remove('open'));
document.querySelectorAll('.mob a').forEach(a=>a.addEventListener('click',()=>mob.classList.remove('open')));

// FAQ
document.querySelectorAll('.faq-q').forEach(q=>{q.addEventListener('click',()=>{const a=q.nextElementSibling,x=q.querySelector('.fq-x'),o=a.classList.contains('open');document.querySelectorAll('.faq-a').forEach(b=>b.classList.remove('open'));document.querySelectorAll('.fq-x').forEach(i=>i.classList.remove('rot'));if(!o){a.classList.add('open');x.classList.add('rot')}})});

// BACK TOP
const btt=document.getElementById('btt');
window.addEventListener('scroll',()=>btt.classList.toggle('show',window.scrollY>400));
btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

// TOAST
function toast(m){const t=document.getElementById('tst');document.getElementById('tstTx').textContent=m;t.classList.add('vis');setTimeout(()=>t.classList.remove('vis'),2800)}

// BOTÃO APOIAR NA SEÇÃO CONTATO
document.getElementById('ctAp').addEventListener('click',()=>{
  if(ok){toast('Você já apoia! ❤️');return}
  ok=true;localStorage.setItem('apoiou','1');aN++;updA();localStorage.setItem('aN',aN);
  const btn=document.getElementById('ctAp');btn.innerHTML='<i class="fa-solid fa-heart"></i> Você já apoia!';btn.classList.add('done');
  toast('Obrigado pelo apoio! ❤️');
});

// SMOOTH
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)window.scrollTo({top:t.offsetTop-56,behavior:'smooth'})})});

// ===== APOIO — SÓ O BOTÃO (sem email, sem formulário) =====
const afBtn=document.getElementById('afBtn'),amBg=document.getElementById('amBg'),amX=document.getElementById('amX'),amMn=document.getElementById('amMn'),amH=document.getElementById('amH'),amTot=document.getElementById('amTot'),afN=document.getElementById('afN');
let aN=parseInt(localStorage.getItem('aN')||'247');
let ok=localStorage.getItem('apoiou')==='1';
updA();
if(ok){amMn.innerHTML='<i class="fa-solid fa-heart"></i> Você já apoia!';amMn.classList.add('done')}

function oAm(){amBg.classList.add('open');document.body.style.overflow='hidden'}
function cAm(){amBg.classList.remove('open');document.body.style.overflow=''}
afBtn.addEventListener('click',oAm);
document.getElementById('navAp').addEventListener('click',oAm);
amX.addEventListener('click',cAm);
amBg.addEventListener('click',e=>{if(e.target===amBg)cAm()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')cAm()});

amMn.addEventListener('click',()=>{
  if(ok)return;
  ok=true;
  localStorage.setItem('apoiou','1');
  aN++;
  updA();
  localStorage.setItem('aN',aN);
  amH.classList.add('pop');
  setTimeout(()=>amH.classList.remove('pop'),500);
  amMn.innerHTML='<i class="fa-solid fa-heart"></i> Você já apoia!';
  amMn.classList.add('done');
  toast('Obrigado pelo apoio! ❤️');
});

document.querySelectorAll('.ams').forEach(b=>{
  b.addEventListener('click',()=>{
    const p=b.dataset.p,u=encodeURIComponent(location.href),t=encodeURIComponent('Apoio o futuro sustentável e a agricultura familiar! 🌱');
    if(p==='whatsapp')open('https://wa.me/?text='+t+' '+u,'_blank');
    else if(p==='twitter')open('https://twitter.com/intent/tweet?text='+t+'&url='+u,'_blank');
    else if(p==='facebook')open('https://www.facebook.com/sharer/sharer.php?u='+u,'_blank');
    else if(p==='copy'){navigator.clipboard.writeText(location.href);toast('Link copiado!')}
  });
});

function updA(){amTot.textContent=aN;afN.textContent=aN>999?Math.floor(aN/1000)+'k':aN}