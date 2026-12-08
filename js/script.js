(function(){
var b=document.querySelector('.burger'),n=document.querySelector('.nav');
b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open')});
var t=document.querySelector('.top');
window.addEventListener('scroll',function(){t.classList.toggle('on',scrollY>500)});
t.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});
document.getElementById('yr').textContent=new Date().getFullYear();
var els=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});els.forEach(function(e){io.observe(e)})}else els.forEach(function(e){e.classList.add('in')});
var f=document.getElementById('enq');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var bad=0,s=document.getElementById('fs');
f.querySelectorAll('[required]').forEach(function(i){var v=i.value.trim(),ok=v&&i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok)bad++});
if(bad){s.className='err';s.textContent='Please complete the highlighted fields correctly.';return}
/* TODO: connect a backend / email service (e.g. Formspree, EmailJS or your own API) here. Nothing is sent yet. */
s.className='ok';s.textContent='Form validated. Note: live sending is not connected yet – please call or email us directly.';});
})();