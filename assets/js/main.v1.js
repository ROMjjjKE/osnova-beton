
(function(){
  var dr=document.querySelector('[data-drawer]'), op=document.querySelectorAll('[data-open]'), cl=document.querySelectorAll('[data-close]');
  function openD(){ if(!dr) return; dr.setAttribute('open',''); document.body.classList.add('lock'); var f=dr.querySelector('a,button'); if(f) f.focus(); }
  function closeD(){ if(!dr) return; dr.removeAttribute('open'); document.body.classList.remove('lock'); }
  [].forEach.call(op,function(b){ b.addEventListener('click',openD); });
  [].forEach.call(cl,function(b){ b.addEventListener('click',closeD); });
  document.addEventListener('keydown',function(e){
    if(!dr || !dr.hasAttribute('open')) return;
    if(e.key==='Escape'){ closeD(); return; }
    if(e.key==='Tab'){
      var f=[].slice.call(dr.querySelectorAll('a[href],button')).filter(function(x){return x.offsetParent!==null});
      if(!f.length) return;
      var first=f[0], last=f[f.length-1];
      if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
      else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
    }
  });
  dr && dr.addEventListener('click',function(e){ if(e.target===dr) closeD(); });

  /* калькулятор бетона */
  var L=document.getElementById('cl'), W=document.getElementById('cw'), T=document.getElementById('ct');
  if(L && W && T){
    var btns=[].slice.call(document.querySelectorAll('.calc__tabs button')),
        big=document.getElementById('cbig'), res=document.getElementById('cres'),
        hint=document.getElementById('chint'), mode=0;
    var TYPES=[
      {h:'Пол и стяжка: длина и ширина помещения, толщина слоя в сантиметрах.',
       l:'Длина, м', w:'Ширина, м', d:'7'},
      {h:'Ленточный фундамент: длина — вся длина ленты по периметру и внутри, ширина — ширина ленты, толщина — высота сечения.',
       l:'Длина ленты, м', w:'Ширина ленты, м', d:'60'},
      {h:'Площадка и отмостка: длина и ширина площадки, толщина слоя.',
       l:'Длина, м', w:'Ширина, м', d:'10'}
    ];
    var PRESETS=[['6','4','7'],['30','0.4','60'],['8','3','10']];
    function pl(n,a,b,c){ var m=n%100, k=n%10;
      if(m>10&&m<20) return c;
      if(k===1) return a; if(k>=2&&k<=4) return b; return c; }
    function num(x){ return String(x).replace('.',','); }
    function run(){
      var l=parseFloat(String(L.value).replace(',','.'))||0,
          w=parseFloat(String(W.value).replace(',','.'))||0,
          t=parseFloat(String(T.value).replace(',','.'))||0;
      var v=l*w*(t/100);
      if(!(v>0)){ big.innerHTML='—<i>кубометров</i>'; res.innerHTML='Заполните размеры, чтобы посчитать объём.'; return; }
      var vv=Math.round(v*1.05*10)/10, tons=Math.round(vv*2.4*10)/10,
          mix=Math.ceil(vv/6), bags=Math.ceil(vv/0.0125);
      big.innerHTML=num(vv)+'<i>м³ с запасом 5%</i>';
      var parts=[];
      parts.push('Вес бетона: <b>'+num(tons)+' т</b>.');
      if(mix<=1) parts.push('Миксер: <b>1 рейс</b> (до 6 м³) или замес на месте.');
      else parts.push('Миксер по 6 м³: <b>'+mix+' '+pl(mix,'рейс','рейса','рейсов')+'</b>.');
      if(vv<=2) parts.push('Малый объём: можно взять <b>'+bags+' '+pl(bags,'мешок','мешка','мешков')+'</b> по 25 кг.');
      res.innerHTML=parts.join(' ');
    }
    btns.forEach(function(b){
      b.addEventListener('click',function(){
        mode=parseInt(b.getAttribute('data-type'),10)||0;
        btns.forEach(function(x){ x.setAttribute('aria-selected', x===b?'true':'false'); });
        var pr=PRESETS[mode];
        L.value=pr[0]; W.value=pr[1]; T.value=pr[2];
        hint.textContent=TYPES[mode].h;
        document.getElementById('cll').textContent=TYPES[mode].l;
        document.getElementById('cwl').textContent=TYPES[mode].w;
        run();
      });
    });
    [L,W,T].forEach(function(i){ i.addEventListener('input',run); });
    run();
  }
  var y=document.getElementById('y'); if(y) y.textContent=new Date().getFullYear();
})();
