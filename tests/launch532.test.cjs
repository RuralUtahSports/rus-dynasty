// Run: node --test tests/launch532.test.cjs
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {test}=require('node:test');
const source=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1].replace(/boot45\(\);\s*$/,'');
function run(body){
 const doc={getElementById(id){return id==='loadFile'?{addEventListener(){}}:null}};
 return new Function('window','document','localStorage','confirm','alert','assert',source+'\nrender=()=>{};save=()=>{};'+body)({addEventListener(){},scrollTo(){}},doc,{},()=>{throw Error('Unexpected native confirmation')},m=>{throw Error(m)},assert)
}
test('Morgan and Beaver launch through game-owned confirmation and simulate Week 1',()=>run(`
 for(const school of ['Morgan','Beaver']){
  const cls=Object.keys(DATA).find(c=>DATA[c].some(t=>t[0]===school));
  newCareer(cls,school,'Launch test','Rookie');
  let a=scoutRecruitState();
  assert.equal(a.limit,market52CpuCap(school));
  let pending;
  launchDialog54=(title,message,action)=>{pending=action};
  launchAutoRecruit54();assert.equal(a.done,false);
  launchApproved54=true;assert.ok(pending());launchApproved54=false;
  assert.ok(a.done);assert.ok(S.invited<=a.limit);
  const restored=restoreCareer17(JSON.parse(serializeCareer17(S)));S=restored;
  launchFinish54();assert.ok(preseason25());
  launchApproved54=true;assert.ok(pending());launchApproved54=false;
  assert.equal(preseason25(),false);assert.equal(S.week,0);assert.ok(upcoming40());
  advance();assert.equal(S.week,1);
 }
`));
test('weekly allocations are retained only for unsigned prospects and stay within budget',()=>run(`
 newCareer('3A','Morgan','Recruit test','Rookie');
 const a=scoutRecruitState(),p=a.list[0];
 market52SetPoints(p.id,15);scoutResolveTransfers();
 assert.ok(scoutAdvanceRecruit());
 assert.equal(a.week,2);
 assert.equal(a.alloc[p.id]||0,p.status==='open'&&S.invited<a.limit?15:0);
 assert.ok(Object.values(a.alloc).reduce((x,y)=>x+y,0)<=scoutBudget());
`));
