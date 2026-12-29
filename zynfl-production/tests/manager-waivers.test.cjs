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

// All Seasons must rank every player-season independently by qualifying
// waiver-acquired starter points, including the season attached to each row.
const seasons=Object.keys(R.seasons).map(y=>E.season(JSON.parse(fs.readFileSync(path.join(pub,'data/league',y+'.json')))));
const owners=[...new Set(seasons.flatMap(s=>Object.keys(s.teams)))];
for(const owner of owners){
 const totals=new Map();
 for(const s of seasons)for(const row of s.rows.filter(r=>r.owner===owner))for(const p of row.st){
  const event=s.ownership.get(p.id)?.findLast(x=>x.t.week<=row.week);
  if(event?.leg.to!==owner||!event.leg.waiver)continue;
  const id=A.playerKey(p), key=s.year+':'+id;
  const val=totals.get(key)||{id,year:s.year,name:p.name,points:0,starts:0};
  val.points+=p.points;val.starts++;totals.set(key,val);
 }
 const expected=[...totals.values()].sort((a,b)=>b.points-a.points||b.starts-a.starts||a.name.localeCompare(b.name)||b.year-a.year).slice(0,10);
 const actual=A.allSeasonWaiverLeaders(seasons,owner);
 assert.equal(actual.length,expected.length,owner);
 for(let i=0;i<actual.length;i++)for(const key of ['id','year','points','starts'])assert.equal(actual[i][key],expected[i][key],owner+' '+key+' #'+i);
}
const historical=[{...season,year:2024},{...season,year:2025}];
const repeated=A.allSeasonWaiverLeaders(historical,'Test');
assert.equal(repeated.length,2);assert.equal(repeated[0].year,2025);assert.equal(repeated[0].points,4000);assert.equal(repeated[1].year,2024);assert.equal(repeated[1].points,4000);
console.log('Verified all-season waiver leaders for '+owners.length+' managers, including separate player-seasons.');
