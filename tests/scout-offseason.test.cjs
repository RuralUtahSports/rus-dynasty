// Run from the repository root: node tests/scout-offseason.test.cjs
// Exercises the actual inline engine without a browser; it is not a UI test.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].filter(([,body])=>/boot45\(\);\s*$/.test(body));
assert.equal(scripts.length, 1);
const script = scripts[0][1].replace(/boot45\(\);\s*$/, '');
const test = 
  "save=function(){if(S)dynastySync()};render=function(){if(S)dynastySync()};\n" +
  "const check=(v,m)=>{if(!v)throw Error(m)};\n" +
  "newCareer('3A','Juab','Scout test','Rookie');set50('mode',2);setTryoutLimit28(5);\n" +
  "check(Object.keys(S.world).length===116,'world count');\n" +
  "let a=scoutRecruitState();check(a.limit===market52CpuCap(S.school)&&a.list.length>900,'configured intake and statewide pool');check(new Set(a.list.map(p=>p.id)).size===a.list.length,'unique prospects');check(a.list.every(p=>market52Boost(p,p.home)===.4&&Object.keys(S.world).every(n=>market52Distance(p,p.home)<=market52Distance(p,n)+.000001)),'closest hometown bonus');\n" +
  "market52Tab='roster';check(scoutRecruitPanel().includes('Current depth:'),'depth UI');market52Tab='recruits';\n" +
  "scoutAllocate(a.list[0].id,15);check(scoutRemaining(a)===scoutBudget()-15,'weekly budget');check(a.targets.includes(a.list[0].id),'automatic target');market52Profile=a.list[0].id;check(scoutRecruitPanel().includes('type=\"range\"'),'slider UI');market52Profile=null;\n" +
  "S=restoreCareer17(JSON.parse(serializeCareer17(S)));a=scoutRecruitState();check(a.alloc[a.list[0].id]===15,'save round trip');\n" +
  "const seasons=[];for(let i=0;i<2;i++){const year=S.year,school=S.school,rec=scoutRecruitState();\n" +
  "for(let j=0;j<4;j++)check(scoutAdvanceRecruit(true),'recruit week');check(rec.done&&S.invited<=rec.limit,'intake cap');\n" +
  "const before=archive17(),keys=(before.scoutFreshmen||[]).map(x=>x.key);check(keys.length===new Set(keys).size,'unique commitments');\n" +
  "for(const p of before.scoutFreshmen||[]){check(p.to===S.school?S.roster.some(x=>x.key45===p.key):Object.values(before.players17[p.to]||{}).some(x=>x[4]===p.key),'commitment roster')}\n" +
  "check(finishPreseason25(),'finish preseason');let steps=0;while(S.phase!=='done'&&steps++<40){if(S.phase==='playoff')S.revealed=Object.keys(S.seeds).length;advance()}check(S.phase==='done','season completed');\n" +
  "let cup=0;while(cupPending()&&cup++<12)cupAdvance();check(!cupPending(),'Cup completed');\n" +
  "const y=archive17(),old=JSON.stringify(y.classes);for(const c of scoutClasses(y)){check(y.champions.some(x=>x.cls===c),'class champion');check(scoutBracket(y,c).includes('Champion'),'archived bracket')}\n" +
  "const r=review37(),dest=r.fired?r.offers[0]:school;check(!!dest,'career destination');chooseJob37(dest);check(S.year===year+1,'season rollover');check(JSON.stringify(S.dynasty.years[year].classes)===old,'historical alignment');check(scoutRecruitState().key===scoutKey(),'fresh offseason');check(Object.keys(S.world).length===116,'world count preserved');seasons.push({year,school,champions:y.champions.length,realignment:!!S.cycles50?.[S.year]})}\n" +
  "const w=scoutTransfers(),dest=scoutNearby(S.school)[0],eligible=S.roster.filter(p=>!p.starter&&p.yr>=10).slice(0,3);check(eligible.length===3,'fixture players');\n" +
  "w.scoutRequests=eligible.map(p=>({id:p.id,name:p.name,pos:p.pos,to:dest,reason:'Seeking more playing time',status:'pending'}));w.scoutAttempts=0;S.coach38.levels.leadership=1;\n" +
  "scoutDecideTransfer(eligible[0].id,true);check(w.scoutAttempts===1,'one attempt');scoutDecideTransfer(eligible[1].id,true);check(w.scoutRequests[1].status==='pending','second attempt blocked');scoutResolveTransfers();check(w.scoutRequests.every(o=>o.status!=='pending'),'all decisions complete');check(!S.roster.some(p=>p.id===eligible[1].id||p.id===eligible[2].id),'departures removed');S.coach38.levels.leadership=10;check(scoutRetentionLimit()===4,'leadership limit');return {seasons,retention:w.scoutRequests.map(x=>x.status)};";
const run = new Function('window','document','localStorage','alert','confirm',script+'\n'+test);
const result = run(
  {addEventListener(){},scrollTo(){}},
  {getElementById(){return {addEventListener(){}}}},
  {getItem(){return null},setItem(){},removeItem(){}},
  ()=>{},()=>true
);
console.log(JSON.stringify(result,null,2));
