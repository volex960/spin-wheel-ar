// عجلة الحظ — المنطق (يشتغل على Node)
function parseEntries(text){
  return String(text||'').split(/\n+/).map(function(s){return s.trim();})
    .filter(function(s){return s.length>0;})
    .filter(function(s,i,a){return a.indexOf(s)===i;});
}
function choose(n,rnd){
  if(!n||n<1)return -1;
  var r=(typeof rnd==='number'?rnd:Math.random());
  return Math.min(n-1,Math.max(0,Math.floor(r*n)));
}
function angleFor(index,n,spins){
  if(!n)return 0;
  var seg=360/n;
  return (spins||5)*360+(360-((index+0.5)*seg));
}
function winnerIndex(rotation,n){
  if(!n)return -1;
  var seg=360/n,a=((rotation%360)+360)%360;
  return Math.floor(((360-a)%360)/seg)%n;
}
if(typeof module!=='undefined')module.exports={parseEntries:parseEntries,choose:choose,angleFor:angleFor,winnerIndex:winnerIndex};
