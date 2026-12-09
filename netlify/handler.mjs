import {randomBytes,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
import {empty,apply,earned,completed} from '../public/state.js';
const sha=s=>createHash('sha256').update(s).digest('hex');
const uid=()=>randomBytes(32).toString('hex');
const norm=s=>typeof s==='string'?s.normalize('NFKC').trim().toLowerCase():'';
const validName=s=>typeof s==='string'&&/^[\p{L}\p{N}_. -]{2,40}$/u.test(s.trim());
const validClass=s=>typeof s==='string'&&/^[\p{L}\p{N}_. -]{1,40}$/u.test(s.trim());
const passwordOK=p=>typeof p==='string'&&p.length>=8&&p.length<=128;
const key=(cl,role,nick)=>`u/${encodeURIComponent(cl)}/${role}/${sha(nick)}`;
const password=p=>{const salt=randomBytes(16).toString('hex');return {salt,hash:scryptSync(p,salt,64).toString('hex')}};
function verifies(p,x){if(!passwordOK(p)||!x?.salt)return false;return timingSafeEqual(scryptSync(p,x.salt,64),Buffer.from(x.hash,'hex'));}
const eq=(a,b)=>typeof a==='string'&&typeof b==='string'&&timingSafeEqual(Buffer.from(sha(a),'hex'),Buffer.from(sha(b),'hex'));
const safe=u=>({nick:u.nick,cl:u.cl,role:u.role,progress:u.progress,revision:u.revision,mustChange:!!u.mustChange});
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store',...headers}});
const fail=(msg,status=400)=>{throw Object.assign(Error(msg),{status})};
const cookie=t=>`netzsession=${t}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${t?60*60*24*14:0}`;
function token(req){return /(?:^|;\s*)netzsession=([a-f0-9]{64})(?:;|$)/.exec(req.headers.get('cookie')||'')?.[1]}
export function makeHandler(store,env=process.env){
 const read=k=>store.get(k,{type:'json'});
 async function mutate(k,fn){for(let i=0;i<8;i++){const row=await store.getWithMetadata(k,{type:'json'});if(!row?.data)fail('Konto nicht gefunden.',404);const updated=fn(row.data);const r=await store.setJSON(k,updated,{onlyIfMatch:row.etag});if(r.modified)return updated;}fail('Gleichzeitige Änderungen. Bitte erneut versuchen.',409);}
 async function limit(id,max,windowMs){const k='rate/'+sha(id);for(let i=0;i<8;i++){const row=await store.getWithMetadata(k,{type:'json'});let d=row?.data;const now=Date.now();if(!d||now-d.start>windowMs)d={start:now,count:0};if(d.count>=max)fail('Zu viele Versuche. Bitte später erneut versuchen.',429);const r=await store.setJSON(k,{...d,count:d.count+1},row?{onlyIfMatch:row.etag}:{onlyIfNew:true});if(r.modified)return;}fail('Bitte erneut versuchen.',429);}
 async function session(k,u){const t=uid();await store.setJSON('s/'+sha(t),{key:k,epoch:u.epoch,expires:Date.now()+14*86400000});return json({user:safe(u)},200,{'Set-Cookie':cookie(t)});}
 return async (req,context={})=>{try{
 if(req.method!=='POST')return json({error:'Nur POST.'},405);
 const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin)fail('Unzulässige Herkunft.',403);
 if(Number(req.headers.get('content-length'))>100000)fail('Anfrage zu groß.',413);
 const raw=await req.text();if(raw.length>100000)fail('Anfrage zu groß.',413);let b;try{b=JSON.parse(raw)}catch{fail('Ungültige Anfrage.')}if(!b||typeof b!=='object')fail('Ungültige Anfrage.');
 const a=b.action;const ip=context.ip||'unknown';
 if(a==='register'||a==='login'){
 const cl=norm(b.cl),nick=norm(b.nick),role=b.role;if(!validClass(b.cl)||!validName(b.nick)||!passwordOK(b.password)||!['student','teacher'].includes(role))fail('Klasse und Nickname prüfen; Passwort mindestens 8 Zeichen.');
 const k=key(cl,role,nick);await limit('auth-ip:'+ip,100,600000);await limit('auth-user:'+k,12,600000);
 if(a==='register'){if(role==='teacher'){await limit('teacher:'+ip,12,600000);if(!env.TEACHER_CODE||!eq(b.code,env.TEACHER_CODE))fail('Lehrkraft-Code ungültig.',403);}const u={nick:b.nick.trim(),cl,role,pw:password(b.password),epoch:uid(),progress:empty(),revision:0,created:Date.now()};const r=await store.setJSON(k,u,{onlyIfNew:true});if(!r.modified)fail('Nickname in dieser Klasse und Rolle bereits vergeben.',409);return session(k,u);}
 const u=await read(k);if(!u||!verifies(b.password,u.pw))fail('Anmeldung fehlgeschlagen.',401);return session(k,u);
 }
 const t=token(req);if(a==='logout'){if(t)await store.delete('s/'+sha(t));return json({ok:true},200,{'Set-Cookie':cookie('')});}
 const sess=t?await read('s/'+sha(t)):null;const u=sess&&sess.expires>Date.now()?await read(sess.key):null;if(!u||u.epoch!==sess.epoch){if(a==='me')return json({user:null});fail('Bitte erneut anmelden.',401);}
 if(a==='me')return json({user:safe(u)});
 if(a==='changePassword'){if(!verifies(b.oldPassword,u.pw)||!passwordOK(b.password))fail('Passwort prüfen (mindestens 8 Zeichen).');const updated=await mutate(sess.key,x=>{if(x.epoch!==u.epoch)fail('Sitzung abgelaufen.',401);return {...x,pw:password(b.password),mustChange:false,epoch:uid()}});await store.delete('s/'+sha(t));return session(sess.key,updated);}
 if(u.mustChange)fail('Bitte zuerst das vorläufige Passwort ändern.',403);
 if(a==='progress'){if(u.role!=='student')fail('Nur Schülerkonten.',403);const updated=await mutate(sess.key,x=>{if(x.epoch!==u.epoch)fail('Sitzung abgelaufen.',401);if(x.resetMarker!==u.resetMarker||b.revision!==x.revision)fail('Fortschritt wurde auf einem anderen Gerät geändert. Bitte neu laden.',409);let progress;try{progress=apply(x.progress,b.op)}catch(e){fail(e.message,400)}return {...x,progress,revision:x.revision+1};});return json({user:safe(updated)});}
 if(u.role!=='teacher')fail('Nur für Lehrkräfte.',403);
 const prefix=`u/${encodeURIComponent(u.cl)}/student/`;
 async function students(){const list=await store.list({prefix});return (await Promise.all(list.blobs.map(x=>read(x.key)))).filter(Boolean);}
 if(a==='roster'){const rows=await students();return json({students:rows.map(x=>({nick:x.nick,completed:completed(x.progress),xp:earned(x.progress),progress:x.progress,revision:x.revision,mustChange:!!x.mustChange}))});}
 if(a==='resetAll'){if(b.confirm!==u.cl)fail('Klassenbestätigung fehlt.');const list=await store.list({prefix});for(const item of list.blobs)await mutate(item.key,x=>({...x,progress:empty(),revision:x.revision+1,resetMarker:uid()}));return json({ok:true,count:list.blobs.length});}
 if(!validName(b.nick))fail('Nickname fehlt.');const target=key(u.cl,'student',norm(b.nick));if(!await read(target))fail('Konto nicht gefunden.',404);
 if(a==='deleteStudent'){await store.delete(target);return json({ok:true});}
 if(a==='resetStudent'){await mutate(target,x=>({...x,progress:empty(),revision:x.revision+1,resetMarker:uid()}));return json({ok:true});}
 if(a==='resetPassword'){const temp=randomBytes(12).toString('base64url');await mutate(target,x=>({...x,pw:password(temp),epoch:uid(),mustChange:true}));return json({password:temp});}
 fail('Unbekannte Aktion.',404);
 }catch(e){if(!e.status)console.error('API error:',e.message);return json({error:e.status?e.message:'Anfrage konnte nicht verarbeitet werden. Bitte erneut versuchen.'},e.status||500);}};
}
