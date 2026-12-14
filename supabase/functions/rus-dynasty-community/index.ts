const allowedOrigins=new Set(['https://ruralutahsports.github.io','https://ruralutahsports.com','https://www.ruralutahsports.com']);
const metricGroups={game:['points','margin','yards','pass_yards','rush_yards','quarter_points','comeback','upset','player_pass','player_rush','player_rec','player_pass_td','player_rush_td','player_rec_td','player_td','player_tackles'],season:['wins','titles','cup_titles'],career:['wins','titles','seasons','cup_titles'],recruiting:['commits']};
const modes=['fully_coached','drive_mode','hybrid','simulated','unknown','mixed'],classes=['1A','2A','3A','4A','5A','6A','8-player'],difficulties=['Rookie','Standard','Veteran'];
Deno.serve(async req=>{
 const origin=req.headers.get('origin')||'';
 const headers={'Content-Type':'application/json','Access-Control-Allow-Origin':allowedOrigins.has(origin)?origin:'https://ruralutahsports.github.io','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'authorization,apikey,content-type','Vary':'Origin','Cache-Control':'no-store'};
 const send=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(origin&&!allowedOrigins.has(origin))return send({error:'Origin not allowed'},403);
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
 const key=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY'),base=Deno.env.get('SUPABASE_URL');
 if(!key||!base)return send({error:'Service unavailable'},503);
 async function rpc(name,body){const response=await fetch(base+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify(body)});if(!response.ok)throw Error('Database request failed');return response.json()}
 try{
 if(req.method==='GET'){
 const q=new URL(req.url).searchParams,c=q.get('category')||'game',metric=q.get('metric')||'points',mode=q.get('mode')||'All',difficulty=q.get('difficulty')||'All',cls=q.get('classification')||'All';
 if(!Object.hasOwn(metricGroups,c)||!metricGroups[c].includes(metric)||!['All',...modes].includes(mode)||!['All',...difficulties].includes(difficulty)||!['All',...classes].includes(cls))return send({error:'Invalid filters'},400);
 return send({records:await rpc('rus_dynasty_leaders_v1',{p_category:c,p_metric:metric,p_mode:mode,p_difficulty:difficulty,p_class:cls}),status:'community-reported'});
 }
 if(req.method!=='POST')return send({error:'Method not allowed'},405);
 const raw=await req.text();if(raw.length>4096)return send({error:'Payload too large'},413);
 const x=JSON.parse(raw),fields=['submission_id','career_key','event_sequence','category','school','opponent','classification','difficulty','mode','season','points_against','metrics'];
 if(!x||typeof x!=='object'||Object.keys(x).some(k=>!fields.includes(k))||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x.submission_id||'')||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x.career_key||'')||!Number.isInteger(x.event_sequence)||x.event_sequence<0||x.event_sequence>20000||!Object.hasOwn(metricGroups,x.category)||!classes.includes(x.classification)||!difficulties.includes(x.difficulty)||!modes.includes(x.mode)||!Number.isInteger(x.season)||x.season<2027||x.season>9999||typeof x.school!=='string'||x.school.length>80||!x.metrics||typeof x.metrics!=='object'||Array.isArray(x.metrics))return send({error:'Invalid result'},400);
 const entries=Object.entries(x.metrics);if(!entries.length||entries.some(([k,v])=>!metricGroups[x.category].includes(k)||!Number.isInteger(v)||v<0||v>1000000))return send({error:'Invalid metrics'},400);
 if(x.category==='game'&&(!Number.isInteger(x.points_against)||x.points_against<0||x.points_against>500||!Number.isInteger(x.metrics.points)||x.metrics.points>500||typeof x.opponent!=='string'||x.opponent===x.school))return send({error:'Invalid game score'},400);
 const status=await rpc('rus_dynasty_submit_v1',{p_row:x});
 return send({status},status==='rate_limited'?429:200);
 }catch(e){return send({error:'Unable to process result'},400)}
});