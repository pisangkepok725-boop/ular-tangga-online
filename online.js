(function(){
const $=id=>document.getElementById(id),sl=ms=>new Promise(r=>setTimeout(r,ms));
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let db,uid,code,ref,lastN=0,started=false,q=[],pumping=false,rolling=false,lastChat=0,cm=0;
const ok=()=>window.FB&&FB.apiKey&&!FB.apiKey.startsWith('ISI');
const err=m=>$('oerr').textContent=m||'';
window.onlOpen=()=>{show('onl');err(ok()?'':'Isi firebase-config.js dulu (lihat README).')};
async function init(){if(uid)return;if(!firebase.apps.length)firebase.initializeApp(FB);db=firebase.database();await firebase.auth().signInAnonymously();uid=firebase.auth().currentUser.uid;window.myUid=uid}
const rc=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>a[x%31]).join('')};
window.onlCreate=async()=>{if(!ok())return onlOpen();try{err();await init();code=rc();
 await db.ref('rooms/'+code).set({host:uid,status:'lobby',max:+$('omax').value,turn:uid,ev:{n:0,uid:uid,d:0},players:{[uid]:{name:P.n,av:AV[P.a],t:Date.now()}}});listen()}catch(e){err('Gagal: '+e.message)}};
window.onlJoin=async()=>{if(!ok())return onlOpen();try{err();await init();code=$('ocode').value.trim().toUpperCase();const r=db.ref('rooms/'+code),s=await r.get();
 if(!s.exists())return err('Kode room salah.');const v=s.val();if(v.status!='lobby')return err('Permainan sudah berjalan.');
 if(!v.players[uid]&&Object.keys(v.players).length>=v.max)return err('Room penuh.');
 await r.child('players/'+uid).set({name:P.n,av:AV[P.a],t:Date.now()});listen()}catch(e){err('Gagal: '+e.message)}};
function listen(){ref=db.ref('rooms/'+code);$('olob').style.display='';$('omenu').style.display='none';
 ref.on('value',s=>{const v=s.val();if(!v)return err('Room ditutup.');const host=v.host==uid;
  const ps=Object.entries(v.players||{}).sort((a,b)=>a[1].t-b[1].t);$('ocd').textContent=code;
  $('opl').innerHTML=ps.map(([k,p])=>`<div>${esc(p.av)} ${esc(p.name)}${k==v.host?' 👑':''}${k==uid?' (kamu)':''}</div>`).join('')+`<small>${ps.length}/${v.max}</small>`;
  $('ost').style.display=host&&v.status=='lobby'?'':'none';
  if(v.status=='play'&&!started){started=true;begin(v)}
  if(started&&v.ev&&v.ev.n>lastN){lastN=v.ev.n;q.push(v.ev.d);pump()}
  if(v.chat&&v.chat.t!=cm){cm=v.chat.t;$('cmsg').textContent=v.chat.n+': '+v.chat.m}})}
window.onlStart=async()=>{const v=(await ref.get()).val(),ps=Object.entries(v.players).sort((a,b)=>a[1].t-b[1].t).map(x=>x[0]);
 if(ps.length<2)return err('Minimal 2 pemain.');
 try{await ref.update({order:ps,rules:{ex:$('oex').checked?1:0,six:$('osix').checked?1:0},turn:ps[0],status:'play'})}catch(e){err(e.message)}};
function begin(v){mode='online';np=v.order.length;window.OPL=v.order.map(u=>({uid:u,name:v.players[u].name,av:v.players[u].av}));
 $('exact').checked=!!v.rules.ex;$('six').checked=!!v.rules.six;$('chat').style.display='';start()}
async function pump(){if(pumping)return;pumping=true;while(q.length){while(!S||S.busy)await sl(100);const d=q.shift();rolling=false;await doRoll(d)}pumping=false}
window.onlRoll=()=>{if(rolling||S.pl[S.t].uid!==uid)return;rolling=true;$('rb').disabled=true;
 const d=crypto.getRandomValues(new Uint8Array(1))[0]%6+1;ref.child('ev').set({n:lastN+1,uid,d}).catch(e=>{rolling=false;turnUI()})};
window.onTurnDone=me=>{if(mode=='online'&&S.pl[me].uid==uid&&!S.over)ref.child('turn').set(S.pl[S.t].uid)};
window.onlChat=m=>{if(!ref||Date.now()-lastChat<1500)return;lastChat=Date.now();ref.child('chat').set({uid,n:P.n,m,t:Date.now()})};
})();
