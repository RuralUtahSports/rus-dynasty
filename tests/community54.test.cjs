// Run: node --test tests/community54.test.cjs
const assert=require('node:assert/strict'),fs=require('node:fs'),{test}=require('node:test');
const source=fs.readFileSync('index.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1].replace(/boot45\(\);\s*$/,'');
function run(body){return new Function('window','document','localStorage','confirm','alert','assert',source+'\nrender=()=>{};save=()=>{};'+body)({addEventListener(){},scrollTo(){}},{getElementById(id){return id==='loadFile'?{addEventListener(){}}:null}},{getItem(){return null},setItem(){},removeItem(){}},()=>true,m=>{throw Error(m)},assert)}
test('community game modes, personal records, payload and save round trip',()=>run(`
 newCareer('3A','Morgan','Test','Standard');launchApproved54=true;scoutAutoRecruit();assert.ok(finishPreseason25());launchApproved54=false;advance();
 const state=communityState54();assert.equal(state.items[0].mode,'simulated');const careerKey=state.careerKey;
 start43('plays');let m=living40().live,guard=0;while(m.q!==4&&guard++<800){if(m.halftime){half43();continue}assert.ok(snap43(m.poss===userSide41(m)?offense43[0][0]:defense43[0][0]))}assert.equal(m.q,4);assert.equal(communityMode54(m),'fully_coached');finalizeLive40();assert.equal(state.items[0].mode,'fully_coached');assert.ok(Number.isFinite(state.items[0].metrics.player_rush_td));
 start43('plays');m=living40().live;snap43(m.poss===userSide41(m)?offense43[0][0]:defense43[0][0]);simPoss43();guard=0;while(m.q!==4&&guard++<80){if(m.halftime)half43();else simQuarter44()}assert.equal(m.q,4);finalizeLive40();assert.equal(state.items[0].mode,'hybrid');
 const payload=communityPayload54(state.items[0]);assert.equal(payload.career_key,careerKey);assert.ok(!('coach' in payload)&&!('key' in payload));const restored=restoreCareer17(JSON.parse(serializeCareer17(S)));assert.equal(restored.community54.items.length,state.items.length);assert.equal(restored.community54.careerKey,careerKey);
`));
test('drive mode records and season/career summaries',()=>run(`
 newCareer('1A','Beaver','Test','Standard');launchApproved54=true;scoutAutoRecruit();assert.ok(finishPreseason25());launchApproved54=false;start43('drives');const m=living40().live;let guard=0;while(m.q!==4&&guard++<400){if(m.halftime)halftime41('Balanced','Balanced');else if(m.pending)fourth41('Go for it');else drive41('Balanced','Normal')}assert.equal(m.q,4);finalizeLive40();assert.equal(communityState54().items[0].mode,'drive_mode');
 let n=0;while(S.phase!=='done'&&n++<40){if(S.phase==='playoff')S.revealed=Object.keys(S.seeds).length;advance()}while(cupPending()&&n++<60)cupAdvance();const items=communityState54().items;for(const category of ['game','season','career','recruiting'])assert.ok(items.some(r=>r.category===category));assert.ok(communityShareItems54().some(x=>x.shareType==='season'));
`));
