// The live Yahoo snapshot wins as soon as it arrives. Do not change the archive or zState.
(() => {
'use strict';
const paint = {Jack:'#c62a37',Santi:'#2890c9',Isaac:'#bd904a',Chuck:'#50399e',Quinn:'#148469',
  Tina:'#e65421',Leo:'#1272b3',Akhil:'#bc4125',Brock:'#2f6684',Liam:'#166852',Mitchell:'#c55623',Nick:'#db600e'};
const saved = {"league":{"currentWeek":15},"updatedAt":"2026-12-16T21:24:24.947Z","settings":{"playoffStart":15},"teams":[{"id":10,"owner":"Jack","name":"The Shibuya Gibbsident","rank":1,"seed":1,"w":12,"l":2,"t":0},{"id":12,"owner":"Santi","name":"Bench Warmers United","rank":2,"seed":2,"w":11,"l":3,"t":0},{"id":9,"owner":"Isaac","name":"Chiang Kai-Shough","rank":3,"seed":3,"w":10,"l":4,"t":0},{"id":3,"owner":"Chuck","name":"Kyle Pittenhouse","rank":4,"seed":4,"w":8,"l":6,"t":0},{"id":2,"owner":"Quinn","name":"Pax Amon-Ra","rank":5,"seed":5,"w":7,"l":7,"t":0},{"id":1,"owner":"Tina","name":"Big Nix Energy","rank":6,"seed":6,"w":7,"l":7,"t":0},{"id":4,"owner":"Leo","name":"Garrett’s Mix","rank":7,"seed":7,"w":6,"l":8,"t":0},{"id":5,"owner":"Akhil","name":"Akhil's Avengers","rank":8,"seed":8,"w":5,"l":9,"t":0},{"id":7,"owner":"Brock","name":"Seahawks Super Bowl LX Champs","rank":9,"seed":9,"w":5,"l":9,"t":0},{"id":8,"owner":"Liam","name":"That's What Cheesehead","rank":10,"seed":10,"w":5,"l":9,"t":0},{"id":6,"owner":"Mitchell","name":"Brownian Motion","rank":11,"seed":11,"w":5,"l":9,"t":0},{"id":11,"owner":"Nick","name":"Longhorny","rank":12,"seed":12,"w":3,"l":11,"t":0}],"games":[{"id":"2026:15:2-3","year":2026,"week":15,"start":"2026-12-15","end":"2026-12-21","status":"midevent","complete":false,"playoffs":true,"consolation":false,"aId":3,"bId":2,"aOwner":"Chuck","bOwner":"Quinn","aTeam":"Kyle Pittenhouse","bTeam":"Pax Amon-Ra","aScore":0,"bScore":0,"aProjected":119.09,"bProjected":121.71,"aWinProbability":0.48,"bWinProbability":0.52,"winner":null,"tied":false},{"id":"2026:15:6-8","year":2026,"week":15,"start":"2026-12-15","end":"2026-12-21","status":"midevent","complete":false,"playoffs":true,"consolation":true,"aId":8,"bId":6,"aOwner":"Liam","bOwner":"Mitchell","aTeam":"That's What Cheesehead","bTeam":"Brownian Motion","aScore":0,"bScore":0,"aProjected":90.5,"bProjected":111.03,"aWinProbability":0.32000000000000006,"bWinProbability":0.6799999999999999,"winner":null,"tied":false},{"id":"2026:15:1-9","year":2026,"week":15,"start":"2026-12-15","end":"2026-12-21","status":"midevent","complete":false,"playoffs":true,"consolation":false,"aId":9,"bId":1,"aOwner":"Isaac","bOwner":"Tina","aTeam":"Chiang Kai-Shough","bTeam":"Big Nix Energy","aScore":0,"bScore":0,"aProjected":102.01,"bProjected":103.53,"aWinProbability":0.49,"bWinProbability":0.51,"winner":null,"tied":false},{"id":"2026:15:7-11","year":2026,"week":15,"start":"2026-12-15","end":"2026-12-21","status":"midevent","complete":false,"playoffs":true,"consolation":true,"aId":11,"bId":7,"aOwner":"Nick","bOwner":"Brock","aTeam":"Longhorny","bTeam":"Seahawks Super Bowl LX Champs","aScore":0,"bScore":0,"aProjected":100.98,"bProjected":110.42,"aWinProbability":0.41000000000000003,"bWinProbability":0.59,"winner":null,"tied":false}],"weeks":{"15":{"players":[{"name":"Brock Purdy","owner":"Jack","slot":"QB","points":0},{"name":"Emmett Johnson","owner":"Jack","slot":"RB","points":0},{"name":"Raheim Sanders","owner":"Jack","slot":"RB","points":0},{"name":"Chris Olave","owner":"Jack","slot":"WR","points":0},{"name":"DeVonta Smith","owner":"Jack","slot":"WR","points":0},{"name":"Isaiah Likely","owner":"Jack","slot":"TE","points":0},{"name":"Jordan Mason","owner":"Jack","slot":"FLEX","points":0},{"name":"Ka'imi Fairbairn","owner":"Jack","slot":"K","points":0},{"name":"Vikings","owner":"Jack","slot":"DEF","points":0},{"name":"Bryce Young","owner":"Santi","slot":"QB","points":0},{"name":"Saquon Barkley","owner":"Santi","slot":"RB","points":0},{"name":"Jaylen Warren","owner":"Santi","slot":"RB","points":0},{"name":"Matthew Golden","owner":"Santi","slot":"WR","points":0},{"name":"Zay Flowers","owner":"Santi","slot":"WR","points":0},{"name":"George Kittle","owner":"Santi","slot":"TE","points":0},{"name":"Nico Collins","owner":"Santi","slot":"FLEX","points":0},{"name":"Will Reichard","owner":"Santi","slot":"K","points":0},{"name":"Browns","owner":"Santi","slot":"DEF","points":0},{"name":"Cam Ward","owner":"Isaac","slot":"QB","points":0},{"name":"Christian McCaffrey","owner":"Isaac","slot":"RB","points":0},{"name":"Bucky Irving","owner":"Isaac","slot":"RB","points":0},{"name":"Drake London","owner":"Isaac","slot":"WR","points":0},{"name":"Rome Odunze","owner":"Isaac","slot":"WR","points":0},{"name":"Trey McBride","owner":"Isaac","slot":"TE","points":0},{"name":"DK Metcalf","owner":"Isaac","slot":"FLEX","points":0},{"name":"Evan McPherson","owner":"Isaac","slot":"K","points":0},{"name":"Chiefs","owner":"Isaac","slot":"DEF","points":0},{"name":"C.J. Stroud","owner":"Chuck","slot":"QB","points":0},{"name":"Tony Pollard","owner":"Chuck","slot":"RB","points":0},{"name":"Kenneth Walker III","owner":"Chuck","slot":"RB","points":0},{"name":"Christian Watson","owner":"Chuck","slot":"WR","points":0},{"name":"CeeDee Lamb","owner":"Chuck","slot":"WR","points":0},{"name":"Kyle Pitts Sr.","owner":"Chuck","slot":"TE","points":0},{"name":"Stefon Diggs","owner":"Chuck","slot":"FLEX","points":0},{"name":"Cairo Santos","owner":"Chuck","slot":"K","points":0},{"name":"Ravens","owner":"Chuck","slot":"DEF","points":0},{"name":"Jordan Love","owner":"Quinn","slot":"QB","points":0},{"name":"D'Andre Swift","owner":"Quinn","slot":"RB","points":0},{"name":"Blake Corum","owner":"Quinn","slot":"RB","points":0},{"name":"Amon-Ra St. Brown","owner":"Quinn","slot":"WR","points":0},{"name":"Carnell Tate","owner":"Quinn","slot":"WR","points":0},{"name":"T.J. Hockenson","owner":"Quinn","slot":"TE","points":0},{"name":"Tee Higgins","owner":"Quinn","slot":"FLEX","points":0},{"name":"Tyler Bass","owner":"Quinn","slot":"K","points":0},{"name":"Packers","owner":"Quinn","slot":"DEF","points":0},{"name":"Joe Burrow","owner":"Tina","slot":"QB","points":0},{"name":"Bhayshul Tuten","owner":"Tina","slot":"RB","points":0},{"name":"RJ Harvey","owner":"Tina","slot":"RB","points":0},{"name":"Ladd McConkey","owner":"Tina","slot":"WR","points":0},{"name":"Konata Mumpfield","owner":"Tina","slot":"WR","points":0},{"name":"Brock Bowers","owner":"Tina","slot":"TE","points":0},{"name":"Ted Hurst III","owner":"Tina","slot":"FLEX","points":0},{"name":"Eddy Pineiro","owner":"Tina","slot":"K","points":0},{"name":"49ers","owner":"Tina","slot":"DEF","points":0},{"name":"Jared Goff","owner":"Leo","slot":"QB","points":0},{"name":"Jonathan Taylor","owner":"Leo","slot":"RB","points":0},{"name":"Rhamondre Stevenson","owner":"Leo","slot":"RB","points":0},{"name":"Jameson Williams","owner":"Leo","slot":"WR","points":0},{"name":"Tetairoa McMillan","owner":"Leo","slot":"WR","points":0},{"name":"Hunter Henry","owner":"Leo","slot":"TE","points":0},{"name":"Garrett Wilson","owner":"Leo","slot":"FLEX","points":0},{"name":"Cam Little","owner":"Leo","slot":"K","points":0},{"name":"Lions","owner":"Leo","slot":"DEF","points":0},{"name":"Kirk Cousins","owner":"Akhil","slot":"QB","points":0},{"name":"Chuba Hubbard","owner":"Akhil","slot":"RB","points":0},{"name":"James Cook III","owner":"Akhil","slot":"RB","points":0},{"name":"Malik Nabers","owner":"Akhil","slot":"WR","points":0},{"name":"Luther Burden III","owner":"Akhil","slot":"WR","points":0},{"name":"Sam LaPorta","owner":"Akhil","slot":"TE","points":0},{"name":"KC Concepcion Jr.","owner":"Akhil","slot":"FLEX","points":0},{"name":"Jake Bates","owner":"Akhil","slot":"K","points":0},{"name":"Cardinals","owner":"Akhil","slot":"DEF","points":0},{"name":"Caleb Williams","owner":"Brock","slot":"QB","points":0},{"name":"Breece Hall","owner":"Brock","slot":"RB","points":0},{"name":"Javonte Williams","owner":"Brock","slot":"RB","points":0},{"name":"Ja'Marr Chase","owner":"Brock","slot":"WR","points":0},{"name":"DJ Moore","owner":"Brock","slot":"WR","points":0},{"name":"Harold Fannin Jr.","owner":"Brock","slot":"TE","points":0},{"name":"Pat Bryant","owner":"Brock","slot":"FLEX","points":0},{"name":"Chase McLaughlin","owner":"Brock","slot":"K","points":0},{"name":"Seahawks","owner":"Brock","slot":"DEF","points":0},{"name":"Trevor Lawrence","owner":"Liam","slot":"QB","points":0},{"name":"Josh Jacobs","owner":"Liam","slot":"RB","points":0},{"name":"Derrick Henry","owner":"Liam","slot":"RB","points":0},{"name":"Jaxon Smith-Njigba","owner":"Liam","slot":"WR","points":0},{"name":"Rashee Rice","owner":"Liam","slot":"WR","points":0},{"name":"Tucker Kraft","owner":"Liam","slot":"TE","points":0},{"name":"Sione Vaki","owner":"Liam","slot":"FLEX","points":0},{"name":"Matt Gay","owner":"Liam","slot":"K","points":0},{"name":"Steelers","owner":"Liam","slot":"DEF","points":0},{"name":"Josh Allen","owner":"Mitchell","slot":"QB","points":0},{"name":"Zach Charbonnet","owner":"Mitchell","slot":"RB","points":0},{"name":"Travis Etienne Jr.","owner":"Mitchell","slot":"RB","points":0},{"name":"Justin Jefferson","owner":"Mitchell","slot":"WR","points":0},{"name":"Mike Evans","owner":"Mitchell","slot":"WR","points":0},{"name":"Chig Okonkwo","owner":"Mitchell","slot":"TE","points":0},{"name":"Chase Brown","owner":"Mitchell","slot":"FLEX","points":0},{"name":"Ryan Fitzgerald","owner":"Mitchell","slot":"K","points":0},{"name":"Bills","owner":"Mitchell","slot":"DEF","points":0},{"name":"Jayden Daniels","owner":"Nick","slot":"QB","points":0},{"name":"Bijan Robinson","owner":"Nick","slot":"RB","points":0},{"name":"Jonah Coleman","owner":"Nick","slot":"RB","points":0},{"name":"DeMario Douglas","owner":"Nick","slot":"WR","points":0},{"name":"Tre Tucker","owner":"Nick","slot":"WR","points":0},{"name":"Travis Kelce","owner":"Nick","slot":"TE","points":0},{"name":"Ashton Jeanty","owner":"Nick","slot":"FLEX","points":0},{"name":"Spencer Shrader","owner":"Nick","slot":"K","points":0},{"name":"Jaguars","owner":"Nick","slot":"DEF","points":0}]}}};
const esc = s => String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const points = x => Number.isFinite(x)?x.toFixed(2):'—';
const state = name => {
  const place=window.ZYNFL_MANAGER_LOCATIONS?.[name]?.label||'';
  if(place==='New York City')return 'New York';
  if(place==='Washington, DC')return 'Washington, DC';
  return place.split(', ').at(-1);
};
const slots=['QB','RB','RB','WR','WR','TE','FLEX','K','DEF'];
let selected,modal,shell,crest;
const art=new Map();
function image(url){
  return new Promise(resolve=>{
    const img=new Image();
    img.onload=()=>resolve(img); img.onerror=()=>resolve(null);
    img.src=url;
  });
}
// A saturated hue shared by many pixels is more useful than the average
// of white type, dark outlines and transparent space around the team icon.
function palette(pic,owner){
  const fallback=paint[owner]||'#234d99';
  if(!pic || owner==='Nick') return fallback;
  const sample=document.createElement('canvas');
  sample.width=sample.height=48;
  const ctx=sample.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(pic,0,0,48,48);
  const data=ctx.getImageData(0,0,48,48).data;
  const bins=Array.from({length:24},()=>[0,0,0,0]);
  for(let i=0;i<data.length;i+=4){
    const r=data[i],g=data[i+1],b=data[i+2],max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min;
    if(data[i+3]<140 || max<45 || delta<28 || delta/max<.24)continue;
    const hue=max===r?(g-b)/delta:max===g?2+(b-r)/delta:4+(r-g)/delta;
    const bin=bins[(Math.round(hue*4)+24)%24],w=delta*(delta/max);
    bin[0]+=w;bin[1]+=r*w;bin[2]+=g*w;bin[3]+=b*w;
  }
  const [sum,...rgb]=bins.sort((a,b)=>b[0]-a[0])[0];
  if(sum<1700)return fallback;
  const normalize=Math.max(160,Math.min(245,Math.max(...rgb)/sum))/Math.max(...rgb);
  return '#'+rgb.map(c=>Math.round(c*normalize).toString(16).padStart(2,'0')).join('');
}
function teamArt(team){
  const key=team.id,prior=art.get(key);
  if(prior && prior.expires>Date.now())return prior.ready;
  const record={expires:Date.now()+60000};
  record.ready=image('/api/yahoo/team-logo/'+key).then(pic=>{
    if(pic)record.expires=Date.now()+3600000;
    return {pic,color:palette(pic,team.owner)};
  });
  art.set(key,record);
  return record.ready;
}
// Tint only the cobalt shell. Keep the chrome, white cage and visor neutral.
// Mirror the shell first, then paint the curved decal so lettering always reads correctly.
function renderHelmet(canvas,base,pic,color,reverse){
  if(!base)return;
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.clearRect(0,0,w,h);
  ctx.save();
  if(reverse){ctx.translate(w,0);ctx.scale(-1,1)}
  ctx.drawImage(base,0,0,w,h);
  ctx.restore();
  const pixels=ctx.getImageData(0,0,w,h),data=pixels.data;
  const rgb=color.slice(1).match(/../g).map(x=>parseInt(x,16)/255);
  for(let i=0;i<data.length;i+=4){
    const r=data[i],g=data[i+1],b=data[i+2],amount=b-Math.max(r,g);
    if(amount<=4||!data[i+3])continue;
    const k=Math.min(1,(amount-4)/36);
    const shine=r*.75+g*.25, shade=(b-shine)*1.16;
    for(let c=0;c<3;c++)data[i+c]=data[i+c]*(1-k)+k*(shine+shade*rgb[c]);
  }
  ctx.putImageData(pixels,0,0);
  if(!pic)return;
  ctx.save();ctx.translate(w*(reverse ? .662 : .338),h*.306);
  ctx.rotate(reverse ? .15 : -.15);ctx.scale(w*.164,h*.18);
  ctx.beginPath();ctx.arc(0,0,1,0,2*Math.PI);
  ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.022;ctx.stroke();
  ctx.clip();
  const ratio=pic.naturalWidth/pic.naturalHeight;
  const dx=Math.max(1,ratio),dy=Math.max(1,1/ratio);
  ctx.drawImage(pic,-dx,-dy,2*dx,2*dy);
  const finish=ctx.createLinearGradient(0,-1,0,1);
  finish.addColorStop(0,'rgba(255,255,255,.29)');finish.addColorStop(.34,'rgba(255,255,255,0)');
  finish.addColorStop(1,'rgba(5,10,23,.25)');ctx.fillStyle=finish;ctx.fillRect(-1,-1,2,2);
  ctx.strokeStyle='#ffffff55';ctx.lineWidth=.024;ctx.stroke();ctx.restore();
}
async function dress(el,team,reverse){
  const canvas=el.querySelector('canvas');
  shell ||= image('assets/images/game-day-shell.webp');
  crest ||= image('assets/images/logo/zynfl-logo.png');
  const prepared=teamArt(team);
  const [base,mark]=await Promise.all([shell,crest]);
  if(!el.isConnected)return;
  renderHelmet(canvas,base,mark,paint[team.owner]||'#24539d',reverse);
  const {pic,color}=await prepared;
  if(!pic||!el.isConnected)return;
  el.style.setProperty('--paint',color);
  renderHelmet(canvas,base,pic,color,reverse);
}
function lineups(parent,g,week,ctx){
  const dialog=modal=document.createElement('dialog');
  dialog.className='gd-sheet';dialog.setAttribute('aria-labelledby','gd-title');
  const sides=[g.aOwner,g.bOwner].map(o=>week.players?.filter(p=>p.owner===o)||[]);
  function cell(slot,i,side){
    const row=sides[side].filter(p=>p.slot===slot)[i-slots.indexOf(slot)];
    return `<span>${row?esc(row.name):sides[side].length?'Empty':'—'}${row&&Number.isFinite(row.points)?`<b>${points(row.points)}</b>`:''}</span>`;
  }
  dialog.innerHTML=`<form method="dialog"><button type="submit" aria-label="Close lineups">×</button></form>
   <p class="gd-label">Week ${g.week} · Starting lineups</p><h2 id="gd-title">${esc(g.aOwner)} vs ${esc(g.bOwner)}</h2>
   <div class="gd-total"><b>${points(g.aScore)}</b>${g.complete?'Final':'Score'}<b>${points(g.bScore)}</b></div>
   ${slots.map((slot,i)=>`<div class="gd-slot">${cell(slot,i,0)}<em>${slot}</em>${cell(slot,i,1)}</div>`).join('')}
   <div class="gd-links"><button data-link="matchups">All matchups</button><button data-link="playoffPredictor">Playoffs</button></div>`;
  parent.append(dialog);
  dialog.onclose=()=>{dialog.remove();if(modal===dialog)modal=null};
  dialog.onclick=e=>{
    const b=e.target.closest('[data-link]');
    if(b){dialog.close();ctx.navigate(b.dataset.link)}
    else if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
  };
  dialog.showModal();
}
function panel(t,away,post){
  const name=t.owner,number=post?t.seed||t.rank:t.rank;
  return `<article class="gd-team ${away?'gd-away':'gd-home'}" style="--paint:${paint[name]||'#24539d'}">
   <div class="gd-paper" aria-hidden="true"></div>
   <div class="gd-tag"><b>${away?'Away':'Home'}</b><span>${esc(state(name))}</span></div>
   <div class="gd-info"><div><strong>${number?'#'+number:'—'}</strong>${post?'Seed':'Rank'}</div>
     <div><strong>${t.w}–${t.l}${t.t?'–'+t.t:''}</strong>Record</div></div>
   <button type="button" class="gd-hat" aria-label="Open ${esc(name)}’s manager profile">
     <canvas aria-hidden="true" width="900" height="720"></canvas>
   </button>
   <div class="gd-caption ${t.name.length>24?'gd-long':t.name.length>19?'gd-medium':''}"><h2>${esc(t.name)}</h2><p>${esc(name)}</p></div></article>`;
}
const key=g=>g.id||[g.week,g.aId,g.bId].join(':');
function mount(root,ctx){
  const season=[window.ZYNFL_PLAYOFF_LIVE,window.ZYNFL_YAHOO_SEASONS?.find(s=>s.year===2026),saved]
    .filter(s=>s?.league&&s.teams?.length&&s.games?.length)
    .sort((a,b)=>b.league.currentWeek-a.league.currentWeek||Date.parse(b.updatedAt)-Date.parse(a.updatedAt))[0];
  const target=season.league.currentWeek;
  const weekNo=Math.max(0,...season.games.filter(g=>g.week<=target && g.aOwner && g.bOwner).map(g=>g.week));
  const week=season.weeks?.[weekNo]||{};
  const teams=new Map(season.teams.map(t=>[t.owner,t]));
  const games=season.games.filter(g=>g.week===weekNo&&teams.has(g.aOwner)&&teams.has(g.bOwner))
    .sort((a,b)=>Number(a.consolation)-Number(b.consolation));
  if(!games.length){root.innerHTML='<section class="gd-empty"><h1>ZYNFL</h1><a href="#matchups">Matchups</a></section>';return}
  root.innerHTML=`<section class="game-day" aria-label="Featured matchups">
   <div class="gd-current" aria-live="polite"></div>
   <nav class="gd-tabs" aria-label="Week ${weekNo} matchups" style="--count:${games.length}">${games.map(g=>`<button type="button">${esc(g.aOwner)} <span>vs</span> ${esc(g.bOwner)}</button>`).join('')}</nav></section>`;
  const area=root.querySelector('.gd-current'),tabs=[...root.querySelectorAll('.gd-tabs button')];
  function draw(g){
    selected=key(g);
    const a=teams.get(g.aOwner),b=teams.get(g.bOwner);
    const rival=ctx.D.rivalries.find(r=>r.owners.length===2 && r.owners.includes(a.owner) && r.owners.includes(b.owner));
    const start=season.settings?.playoffStart||15,post=g.playoffs||weekNo>=start;
    const label=post?`<i>/</i> Playoffs <i>/</i> Round ${Math.max(1,weekNo-start+1)}${g.consolation?'<i>/</i> Consolation':''}`:'<i>/</i> Regular season';
    tabs.forEach((tab,i)=>tab.setAttribute('aria-pressed',String(games[i]===g)));
    const proj=Number.isFinite(g.aProjected)&&Number.isFinite(g.bProjected);
    const score=g.complete||!proj;
    area.innerHTML=`<h1 class="gd-label">Week ${weekNo} ${label}</h1>
     <div class="gd-field">
      ${panel(a,true,post)}
      <div class="gd-middle">${rival?`<button class="gd-rival" aria-label="View ${esc(rival.name)} rivalry">
       <img src="${esc(ctx.rivalryPhoto(rival.id))}" alt=""><span>${esc(rival.name)}</span></button>`:'<span class="gd-vs">VS</span>'}</div>
      ${panel(b,false,post)}
     </div>
     <div class="gd-under">
       <div class="gd-scores"><b>${points(score?g.aScore:g.aProjected)}</b><span>${g.complete?'Final':proj?'Projected':'Score'}</span><b>${points(score?g.bScore:g.bProjected)}</b></div>
       <button type="button" class="gd-open">View lineups</button>
     </div>`;
    area.querySelectorAll('.gd-team').forEach((el,i)=>{
      const team=i?b:a;
      dress(el,team,!!i);
      el.querySelector('button').onclick=()=>ctx.profile(team.owner);
    });
    if(rival)area.querySelector('.gd-rival').onclick=()=>{
      ctx.navigate('rivalry');ctx.showRivalry(rival.id);
      document.getElementById('rivalryDetail')?.scrollIntoView({block:'start'});
    };
    area.querySelector('.gd-open').onclick=()=>lineups(root,g,week,ctx);
  }
  tabs.forEach((tab,i)=>tab.onclick=()=>{if(selected!==key(games[i]))draw(games[i])});
  draw(games.find(g=>key(g)===selected)||games[0]);
}
function destroy(){if(modal?.open)modal.close()}
window.ZYNFL_HOME={mount,destroy};
})();
