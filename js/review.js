import { FIREBASE_CONFIG } from '../firebase-config.js';

const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeHex=(c,fb='#4facfe')=>typeof c==='string'&&/^#[0-9a-fA-F]{6}$/.test(c.trim())?c.trim():fb;
const safeUrl=u=>{try{const x=new URL(String(u||'').trim());return x.protocol==='https:'?x.toString():''}catch{return ''}};
const fmtInr=v=>{if(v==null||v==='')return 'Price not listed';const n=Number(v);return Number.isFinite(n)&&n>0?'₹'+n.toLocaleString('en-IN'):'Price not listed'};

let db=null,FS=null,auth=null,A=null,user=null;

if(FIREBASE_CONFIG){
 const B='https://www.gstatic.com/firebasejs/10.12.2/';
 const {initializeApp,getApps,getApp}=await import(B+'firebase-app.js');
 FS=await import(B+'firebase-firestore.js');
 A=await import(B+'firebase-auth.js');
 const app=getApps().length?getApp():initializeApp(FIREBASE_CONFIG);
 db=FS.getFirestore(app);
 auth=A.getAuth(app);
 A.onAuthStateChanged(auth,u=>{
  user=u;
  $('authBtn').textContent=u?`Sign out (${u.displayName||u.email})`:'Sign in';
  loadPending();
 });
 $('authBtn').onclick=async()=>{
  if(user)await A.signOut(auth);
  else await A.signInWithPopup(auth,new A.GoogleAuthProvider());
 };
}else{
 $('authBtn').hidden=true;
}

async function loadPending(){
 let items=[];
 let source='pending.json';
 if(db&&user){
  try{
   const snap=await FS.getDocs(FS.collection(db,'pending'));
   items=snap.docs.map(d=>({id:d.id,...d.data()}));
   source='Firestore pending/';
  }catch(e){
   console.warn('Firestore pending read failed, trying pending.json',e);
  }
 }
 if(!items.length){
  try{
   const res=await fetch('./pending.json',{cache:'no-store'});
   if(res.ok)items=await res.json();
  }catch{}
 }
 $('status').textContent=items.length
  ?`${items.length} pending device(s) loaded from ${source}. Copy an ID to approve one, or run Approve Pending Devices with "all".`
  :`No pending devices in ${source}${db&&!user?' (sign in to inspect Firestore pending/)':''}.`;

 $('list').innerHTML=items.map(d=>{
  const c1=safeHex(d.visuals?.screenWallpaperGradient?.[0],'#4facfe');
  const c2=safeHex(d.visuals?.screenWallpaperGradient?.[1],'#00f2fe');
  const dm=d.dimensions||{};
  const sp=d.specs||{};
  const src=safeUrl(d.sourceUrl);
  return `<article class="item">
   <div class="item-hd">
    <div><span class="sw" style="background:linear-gradient(135deg,${c1},${c2})"></span><b>${esc(d.brand)} ${esc(d.name)}</b> <span class="meta">(${esc(d.category)} · ${esc(d.releaseYear||'')})</span></div>
    <b>${esc(fmtInr(d.priceInr))}</b>
   </div>
   <div class="meta">ID: <code>${esc(d.id)}</code> · Size: ${esc(dm.heightMm??'—')}×${esc(dm.widthMm??'—')}×${esc(dm.thicknessMm??'—')} mm · ${esc(dm.weightGrams??'—')} g</div>
   <div class="meta">${esc(sp.display?.sizeInches??'—')}" ${esc(sp.display?.type||'')} (${esc(sp.display?.refreshHz??'—')}Hz) · ${esc(sp.performance?.chipset||'—')} · ${esc(sp.battery?.capacity||'—')}</div>
   <div class="meta">Source: ${src?`<a href="${esc(src)}" target="_blank" rel="noopener noreferrer" style="color:var(--cy)">${esc(src)}</a>`:'—'}</div>
  </article>`;
 }).join('');
}

$('reloadBtn').onclick=loadPending;
loadPending();
