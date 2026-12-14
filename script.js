
(() => {
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const loader=document.querySelector('.intro-loader');
if(loader){window.setTimeout(()=>loader.remove(),4400);loader.addEventListener('click',()=>loader.remove())}
const sections=[...document.querySelectorAll('section')];
if('IntersectionObserver' in window){const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('shown');reveal.unobserve(entry.target)}}),{threshold:.08,rootMargin:'0px 0px -8% 0px'});sections.forEach(section=>reveal.observe(section))}
const cards=[...document.querySelectorAll('.grid article')];
if('IntersectionObserver' in window){const cardObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const index=cards.indexOf(entry.target);entry.target.style.transitionDelay=(index%4)*90+'ms';entry.target.classList.add('card-in');cardObserver.unobserve(entry.target)}}),{threshold:.12});cards.forEach(card=>cardObserver.observe(card))}
const tabs=[...document.querySelectorAll('.filters button')];
tabs.forEach(button=>button.addEventListener('click',()=>{tabs.forEach(tab=>tab.classList.toggle('active',tab===button));cards.forEach((card,index)=>{const show=button.dataset.filter==='all'||card.dataset.type===button.dataset.filter;card.hidden=!show;if(show){card.classList.remove('card-in');card.style.transitionDelay=(index%4)*85+'ms';requestAnimationFrame(()=>requestAnimationFrame(()=>card.classList.add('card-in')))}})}));
document.querySelectorAll('a[href^="#"]').forEach(anchor=>anchor.addEventListener('click',event=>{const selector=anchor.getAttribute('href');if(!selector||selector==='#')return;const target=document.querySelector(selector);if(!target)return;event.preventDefault();const top=target.getBoundingClientRect().top+window.scrollY-88;if(reduced)window.scrollTo(0,top);else window.scrollTo({top,behavior:'smooth'})}));
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduced;const cursor=document.querySelector('.cursor-glow');
if(fine&&cursor){document.addEventListener('pointermove',event=>{cursor.style.left=event.clientX+'px';cursor.style.top=event.clientY+'px';cursor.classList.add('visible')});document.addEventListener('pointerleave',()=>cursor.classList.remove('visible'));document.querySelectorAll('a,button').forEach(element=>{element.addEventListener('pointerenter',()=>cursor.classList.add('hover'));element.addEventListener('pointerleave',()=>cursor.classList.remove('hover'))})}
const stage=document.querySelector('.food-stage');
if(fine&&stage){stage.addEventListener('pointermove',event=>{const rect=stage.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;stage.querySelectorAll('.food').forEach((food,index)=>{food.style.translate=(x*(12+index*4))+'px '+(y*(12+index*4))+'px';food.style.rotate=(x*4)+'deg'})});stage.addEventListener('pointerleave',()=>stage.querySelectorAll('.food').forEach(food=>{food.style.translate='';food.style.rotate=''}))}
})();
