(function(){
  var COLORS=['#0f5c4d','#c9762a','#1f3a8a','#8a2f3f','#3f6b1f','#7a3b1f','#2b6b6b','#8a6b10'];
  var K='vz_spin_v1',rot=0,spinning=false,hist=[];
  function $(i){return document.getElementById(i);}
  var cv,ctx;
  function entries(){return parseEntries($('items').value);}
  function draw(){
    var list=entries(),n=list.length;
    ctx.clearRect(0,0,cv.width,cv.height);
    var R=cv.width/2-8,cx=cv.width/2,cy=cv.height/2;
    if(!n){ctx.fillStyle='#e3e8f0';ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill();return;}
    var seg=Math.PI*2/n;
    for(var i=0;i<n;i++){
      var a0=rot*Math.PI/180+i*seg,a1=a0+seg;
      ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,a0,a1);ctx.closePath();
      ctx.fillStyle=COLORS[i%COLORS.length];ctx.fill();
      ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();
      var mid=a0+seg/2,tr=R*0.62;
      var tx=cx+Math.cos(mid)*tr,ty=cy+Math.sin(mid)*tr;
      ctx.fillStyle='#fff';ctx.font='bold 22px "Segoe UI",Tahoma,Arial';
      ctx.textAlign='center';ctx.textBaseline='middle';
      var t=list[i].length>14?list[i].slice(0,13)+'…':list[i];
      ctx.fillText(t,tx,ty);
    }
    ctx.beginPath();ctx.arc(cx,cy,26,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();
    ctx.beginPath();ctx.moveTo(cx,20);ctx.lineTo(cx-16,52);ctx.lineTo(cx+16,52);ctx.closePath();
    ctx.fillStyle='#152030';ctx.fill();
  }
  function spin(){
    if(spinning)return;
    var list=entries(),n=list.length,msg=$('msg');
    if(n<2){msg.hidden=false;msg.textContent='اكتب اختيارين على الأقل.';return;}
    msg.hidden=true;spinning=true;$('result').textContent='...';
    var idx=choose(n),target=angleFor(idx,n,5)+Math.random()*20,start=rot,dur=3200,t0=performance.now();
    function step(t){
      var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
      rot=start+(target-start)*e;draw();
      if(p<1)requestAnimationFrame(step);
      else{
        spinning=false;rot=((rot%360)+360)%360;
        var w=winnerIndex(rot,n),name=list[w];
        $('result').textContent=name;
        hist.unshift({name:name,at:new Date().toLocaleString('ar-EG',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})});
        hist=hist.slice(0,20);saveHist();drawHist();
      }
    }
    requestAnimationFrame(step);
  }
  function saveHist(){localStorage.setItem(K,JSON.stringify(hist));}
  function drawHist(){
    var tb=$('rows');tb.innerHTML='';
    hist.forEach(function(h){
      var tr=document.createElement('tr');
      tr.innerHTML='<td></td><td></td>';
      tr.children[0].textContent=h.name;tr.children[1].textContent=h.at;
      tb.appendChild(tr);
    });
    $('empty').hidden=hist.length>0;
  }
  $('spin').onclick=spin;
  $('shuffle').onclick=function(){
    var l=entries();for(var i=l.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=l[i];l[i]=l[j];l[j]=t;}
    $('items').value=l.join('\n');draw();
  };
  $('remove').onclick=function(){
    var w=$('result').textContent;if(!w||w==='—'||w==='...')return;
    var l=entries().filter(function(x){return x!==w;});
    $('items').value=l.join('\n');draw();
  };
  $('items').addEventListener('input',function(){localStorage.setItem(K+'_items',$('items').value);draw();});
  (function init(){
    cv=$('wheel');ctx=cv.getContext('2d');
    var saved=localStorage.getItem(K+'_items');if(saved)$('items').value=saved;
    try{hist=JSON.parse(localStorage.getItem(K)||'[]');}catch(e){hist=[];}
    drawHist();draw();
  })();
})();
