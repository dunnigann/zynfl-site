// Three independent filters. Existing scope buttons supply both themes and wrapping.
const recordFilters=(()=>{
 let phase='regular',rate=false;
 const periods=[['regular','Regular Season Only'],['playoffs','Playoffs Only'],['both','Both Included']];
 function markup(style){
  const group=(key,label,items,selected)=>`<div class="${style}" role="group" aria-label="${label}">${items.map(([value,text])=>`<button type="button" data-split="${key}" value="${value}" class="${value===selected?'active':''}" aria-pressed="${value===selected}">${text}</button>`).join('')}</div>`;
  return `<div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px 24px;margin-bottom:20px">${group('period','Games included',periods,phase)}${group('rate','Scoring basis',[['sum','Total'],['avg','Per Game']],rate?'avg':'sum')}</div>`;
 }
 function bind(root,draw){
  for(const b of root.querySelectorAll('[data-split]'))b.onclick=()=>{
   if(b.dataset.split==='period')phase=b.value;else rate=b.value==='avg';
   for(const other of b.parentElement.querySelectorAll('button')){
    other.classList.toggle('active',other===b);
    other.setAttribute('aria-pressed',String(other===b));
   }
   draw();
  };
 }
 return {markup,bind,get phase(){return phase},get rate(){return rate}};
})();
