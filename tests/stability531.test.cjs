// Run from the repository root with node --test tests/*.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const {test} = require('node:test');
const source = fs.readFileSync('index.html','utf8')
  .match(/<script>([\s\S]*?)<\/script>/)[1].replace(/boot45\(\);\s*$/, '');
function run(body) {
  const doc = {getElementById(id){return id==='loadFile'?{addEventListener(){}}:null}};
  return new Function('window','document','localStorage','confirm','alert','assert','crypto',
    source+'\nreturn (async()=>{'+body+'})()')(
    {addEventListener(){},scrollTo(){}}, doc, {}, ()=>true, assert.fail, assert, require('node:crypto'));
}

test('reload keeps archived boxes and repacks changed current boxes',()=>run(`
  const season=year=>({year,official:[{box17:[[1]]}],off:[{box17:[[2]]}],
    cup:{rounds:[{matches:[{box17:[[3]]}]}]}});
  const original={year:2028,results:[],dynasty:{years:{2027:season(2027),2028:season(2028)}}};
  const raw=serializeCareer17(original);
  const restored=restoreCareer17(JSON.parse(raw));
  assert.deepEqual(restored,original);
  const pack=packBoxes17;
  let calls=0;
  packBoxes17=input=>{calls++;return pack(input)};
  restored.dynasty.years[2028].official[0].box17=[[4]];
  assert.deepEqual(restoreCareer17(JSON.parse(serializeCareer17(restored))),restored);
  assert.equal(calls,1);
`));

test('a personal induction appears only at eligible schools and on the career timeline',()=>run(`
  S={school:'Rich',year:2036,history:[],dynasty:{years:{}},carousel37:{retired:true},
     hall53:{checked:'2036|1',players:{},coaches:{user:{key:'user',name:'Example',
       schoolsEligible:['Rich'],inducted:2036}}}};
  const count=n=>legacy53Timeline(n).filter(e=>e.title==='Coach Hall of Fame induction').length;
  assert.equal(count('Juab'),0);
  assert.equal(count('Rich'),1);
  assert.equal(count(),1);
`));

test('graduation in spring 2028 first qualifies in 2031',()=>run(`
  S={year:2030,carousel37:{retired:false,reviews:{}}};
  const stats={n:'Rich',gp:40,pass:16000,td:120,mvp:2,ovr:95,titles:2};
  legacy53Careers=()=>[{...stats,key:'senior',grade:12,last:2027,schools:{Rich:stats}}];
  coaching32=()=>[];
  assert.equal(legacy53Hall().players.senior,undefined);
  S.year++;
  const p=legacy53Hall().players.senior;
  assert.equal(p.inducted,2031);
  assert.equal(p.state,true);
  assert.deepEqual(p.schoolsEligible,['Rich']);
  S.year++;
  assert.equal(legacy53Hall().players.senior,p);
`));

test('failed queued saves retain durable data and allow retry',()=>run(`
  let disk={raw:'original',rev:'r1'};
  slots45.set(1,disk);
  const jobs=[];
  db45={transaction(){
    const q={},store={get:()=>q,put:record=>{disk=record}};
    const tx={objectStore:()=>store,abort:()=>tx.onabort()};
    jobs.push(ok=>{if(!ok)return tx.abort();q.result=disk;q.onsuccess();if(disk!==q.result)tx.oncomplete()});
    return tx;
  }};
  const a=write45(1,'first'),b=write45(1,'second');
  assert.equal(read45(1),'original');
  jobs.shift()(false);jobs.shift()(true);
  assert.deepEqual(await Promise.all([a,b]),[false,false]);
  assert.equal(read45(1),'original');
  assert.equal(await settled45(1),false);
  const c=write45(1,'retry'),d=write45(1,'latest');
  jobs.shift()(true);jobs.shift()(true);
  assert.deepEqual(await Promise.all([c,d]),[true,true]);
  assert.equal(read45(1),'latest');
  const e=write45(1,'conflict');
  disk={raw:'other tab',rev:'external'};
  jobs.shift()(true);
  assert.equal(await e,false);
  assert.equal(disk.raw,'other tab');
`));

test('quota warning and fallback failure keep backup available',()=>run(`
  const message={},button={},box={querySelector:k=>k==='span'?message:button};
  document.getElementById=id=>id==='storage45'?box:null;
  S={year:2031};
  window.navigator={storage:{estimate:async()=>({usage:95,quota:100})}};
  db45={};
  await checkSpace45(1);
  assert.match(message.textContent,/running low/);
  db45=null;
  let previous='safe';
  localStorage.setItem=()=>{throw Error('quota')};
  localStorage.removeItem=()=>{previous=null};
  localStorage.getItem=()=>previous;
  assert.throws(()=>write45(1,'new'),/quota/);
  storageOK=false;status45();
  assert.equal(read45(1),'safe');
  assert.match(message.textContent,/Save failed/);
  assert.equal(button.hidden,false);
`));

test('advancing a season persists only the finalized job decision',()=>run(`
  const writes=[];
  render=()=>{};
  localStorage.setItem=(key,raw)=>writes.push(raw);
  // Keep save bookkeeping but skip the expensive disk format during game weeks.
  const serialize=serializeCareer17;
  serializeCareer17=()=>'week';
  newCareer('3A','Juab','Test','Rookie');
  assert.ok(finishPreseason25());
  for(let i=0;i<40&&S.phase!=='done';i++){
    if(S.phase==='playoff')S.revealed=Object.keys(S.seeds).length;
    advance();
  }
  for(let i=0;i<12&&cupPending();i++)cupAdvance();
  const review=review37(),year=S.year,dest=review.fired?review.offers[0]:S.school;
  serializeCareer17=serialize;
  writes.length=0;
  chooseJob37(dest);
  assert.equal(writes.length,1);
  const next=restoreCareer17(JSON.parse(writes[0]));
  assert.equal(next.year,year+1);
  assert.equal(next.school,dest);
  assert.equal(next.carousel37.reviews[year].choice,dest);
  assert.ok(next.dynasty.years[year].signing53.length);
`));
