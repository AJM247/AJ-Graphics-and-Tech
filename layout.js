/* Shared header/footer + animations. Edit here once and every page updates. */
(function(){
  var links=[['index.html','Home'],['services.html','Services'],['portfolio.html','Portfolio'],['about.html','About']];
  var page=location.pathname.split('/').pop()||'index.html';
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===page?' class="on" aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  document.getElementById('site-header').innerHTML='<div class="wrap bar"><a class="logo" href="index.html">AJ Graphics <span>&amp;</span> Tech</a><button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">'+nav+'<a class="btn" href="contact.html">Get a quote</a></nav></div>';
  document.getElementById('site-footer').innerHTML='<div class="wrap"><div class="fgrid"><div><a class="logo" href="index.html">AJ Graphics <span>&amp;</span> Tech</a><p>Graphic design, web development and digital marketing for growing businesses.</p></div><div><h4>Pages</h4>'+links.map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join('')+'<a href="contact.html">Contact</a></div><div><h4>Get in touch</h4><a href="mailto:hello@example.com">hello@example.com</a><a href="tel:+920000000000">+92 000 0000000</a><p>Rawalpindi, Pakistan</p></div></div><p class="copy">&copy; '+new Date().getFullYear()+' AJ Graphics and Tech. All rights reserved.</p></div>';
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});

  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  // scroll progress bar
  var p=document.createElement('div');p.id='prog';document.body.appendChild(p);
  addEventListener('scroll',function(){var h=document.documentElement;p.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
  if(calm)return;
  // scroll reveal with stagger
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('main h2,.pagehead>.wrap>*,.card,.row,.steps li,.work,.vals div,.stats div,.info p,.count>div,form,.two>div,.band .wrap').forEach(function(el,i){
    el.classList.add('rv');el.style.transitionDelay=((i%4)*90)+'ms';io.observe(el)});
  // count-up numbers
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,end=+el.dataset.count,t0=performance.now();
    (function tick(t){var k=Math.min((t-t0)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+(el.dataset.suf||'');if(k<1)requestAnimationFrame(tick)})(t0)})},{threshold:.6});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)});
  // typewriter in hero
  var r=document.getElementById('rot');
  if(r){var w=['designed','built','marketed','noticed'],i=0,c=w[0].length,del=true;
    (function step(){var s=w[i];r.textContent=s.slice(0,c);
      if(del){c--;if(c<0){del=false;i=(i+1)%w.length;c=0}setTimeout(step,55)}
      else{c++;if(c>w[i].length){del=true;c=w[i].length;return setTimeout(step,1800)}setTimeout(step,95)}})()}
  // cursor glow + card tilt (mouse devices only)
  if(matchMedia('(hover:hover)').matches){
    var g=document.createElement('div');g.id='glow';document.body.appendChild(g);
    addEventListener('mousemove',function(e){g.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
    document.querySelectorAll('.card,.work,.count>div').forEach(function(c){
      c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .1s';c.style.transform='perspective(700px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg) translateY(-6px)'});
      c.addEventListener('mouseleave',function(){c.style.transition='transform .4s';c.style.transform=''})})}
})();
