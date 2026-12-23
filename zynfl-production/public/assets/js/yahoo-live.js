/* The existing archive is an immediate offline fallback. Successful API reads
   are applied together; repeated refreshes always rebuild from the same base. */
(()=>{
 const base=structuredClone({ZYNFL_DATA:window.ZYNFL_DATA,ZYNFL_2026:window.ZYNFL_2026,ZYNFL_2026_LEADERS:window.ZYNFL_2026_LEADERS});
 const {current:active}=LeagueRules,registered=LeagueBridge.years.slice().reverse();
 const seasons=new Map();let busy=false,applied=false,revision='',lastArchive=0,pendingView=false;
 async function get(year){const r=await fetch(`/api/yahoo/season/${year}`,{cache:'no-store',signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Yahoo data is temporarily unavailable');const s=await r.json();if(s.year!==year||s.schema!==1||s.teams?.length!==LeagueEngine.rule(year).teamCount||!Array.isArray(s.games)||!s.weeks)throw Error('Incomplete Yahoo response');
  const prior=seasons.get(year);
  if(prior&&prior.games.filter(g=>g.complete).some(old=>!s.games.some(g=>g.id===old.id&&g.complete)))throw Error('Regressed Yahoo schedule');
  for(const g of s.games.filter(g=>g.complete))for(const k of ['a','b']){
   const owner=g[k+'Owner'],id=g.week+':'+g[k+'Id'];
   if(!s.rosterFinal?.[id]){if(prior?.rosterFinal?.[id])throw Error('Regressed final roster');continue}
   const rows=s.weeks[g.week]?.players?.filter(p=>p.owner===owner&&LeagueEngine.starter(p))||[];
   if(!rows.length||rows.some(p=>!Number.isFinite(p.points))||new Set(rows.map(p=>p.playerId)).size!==rows.length||LeagueEngine.sum(rows,p=>LeagueEngine.cents(p.points))!==LeagueEngine.cents(g[k+'Score']))throw Error('Unverified Yahoo score');
  }
  return s;}
 function refreshView(){
  if(!document.getElementById('modalBackdrop').hidden||document.querySelector('dialog[open]')||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){pendingView=true;return;}pendingView=false;
  const x=scrollX,y=scrollY,open=[...app.querySelectorAll('details')].map((e,i)=>e.open?i:null).filter(i=>i!=null);
  go((location.hash||'#home').slice(1),{preserveScroll:true});open.forEach(i=>{const el=app.querySelectorAll('details')[i];if(el)el.open=true;});window.scrollTo(x,y);
 }
 async function sync(){
  if(busy||document.hidden)return;busy=true;
  try{
   const years=!applied||Date.now()-lastArchive>3600000?registered:[active];
   const results=await Promise.allSettled(years.map(get));
   results.forEach((r,i)=>{if(r.status==='fulfilled')seasons.set(years[i],r.value);});
   const current=seasons.get(active),prior=window.ZYNFL_PLAYOFF_LIVE;
   const changed=current?.updatedAt!==prior?.updatedAt||current?.league?.currentWeek!==prior?.league?.currentWeek;
   if(current)window.ZYNFL_PLAYOFF_LIVE=current;
   if(seasons.size!==registered.length){
    if(changed&&['playoffPredictor','home'].includes(activePage))refreshView();
    throw Error('Some Yahoo history is temporarily unavailable');
   }
   const all=[...seasons.values()].sort((a,b)=>a.year-b.year),latest=seasons.get(active),key=all.map(s=>`${s.updatedAt}:${s.league?.currentWeek}:${s.coverage?.verifiedRosters}:${s.transactions.length}:${Object.keys(s.powerRankings||{}).length}`).join('|');
   window.ZYNFL_YAHOO_SEASONS=all;
   if(key!==revision){
    const model=window.ZYNFL_YAHOO_MODEL.build(base,all);
    for(const [name,value]of Object.entries(model)){if(value&&!Array.isArray(value)&&window[name]&&!Array.isArray(window[name]))Object.assign(window[name],value);else window[name]=value;}
    PLAYOFF_FINISH=D.finalPlacements;window.ZYNFL_OPTIMAL=window.ZYNFL_YAHOO_MODEL.optimal;
    if(!applied){const page=(location.hash||'#home').slice(1);zState.week=page==='matchups'?(Z26.currentWeek||Z26.week):Z26.week||Z26.currentWeek;}
    revision=key;refreshView();
   }
   document.getElementById('footerMeta').textContent=`Records through ${D.meta.dataThrough}`;
   applied=true;if(years.length===registered.length&&results.every(r=>r.status==='fulfilled'))lastArchive=Date.now();
  }catch(error){console.warn('ZYNFL live update delayed; retrying automatically.');}
  finally{busy=false;}
 }
 document.addEventListener('focusout',()=>{if(pendingView)setTimeout(refreshView,0);});document.addEventListener('click',()=>{if(pendingView)setTimeout(refreshView,0);});
 sync();setInterval(sync,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});window.addEventListener('focus',sync);
})();
