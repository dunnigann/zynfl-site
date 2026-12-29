const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const pub=path.resolve(__dirname,'../public'),ctx=vm.createContext({console,Intl});
for(const f of ['rulebook','engine','manager-all-time'])vm.runInContext(fs.readFileSync(path.join(pub,'assets/js',f+'.js'),'utf8'),ctx);
const {LeagueRules:R,LeagueEngine:E,ManagerAllTime:A}=ctx;
let tested=0;
for(const year of Object.keys(R.seasons)){
 const s=E.season(JSON.parse(fs.readFileSync(path.join(pub,'data/league',year+'.json'))));
 for(const owner of Object.keys(s.teams)){
  const want=new Map();
  for(const row of s.rows.filter(r=>r.owner===owner)){
   for(const p of row.st){
    const event=s.ownership.get(p.id)?.findLast(x=>x.t.week<=row.week);
    if(event?.leg.to!==owner||!event.leg.waiver)continue;
    const id=A.playerKey(p),v=want.get(id)||{id,points:0,starts:0,name:p.name};v.points+=p.points;v.starts++;want.set(id,v);
   }
  }
  const exp=[...want.values()].sort((a,b)=>b.points-a.points||b.starts-a.starts||a.name.localeCompare(b.name)).slice(0,10);
  const got=A.waiverLeaders(s,owner);
  assert.equal(got.length,exp.length);
  for(let i=0;i<got.length;i++){assert.equal(got[i].id,exp[i].id);assert.equal(got[i].points,exp[i].points);assert.equal(got[i].starts,exp[i].starts);}
  tested++;
 }
}
const season={ownership:new Map([['1',[{leg:{to:'Test',waiver:true,cost:0},starts:[{week:2,points:1000}]},{leg:{to:null},starts:[]},{leg:{to:'Test',waiver:false},starts:[{week:5,points:2000}]},{leg:{to:'Test',waiver:true},starts:[{week:7,points:3000}]}]]]),appearances:new Map([['1',[{owner:'Test',week:2,player:{id:'1',name:'Test Player',position:'RB'}},{owner:'Test',week:7,player:{id:'1',name:'Test Player',position:'RB'}}]]])};
const row=A.waiverLeaders(season,'Test')[0];assert.equal(row.points,4000);assert.equal(row.starts,2);assert.equal(row.claims,2);
console.log('Verified waiver leaders for '+tested+' manager-seasons and re-acquisition edge case.');
