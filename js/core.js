const L=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const seedEdu=[
{t:'Tanda bahaya kehamilan: segera ke fasilitas kesehatan',b:'Segera periksa jika mengalami perdarahan dari jalan lahir, sakit kepala hebat disertai pandangan kabur, bengkak di wajah/tangan, demam tinggi, air ketuban pecah sebelum waktunya, nyeri perut hebat, atau gerakan janin berkurang drastis. (Sumber: Buku KIA Kemenkes)',img:''},
{t:'Tablet tambah darah',b:'Ibu hamil dianjurkan minum minimal 90 tablet tambah darah selama kehamilan untuk mencegah anemia. Minum bersama air jeruk/sumber vitamin C, hindari bersama teh atau kopi. (Sumber: Kemenkes RI)',img:''}];
let db=L('hk')||{users:{},ses:null,edu:seedEdu};
const save=()=>{try{localStorage.setItem('hk',JSON.stringify(db))}catch(e){}};
db.act=db.act||[];db.sess=db.sess||[];if(!db.users['admin@hamilku.id'])db.users['admin@hamilku.id']={name:'Admin',pass:'admin123',role:'admin',ibu:null,anak:[],bp:[],riw:{l:[],n:''},done:{},consent:1};
const $=i=>document.getElementById(i),v=i=>$(i).value;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const U=()=>db.users[db.ses],DAY=864e5;
const fmt=d=>new Date(d).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const wk=h=>Math.floor((new Date(new Date().toDateString())-pdt(h))/(7*DAY));
const mo=t=>{const a=/^\d{4}-\d\d-\d\d$/.test(t)?pdt(t):new Date(t),n=new Date();return (n.getFullYear()-a.getFullYear())*12+n.getMonth()-a.getMonth()-(n.getDate()<a.getDate()?1:0)};
const toast=m=>{const t=$('toast');t.textContent=m;t.style.display='block';setTimeout(()=>t.style.display='none',2600)};
let page=(location.hash||'#home').slice(1),tab='in',photo={ibu:'',anak:''};