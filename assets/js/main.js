(function(){
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* two-question chooser: both answers come from published services and FAQ */
  var Q2={
    weak:{t:'عندك ١٨ سنة أو أكتر، ونظرك مستقر من حوالي سنة؟',o:[['yes','أيوه، السن والنظر مستقرين'],['no','لأ، لسه صغير أو النظر بيتغير']]},
    haze:{t:'الدكتور قال لك إن عندك مياه بيضاء؟',o:[['yes','أيوه، متشخّصة'],['no','لأ، لسه محتاج تشخيص']]},
    cornea:{t:'الحالة في القرنية متشخّصة بالفعل؟',o:[['yes','أيوه، قالوا لي قرنية مخروطية'],['no','لأ، لسه محتاج تشخيص']]},
    strong:{t:'عايز تشيل النظارة تماماً؟',o:[['yes','أيوه، عايز أشيلها'],['no','لأ، عايز رؤية أوضح بس']]}
  };
  var RES={
    'weak|yes':{h:'الليزك والفمتوليزك',p:'تصحيح قصر وطول النظر والاستجماتيزم، مع فحص شامل لتحديد مدى ملاءمة العملية لك.',q:'من المناسب لعملية الليزك؟ غالبًا من تجاوز ١٨ عامًا، واستقر نظره لمدة تقارب السنة، وقرنيته سليمة وسمكها كافٍ. الفحص الشامل قبل العملية هو الذي يحدد ذلك لكل حالة.'},
    'weak|no':{h:'كشف وتقييم شامل',p:'أول خطوة في مسار الزيارة المنشور: كشف وتقييم شامل، وبعده شرح الخيارات وخطة العلاج.',q:'الفحص الشامل قبل العملية هو الذي يحدد مدى ملاءمة أي إجراء لكل حالة.'},
    'haze|yes':{h:'المياه البيضاء',p:'إزالة المياه البيضاء بالموجات الصوتية وزراعة عدسات أحادية أو متعددة البؤر.',q:'هل تُعالج المياه البيضاء بالقطرات أو النظارة؟ لا، العلاج الفعّال هو استبدال العدسة المعتمة بعدسة مزروعة في عملية قصيرة بالموجات فوق الصوتية، وغالبًا بتخدير موضعي.'},
    'haze|no':{h:'كشف وتقييم شامل',p:'أول خطوة في مسار الزيارة المنشور: كشف وتقييم شامل لتحديد سبب الضباب قبل أي إجراء.',q:'الفحص الشامل قبل العملية هو الذي يحدد الخيار المناسب لكل حالة.'},
    'cornea|yes':{h:'القرنية المخروطية',p:'تشخيص مبكر وخطة علاج تناسب مرحلة الحالة.',q:'الفحص الشامل قبل العملية هو الذي يحدد الخيار المناسب لكل حالة.'},
    'cornea|no':{h:'كشف وتقييم شامل',p:'أول خطوة في مسار الزيارة المنشور: كشف وتقييم شامل، ولو الحالة اتأكدت بتتحدد خطة العلاج حسب مرحلتها.',q:'الفحص الشامل قبل العملية هو الذي يحدد الخيار المناسب لكل حالة.'},
    'strong|yes':{h:'زراعة العدسات ICL',p:'بديل للّيزك في حالات ضعف النظر الشديد أو رقة القرنية.',q:'ما الفرق بين الليزك وزراعة العدسات ICL؟ الليزك يعدّل شكل القرنية، أما ICL فتوضع فيها عدسة صغيرة داخل العين. وتناسب من لا يصلح لهم الليزك، مثل ضعف النظر الشديد أو رقة القرنية.'},
    'strong|no':{h:'معينات الإبصار',p:'حلول لضعاف البصر لتحسين الرؤية البعيدة والقريبة في الحياة اليومية.',q:'الفحص الشامل قبل العملية هو الذي يحدد الخيار المناسب لكل حالة.'}
  };

  var q2=$('#q2'), q2t=$('#q2-t'), q2o=$('#q2-opts'), res=$('#result');
  var pick={q1:null,q2:null};

  function reset(){
    pick.q1=null; pick.q2=null;
    q2.classList.add('q--dim'); q2.classList.remove('is-live');
    q2t.textContent='اختار من الأول الأول'; q2o.innerHTML='';
    res.hidden=true;
    var h=$('#q2-hint'); if(h) h.hidden=false;
    $$('.opt[data-q1]').forEach(function(b){b.setAttribute('aria-pressed','false')});
  }
  function showResult(){
    var r=RES[pick.q1+'|'+pick.q2];
    if(!r) return;
    $('#res-h').textContent=r.h;
    $('#res-p').textContent=r.p;
    $('#res-q').textContent=r.q;
    res.hidden=false;
    res.scrollIntoView({block:'nearest'});
  }
  $$('.opt[data-q1]').forEach(function(b){
    b.addEventListener('click',function(){
      pick.q1=b.getAttribute('data-q1'); pick.q2=null;
      $$('.opt[data-q1]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      var d=Q2[pick.q1];
      q2t.textContent=d.t;
      q2o.innerHTML='';
      d.o.forEach(function(o){
        var btn=document.createElement('button');
        btn.type='button'; btn.className='opt'; btn.textContent=o[1];
        btn.addEventListener('click',function(){
          pick.q2=o[0];
          $$('.opt',q2o).forEach(function(x){x.setAttribute('aria-pressed',String(x===btn))});
          showResult();
        });
        q2o.appendChild(btn);
      });
      var hh=$('#q2-hint'); if(hh) hh.hidden=true;
      q2.classList.remove('q--dim'); q2.classList.add('is-live');
      res.hidden=true;
    });
  });
  $('#res-reset').addEventListener('click',reset);
  reset();

  /* soft reveals */
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    },{rootMargin:'0px 0px -6% 0px',threshold:.06});
    $$('.g6,.path__l li,.clin__c,.faq__i,.head,.strip__in,.clin-card,.q').forEach(function(e){ e.classList.add('rv'); io.observe(e); });
  }
})();
