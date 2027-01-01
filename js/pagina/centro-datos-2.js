(function(){
  var MENU='.navbar';
  function inicio(){
    var barra=document.querySelector(MENU);
    if(!barra){console.warn('ocultar-menu: no encontre la barra '+MENU);return}
    barra.classList.add('om-barra');
    var b=document.createElement('button');b.id='om-ver';b.type='button';b.textContent='Menú';b.hidden=true;
    b.setAttribute('aria-label','Mostrar el menú');document.body.appendChild(b);
    var y0=window.scrollY,fijo=0;
    // No esconder la barra mientras el panel movil esta abierto
    function movilAbierto(){var m=document.getElementById('mobileNav');return !!(m&&m.classList.contains('open'))}
    function ocultar(){if(Date.now()<fijo||movilAbierto()||barra.contains(document.activeElement))return;barra.classList.add('om-fuera');b.hidden=false}
    function mostrar(){barra.classList.remove('om-fuera');b.hidden=true}
    b.onclick=function(){fijo=Date.now()+1500;mostrar();var a=barra.querySelector('a,button');if(a)a.focus({preventScroll:true})};
    addEventListener('scroll',function(){var y=window.scrollY;if(y<10||y<y0-8)mostrar();else if(y>y0+8)ocultar();if(Math.abs(y-y0)>8)y0=y},{passive:true});
    document.addEventListener('pointerdown',function(e){if(!barra.contains(e.target)&&barra.contains(document.activeElement))document.activeElement.blur()});
    // Al tocar, arrastrar o acercar el modelo incrustado (mismo origen, por eso se puede escuchar dentro)
    function usar(){if(movilAbierto())return;if(barra.contains(document.activeElement))document.activeElement.blur();ocultar()}
    document.querySelectorAll('iframe').forEach(function(f){
      function enlazar(){try{['pointerdown','wheel','keydown'].forEach(function(t){f.contentWindow.addEventListener(t,usar,{passive:true})})}catch(e){}}
      f.addEventListener('load',enlazar);enlazar();
    });
    addEventListener('blur',function(){setTimeout(function(){var a=document.activeElement;if(a&&a.tagName==='IFRAME')ocultar()},0)});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',inicio);else inicio();
})();

