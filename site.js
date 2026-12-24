
(function(){
var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.05}):null;
function show(el){el.setAttribute('data-animation-state','active');el.classList.add('loaded')}
document.querySelectorAll('.transition').forEach(function(t){
 var q=t.classList.contains('transition--root-hidden')?t.querySelectorAll('[data-animation-role]'):[t];
 q.forEach(function(el){io?io.observe(el):show(el)});
});
var b=document.querySelector('.burger'),d=document.querySelector('.block-header-layout-mobile__dropdown');
if(b&&d)b.addEventListener('click',function(){b.classList.toggle('burger--open');d.classList.toggle('block-header-layout-mobile__dropdown--open')});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){
 e.preventDefault();var L=[],mail='',ok=true;
 f.querySelectorAll('input,textarea').forEach(function(i){var v=i.value.trim(),n=i.id||'Email';
  if(/email/i.test(n)){mail=v;if(!/^\S+@\S+\.\S+$/.test(v))ok=false}else if(/message/i.test(n)&&!v)ok=false;
  if(v)L.push(n+': '+v)});
 var p=f.querySelector('.form-note')||f.appendChild(Object.assign(document.createElement('p'),{className:'form-note'}));
 if(!ok){p.textContent='Please fill in a valid email'+(f.querySelector('textarea')?' and a message.':'.');return}
 p.textContent='Your email app is opening. If it does not, write to info@solutionops.io.';
 location.href='mailto:info@solutionops.io?subject='+encodeURIComponent(f.querySelector('textarea')?'Website inquiry':'Website sign-up')+'&body='+encodeURIComponent(L.join('\n'));
})});
})();