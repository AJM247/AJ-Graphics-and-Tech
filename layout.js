/* Shared header + footer. Edit here once and every page updates. */
(function(){
  var links=[['index.html','Home'],['services.html','Services'],['portfolio.html','Portfolio'],['about.html','About']];
  var page=location.pathname.split('/').pop()||'index.html';
  if(page==='')page='index.html';
  var nav=links.map(function(l){return '<a href="'+l[0]+'"'+(l[0]===page?' class="on" aria-current="page"':'')+'>'+l[1]+'</a>'}).join('');
  var h='<div class="wrap bar"><a class="logo" href="index.html">AJ Graphics <span>&amp;</span> Tech</a>'+
   '<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button>'+
   '<nav id="nav" aria-label="Main">'+nav+'<a class="btn" href="contact.html">Get a quote</a></nav></div>';
  var f='<div class="wrap"><div class="fgrid"><div><a class="logo" href="index.html">AJ Graphics <span>&amp;</span> Tech</a>'+
   '<p>Graphic design, web development and digital marketing for growing businesses.</p></div>'+
   '<div><h4>Pages</h4>'+links.map(function(l){return '<a href="'+l[0]+'">'+l[1]+'</a>'}).join('')+'<a href="contact.html">Contact</a></div>'+
   '<div><h4>Get in touch</h4><a href="mailto:hello@example.com">hello@example.com</a><a href="tel:+920000000000">+92 000 0000000</a><p>Rawalpindi, Pakistan</p></div></div>'+
   '<p class="copy">&copy; '+new Date().getFullYear()+' AJ Graphics and Tech. All rights reserved.</p></div>';
  document.getElementById('site-header').innerHTML=h;
  document.getElementById('site-footer').innerHTML=f;
  var b=document.querySelector('.menu'),n=document.getElementById('nav');
  b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
})();
