// launchpad 공용 스크립트: 대기자 폼, 모바일 하단 바, 등장 효과
(function(){
  document.querySelectorAll('form.wl').forEach(function(f){
    f.addEventListener('submit',function(){
      setTimeout(function(){
        var d=f.querySelector('.done');if(d)d.style.display='block';
        var r=f.querySelector('.frow');if(r)r.style.display='none';
        var c=f.querySelector('.cons');if(c)c.style.display='none';
      },400);
    });
  });
  var bar=document.querySelector('.mbar'),hero=document.querySelector('.hero'),join=document.getElementById('join');
  if(bar&&hero){
    var onS=function(){
      var past=hero.getBoundingClientRect().bottom<0;
      var atJoin=join&&join.getBoundingClientRect().top<innerHeight;
      bar.classList.toggle('on',past&&!atJoin);
    };
    addEventListener('scroll',onS,{passive:true});onS();
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  }else{document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')})}
})();
