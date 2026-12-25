['Skill 1','Skill 2','Ulti'].forEach((nm,i)=>{const r=document.createElement('div');r.append(nm+' ');const s=document.createElement('select');s.id='t'+i;for(const t in TIPE)s.add(new Option(t));r.append(s);for(const[id,lab,v]of[['p','kekuatan',[100,80,250][i]],['cd','jeda',[5,7,18][i]]]){const l=document.createElement('label'),n=document.createElement('input');n.type='number';n.id=id+i;n.value=v;l.append(lab+' ',n);r.append(l)}$('#sks').append(r)});
const batas=(id,a,b)=>Math.max(a,Math.min(b,+$(id).value||a));
const baca=()=>({n:$('#n').value.trim()||'Hero baru',hp:batas('#hp',300,1200),atk:batas('#atk',20,90),rg:batas('#rg',50,240),s:[0,1,2].map(i=>[$('#t'+i).value,batas('#p'+i,20,400),batas('#cd'+i,i==2?12:3,60)]),img:foto});
const kuat=h=>Math.round(h.hp/10+h.atk*1.5+h.rg/5+h.s.reduce((a,[t,p,cd])=>a+TIPE[t]*p/cd,0));
const cek=()=>{const k=kuat(baca());$('#skor').textContent='Skor kekuatan '+k+(k>260?': terlalu OP, kurangi kekuatan atau perpanjang jeda.':k<190?': masih lemah.':': seimbang.')};
$('#form').oninput=cek;
$('#img').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{const i=new Image;i.onload=()=>{const k=document.createElement('canvas'),s=Math.min(1,160/i.height);k.width=i.width*s;k.height=i.height*s;k.getContext('2d').drawImage(i,0,0,k.width,k.height);foto=k.toDataURL()};i.src=r.result};r.readAsDataURL(f)};
$('#baru').onclick=()=>{$('#form').style.display='block';cek()};$('#batal').onclick=()=>$('#form').style.display='none';
$('#simpan').onclick=()=>{milikku.push(baca());pilih=semua().length-1;try{localStorage.setItem('hero',JSON.stringify(milikku.map(({el,...h})=>h)))}catch(e){}daftar();$('#form').style.display='none'};
$('#tamu').onclick=()=>$('#awal').style.display='none';
document.querySelectorAll('.atur').forEach(b=>b.onclick=()=>$('#set').style.display='');$('#tutup').onclick=()=>$('#set').style.display='none';
$('#suara').onclick=e=>{bisu=!bisu;e.target.textContent='Suara: '+(bisu?'mati':'nyala')};
$('#go').onclick=start;daftar();
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(on)update(dt);draw();if(me){B.slice(0,3).forEach((b,i)=>{b.textContent=me.sc[i]>0?Math.ceil(me.sc[i]):me.h.s[i][0]+' ('+'JKL'[i]+')';b.style.opacity=me.sc[i]>0?.5:1});$('#pulang').textContent=me.rc>0?Math.ceil(me.rc):'Pulang (B)'}requestAnimationFrame(loop)}
requestAnimationFrame(loop);

$('#pembuat').textContent=KONFIG.pembuat;
document.querySelectorAll('[data-buka]').forEach(b=>b.onclick=()=>$(b.dataset.buka).style.display='');
document.querySelectorAll('.tutup').forEach(b=>b.onclick=()=>b.closest('.layar').style.display='none');
for(const k of['saweria','trakteer']){const a=$('#'+k);if(KONFIG[k])a.href=KONFIG[k];else a.style.display='none'}
if(!KONFIG.saweria&&!KONFIG.trakteer)$('#info-dukung').textContent='Tautan dukungan belum diisi.';
$('#kirim').onclick=()=>{if(!KONFIG.email){$('#info-saran').textContent='Email pembuat belum diisi.';return}location.href='mailto:'+KONFIG.email+'?subject=Saran%20Rimba%20Arena&body='+encodeURIComponent($('#teks').value)};
