/* Portfolio app - ข้อมูลอยู่ที่ js/data.js | ปุ่มโหมดแก้ไขใช้ได้เฉพาะเวอร์ชันบน Claude */

(function(){
var $=function(s){return document.querySelector(s)};
var S=JSON.parse(JSON.stringify(window.PORTFOLIO)),edit=false,owner=false,page='home';
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
var PAGES=[['home','หน้าแรก'],['activities','กิจกรรม'],['certs','เกียรติบัตร'],['projects','โปรเจกต์'],['shop','ร้าน FiveM']];
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var ok=function(u){return /^https:\/\/[^\s]+$/i.test(u||'')};
var E=function(p,v,ph){return '<span class="ed" data-p="'+p+'" data-ph="'+esc(ph||'พิมพ์ที่นี่')+'">'+esc(v)+'</span>'};
var get=function(p){return p.split('.').reduce(function(o,k){return o==null?o:o[k]},S)};
var set=function(p,v){var a=p.split('.'),l=a.pop();a.reduce(function(o,k){return o[k]},S)[l]=v};
var X=function(act,txt,cls){return '<button class="xb '+(cls||'')+'" data-act="'+act+'">'+txt+'</button>'};
var uid=function(){return 'i'+Math.random().toString(36).slice(2,8)};
function toast(m){var t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.dataset.tmp=1;document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(t._h);t._h=setTimeout(function(){t.style.display='none'},3200)}


/* ---------- views ---------- */
function gallery(p,imgs){return '<div class="gal">'+imgs.map(function(s,i){return '<div class="th" data-lb="'+p+'.'+i+'"><img loading="lazy" alt="" src="'+esc(s)+'">'+X('delimg:'+p+':'+i,'ลบ')+'</div>'}).join('')+'</div>'+X('addimg:'+p,'+ เพิ่มรูป','ok')}
function pstr(p,v,ph){return '<i class="s">"</i>'+E(p,v,ph)+'<i class="s">"</i>'}
function prow(k,v){return '<span class="ky">'+k+'</span><span class="eq">=</span><span class="vl">'+v+'</span>'}
function rank(v){return v>=90?'EXPERT':v>=60?'ADVANCED':v>=30?'INTERMEDIATE':'BEGINNER'}
function skillsV(){return '<section><h2><small>01</small>ทักษะ</h2><div class="tg3">'+S.skills.map(function(k,i){var p='skills.'+i,v=Math.max(0,Math.min(100,parseInt(k.v)||0));
 return '<div class="card tile rv'+(v>=90?' top':'')+'"><div class="tl2"><div class="lgo">'+(k.img?'<img alt="" src="'+esc(k.img)+'">':'<b class="mono">'+esc((k.t||'?').charAt(0))+'</b>')+'</div><div class="tnm"><h3>'+E(p+'.t',k.t,'ชื่อภาษา/ทักษะ')+'</h3><span class="rank mono">'+rank(v)+'</span></div><div class="pc mono"><b>'+(edit?E(p+'.v',k.v,'0-100'):v)+'</b>%</div></div><div class="seg"><i style="--w:'+v+'%"></i></div>'+((k.works||edit)?'<p class="tm"><span class="mono">ทำงานแบบ</span> '+E(p+'.works',k.works,'รูปแบบงาน คั่นด้วย /')+'</p>':'')+((k.exp||edit)?'<p class="tm"><span class="mono">เคยผ่าน</span> '+E(p+'.exp',k.exp,'เคยทำอะไรมาบ้าง')+'</p>':'')+'<div class="sx">'+X('setimg:'+p+'.img',k.img?'เปลี่ยนรูป':'+ เพิ่มรูป','ok')+(k.img?X('clr:'+p+'.img','ลบรูป'):'')+X('del:skills:'+i,'ลบ')+'</div></div>'}).join('')+'</div>'+X('add:skills','+ เพิ่มภาษา / ทักษะ','ok')+'</section>'}
function eduV(){return '<section><h2><small>02</small>ประวัติการศึกษา</h2><div class="eds">'+S.edu.map(function(e,i){var p='edu.'+i;return '<div class="card edc rv"><div class="lg">'+(e.logo?'<img alt="โลโก้โรงเรียน" src="'+esc(e.logo)+'">':'<b class="mono">'+esc((e.school||'?').replace(/^โรงเรียน/,'').charAt(0))+'</b>')+'</div><div class="eb"><div class="meta">'+E(p+'.years',e.years,'ปีการศึกษา')+'</div><h3>'+E(p+'.school',e.school,'ชื่อสถานศึกษา')+'</h3><p>'+E(p+'.level',e.level,'ระดับชั้น')+'</p>'+X('setimg:'+p+'.logo',e.logo?'เปลี่ยนโลโก้':'+ เพิ่มโลโก้','ok')+(e.logo?X('clr:'+p+'.logo','ลบโลโก้'):'')+X('del:edu:'+i,'ลบ')+'</div></div>'}).join('')+'</div>'+X('add:edu','+ เพิ่มสถานศึกษา','ok')+'</section>'}
function aboutCode(P){
 var s=function(t){return '<i class="s">"'+t+'"</i>'},pc=function(t){return '<i class="p">'+t+'</i>'};
 var str=function(k,v,ph){return '<i class="s">"</i>'+E('profile.'+k,v,ph)+'<i class="s">"</i>'};
 var lst=function(k,v){return edit?pc('[')+E('profile.'+k,v,'คั่นด้วย /')+pc(']'):pc('[')+String(v).split('/').map(function(t){return s(esc(t.trim()))}).join(pc(', '))+pc(']')};
 var row=function(k,v){return '<span class="ky">'+k+'</span><span class="eq">=</span><span class="vl">'+v+'</span>'};
 var L=['<i class="c"># profile.py</i>','<i class="k">class</i> <i class="f">Student</i>'+pc(':'),
  row('name',str('name',P.name)),row('nickname',str('nick',P.nick)),row('age','<i class="n">'+E('profile.age',P.age)+'</i>'),
  row('school',str('school',P.school,'โรงเรียน')),row('track',str('plan',P.plan)),row('hobbies',lst('hobbies',P.hobbies)),
  row('interests',lst('interests',P.interests)),row('goal',str('goal',P.goal,'คณะที่อยากเข้า')),
  '<i class="p">&gt;&gt;&gt;</i> <i class="f">Student</i>'+pc('.')+'goal<span class="cur"></span>'];
 return '<div class="code card rv"><div class="cbar"><span class="dots"><u></u><u></u><u></u></span><span class="tab mono">profile.py</span></div><div class="cbody">'+L.map(function(t,i){return '<div class="cl'+(i>1&&i<10?' in2':'')+'" style="--i:'+i+'"><b class="no">'+(i+1)+'</b><div class="ln">'+t+'</div></div>'}).join('')+'</div><div class="cst mono"><span>Python 3</span><span>UTF-8</span><span>Ln '+L.length+'</span></div></div>'}
function homeV(){
 var P=S.profile,aw=S.certs.filter(function(c){return c.award&&!/เข้าร่วม/.test(c.award)}).length;
 var st=[[S.acts.length,'กิจกรรม'],[aw,'รางวัล'],[S.certs.length,'เกียรติบัตร'],[S.projects.length,'โปรเจกต์']];
 var h='<div class="hero"><div class="tag">&gt; whoami</div><h1><span class="gl">'+E('profile.name',P.name)+'</span></h1><div class="role"><span id="role"></span><span class="cur"></span></div><p class="intro">'+E('profile.intro',P.intro,'คำแนะนำตัว')+'</p></div>';
 h+='<section><h2><small>00</small>เกี่ยวกับฉัน</h2><div class="about"><div><div class="ph rv"><img alt="รูปโปรไฟล์" src="'+esc(P.photo)+'"></div>'+X('setimg:profile.photo','เปลี่ยนรูปโปรไฟล์','ok')+'</div>'+aboutCode(P)+'</div></section>';
 h+=skillsV()+eduV();
 var g=function(k,t,ph){return (S[k]||edit)?'<div class="card hid rv"><h3>'+t+'</h3><div class="note">ส่วนนี้ซ่อนจากคนทั่วไปจนกว่าจะมีข้อความ</div><p style="color:var(--tx)">'+E(k,S[k],ph)+'</p></div>':''};
 var gg=g('why','เหตุผลที่อยากเข้าคณะวิศวกรรมศาสตร์','เขียนเหตุผลที่อยากเข้า')+g('goals','เป้าหมายในอนาคต','เขียนเป้าหมายในอนาคต');
 if(gg)h+='<section><h2><small>03</small>เป้าหมาย</h2><div class="grid g2">'+gg+'</div></section>';
 var C=S.contact;
 h+='<section><h2><small>04</small>ช่องทางติดต่อ</h2><div class="grid g3 ct"><div class="card rv"><span class="meta">PHONE</span><br>'+(edit?E('contact.phone',C.phone):'<a href="tel:'+esc(C.phone)+'">'+esc(C.phone)+'</a>')+'</div><div class="card rv"><span class="meta">EMAIL</span><br>'+(edit?E('contact.email',C.email):'<a href="mailto:'+esc(C.email)+'">'+esc(C.email)+'</a>')+'</div><div class="card rv"><span class="meta">FACEBOOK</span><br>'+E('contact.fb',C.fb)+'</div></div></section>';
 return h}
function actsV(){
 return '<section><h2><small>/activities</small>กิจกรรมที่เข้าร่วม</h2><div class="tl">'+S.acts.map(function(a,i){var p='acts.'+i;
  return '<div class="tli rv"><div class="card"><h3>'+E(p+'.title',a.title)+'</h3><div class="meta">'+E(p+'.date',a.date,'วันที่')+'<span>@</span>'+E(p+'.place',a.place,'สถานที่')+'</div>'+((a.result||edit)?'<div class="badge">'+E(p+'.result',a.result,'ผลรางวัล')+'</div>':'')+'<p style="color:var(--tx)">'+E(p+'.desc',a.desc,'คำอธิบาย')+'</p>'+gallery(p+'.imgs',a.imgs)+'<br>'+X('del:acts:'+i,'ลบกิจกรรมนี้')+'</div></div>'}).join('')+'</div>'+X('add:acts','+ เพิ่มกิจกรรม','ok')+'</section>'}
function certsV(){
 var ys=[];S.certs.forEach(function(c){if(c.year&&ys.indexOf(c.year)<0)ys.push(c.year)});ys.sort().reverse();
 var f=window._cf||'all';
 var list=S.certs.map(function(c,i){return[c,i]});
 return '<section><h2><small>/certificates</small>เกียรติบัตร</h2><div class="cg">'+list.map(function(x){var c=x[0],p='certs.'+x[1];
  return '<div class="card cc rv"><div class="th" data-lb="'+p+'.img"><img loading="lazy" alt="" src="'+esc(c.img)+'"></div><h3 style="font-size:15px">'+E(p+'.title',c.title)+'</h3><div class="badge">'+E(p+'.award',c.award,'รางวัล')+'</div>'+X('setimg:'+p+'.img','เปลี่ยนรูป','ok')+X('del:certs:'+x[1],'ลบ')+'</div>'}).join('')+'</div>'+X('add:certs','+ เพิ่มเกียรติบัตร','ok')+'</section>'}
function projV(){
 return '<section><h2><small>/projects</small>โปรเจกต์</h2>'+(S.projects.length?'<div class="grid g2">'+S.projects.map(function(j,i){var p='projects.'+i;
  return '<div class="card rv"><h3>'+E(p+'.name',j.name,'ชื่อโปรเจกต์')+'</h3><div class="badge">'+E(p+'.status',j.status,'สถานะ')+'</div><p style="color:var(--tx)">'+E(p+'.desc',j.desc,'รายละเอียด')+'</p><div class="tags">'+(edit?E(p+'.tech',j.tech,'เทคโนโลยี คั่นด้วย ,'):String(j.tech||'').split(',').filter(function(t){return t.trim()}).map(function(t){return'<span>'+esc(t.trim())+'</span>'}).join(''))+'</div>'+gallery(p+'.imgs',j.imgs)+'<div style="margin-top:10px">'+(edit?'ลิงก์ (https://): '+E(p+'.link',j.link,'https://'):(ok(j.link)?'<a class="btn alt" target="_blank" rel="noopener noreferrer" href="'+esc(j.link)+'">เปิดลิงก์</a>':''))+'</div>'+X('del:projects:'+i,'ลบโปรเจกต์')+'</div>'}).join('')+'</div>':'<div class="empty mono">// กำลังเตรียมผลงานโปรเจกต์ เร็วๆ นี้</div>')+X('add:projects','+ เพิ่มโปรเจกต์','ok')+'</section>'}
function shopV(){
 var H=S.shop;
 return '<section><h2><small>/fivem</small>ร้าน FiveM</h2><div class="card rv"><h3>ร้านขายโปรแกรม CMD สำหรับเกม FiveM</h3><p style="color:var(--tx)">'+E('shop.desc',H.desc,'คำอธิบายร้าน')+'</p><div style="margin-top:12px">'+(edit?'ลิงก์ Discord (https://): '+E('shop.discord',H.discord,'https://discord.gg/...'):(ok(H.discord)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(H.discord)+'">เข้าร่วม Discord</a>':''))+'</div></div><h2 style="margin-top:36px"><small>items</small>รายการสินค้า</h2>'+(H.items.length?'<div class="grid g3">'+H.items.map(function(m,i){var p='shop.items.'+i;return '<div class="card rv"><h3>'+E(p+'.name',m.name,'ชื่อสินค้า')+'</h3><p>'+E(p+'.desc',m.desc,'รายละเอียด')+'</p><div class="price">'+E(p+'.price',m.price,'ราคา')+'</div>'+X('del:shop.items:'+i,'ลบ')+'</div>'}).join('')+'</div>':'<div class="empty mono">// ยังไม่มีรายการสินค้า</div>')+X('add:shop.items','+ เพิ่มสินค้า','ok')+'<h2 style="margin-top:36px"><small>gallery</small>แกลเลอรีจากร้าน</h2>'+(H.imgs.length||edit?gallery('shop.imgs',H.imgs):'<div class="empty mono">// ยังไม่มีรูป</div>')+'</section>'}

function render(){
 var nav=$('#nav');nav.innerHTML=PAGES.map(function(p){return '<a href="#'+p[0]+'" class="'+(p[0]===page?'on':'')+'">'+p[1]+'</a>'}).join('');
 $('#app').innerHTML={home:homeV,activities:actsV,certs:certsV,projects:projV,shop:shopV}[page]();
 document.body.classList.toggle('edit',edit);
 if(edit)document.querySelectorAll('.ed').forEach(function(e){e.contentEditable='plaintext-only';if(e.contentEditable!=='plaintext-only')e.contentEditable='true'});
 admin();fx()}
function admin(){var a=$('#adm');if(!owner){if(a)a.remove();return}
 if(!a){a=document.createElement('div');a.id='adm';a.dataset.tmp=1;document.body.appendChild(a)}
 a.innerHTML=edit?'<button class="btn" data-act="save">บันทึกและเผยแพร่</button><button class="btn alt" style="background:var(--card)" data-act="exit">ออกจากโหมดแก้ไข</button>':'<button class="btn" data-act="edit">เปิดโหมดแก้ไข</button>'}


/* ---------- effects ---------- */
var roles=['Computer &amp; Innovation Student','Robotics Enthusiast','AI &amp; Programming Learner','Future Engineer'],rt;
function fx(){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);setTimeout(function(){e.target.classList.add('done');e.target.style.transitionDelay='0ms'},1100)}})},{threshold:.08});
 document.querySelectorAll('.rv').forEach(function(e,i){e.style.transitionDelay=Math.min(i%8,7)*70+'ms';io.observe(e)});document.querySelectorAll('section').forEach(function(s){io.observe(s)});
 var r=$('#role');clearTimeout(rt);
 if(r){if(RM){r.innerHTML='<b>'+roles[0]+'</b>'}else{var i=0,j=0,d=1;(function t(){var w=roles[i].replace('&amp;','&');j+=d;r.innerHTML='<b>'+esc(w.slice(0,j))+'</b>';if(d>0&&j>=w.length){d=-1;rt=setTimeout(t,1600);return}if(d<0&&j<=0){d=1;i=(i+1)%roles.length}rt=setTimeout(t,d>0?70:35)})()}}
 if(!RM)document.querySelectorAll('[data-n]').forEach(function(b){var n=+b.dataset.n,s=performance.now();(function t(now){var k=Math.min(1,(now-s)/900);b.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(t)})(s)});
 if(!RM)document.querySelectorAll('.card').forEach(function(c){c.onpointermove=function(e){if(e.pointerType!=='mouse')return;var b=c.getBoundingClientRect();c.style.setProperty('--ry',((e.clientX-b.left)/b.width-.5)*5+'deg');c.style.setProperty('--rx',(.5-(e.clientY-b.top)/b.height)*5+'deg')};c.onpointerleave=function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}})}
function bg(){var c=document.createElement('canvas');c.id='bg';c.dataset.tmp=1;document.body.prepend(c);var x=c.getContext('2d'),W,H,N=[];
 function size(){W=c.width=innerWidth;H=c.height=innerHeight;N=[];for(var i=0;i<Math.min(70,W*H/16000|0);i++)N.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35})}
 function col(){return getComputedStyle(document.documentElement).getPropertyValue('--ac').trim()}
 function draw(){x.clearRect(0,0,W,H);var k=col();x.fillStyle=k;x.strokeStyle=k;N.forEach(function(a,i){if(!RM){a.x=(a.x+a.vx+W)%W;a.y=(a.y+a.vy+H)%H}x.globalAlpha=.7;x.fillRect(a.x,a.y,2,2);for(var j=i+1;j<N.length;j++){var b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<130){x.globalAlpha=(1-d/130)*.35;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}});if(!RM)requestAnimationFrame(draw)}
 size();draw();addEventListener('resize',function(){size();if(RM)draw()});window._bgRedraw=function(){if(RM)draw()}}


/* ---------- images ---------- */
function shrink(file,max){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.78))};im.onerror=rej;im.src=r.result};r.onerror=rej;r.readAsDataURL(file)})}
function pick(multi,cb){var f=document.createElement('input');f.type='file';f.accept='image/*';f.multiple=!!multi;f.onchange=function(){Promise.all([].slice.call(f.files).map(function(x){return shrink(x,1100)})).then(cb).catch(function(){toast('อ่านรูปไม่สำเร็จ')})};f.click()}


/* ---------- events ---------- */
var T={skills:{t:'ภาษา/ทักษะใหม่',v:50,works:'',exp:'',img:''},edu:{school:'ชื่อสถานศึกษา',level:'ระดับชั้น',years:'ปีการศึกษา',logo:''},acts:{id:'',title:'ชื่อกิจกรรม',date:'',place:'',result:'',desc:'',imgs:[]},certs:{title:'ชื่อการแข่งขัน/กิจกรรม',award:'',year:'',img:''},projects:{name:'ชื่อโปรเจกต์',status:'กำลังพัฒนา',desc:'',tech:'',link:'',imgs:[]},'shop.items':{name:'ชื่อสินค้า',desc:'',price:''}};
document.addEventListener('input',function(e){var el=e.target.closest&&e.target.closest('.ed');if(el&&edit)set(el.dataset.p,el.innerText.replace(/\n+$/,''))});
document.addEventListener('focusout',function(e){var el=e.target.closest&&e.target.closest('.ed');if(!el||!edit)return;var p=el.dataset.p;if(/(\.link|discord)$/.test(p)&&el.innerText.trim()&&!ok(el.innerText.trim())){set(p,'');el.textContent='';toast('ลิงก์ต้องขึ้นต้นด้วย https:// เท่านั้น')}else if(/(\.link|discord)$/.test(p))set(p,el.innerText.trim())});
document.addEventListener('click',function(e){
 var ch=e.target.closest('.chip');if(ch){window._cf=ch.dataset.f;render();return}
 var lb=e.target.closest('[data-lb]');if(lb&&!e.target.closest('.xb')){var s=get(lb.dataset.lb);if(s){$('#lbi').src=s;$('#lb').classList.add('on')}return}
 var b=e.target.closest('[data-act]');if(!b)return;var a=b.dataset.act.split(':'),k=a[0];
 if(k==='edit'){edit=true;render()}
 else if(k==='exit'){edit=false;render()}
 else if(k==='add'){var l=get(a[1]);l.push(JSON.parse(JSON.stringify(T[a[1]])));render()}
 else if(k==='del'){if(confirm('ลบรายการนี้?')){get(a[1]).splice(+a[2],1);render()}}
 else if(k==='delimg'){if(confirm('ลบรูปนี้?')){get(a[1]).splice(+a[2],1);render()}}
 else if(k==='addimg'){pick(true,function(r){var l=get(a[1]);r.forEach(function(x){l.push(x)});render()})}
 else if(k==='setimg'){pick(false,function(r){set(a[1],r[0]);render()})}
 else if(k==='clr'){set(a[1],'');render()}
 else if(k==='save')save()});
async function save(){
 try{var art=await claude.use('artifact');if(!art){toast('บันทึกไม่ได้ในมุมมองนี้ เปิดจากลิงก์เจ้าของแล้วลองใหม่');return}
  toast('กำลังบันทึกและเผยแพร่...');
  var c=document.documentElement.cloneNode(true);
  c.querySelector('#app').innerHTML='';c.querySelector('#data').textContent=JSON.stringify(S).replace(/</g,'\\u003c');
  c.querySelectorAll('[data-tmp]').forEach(function(n){n.remove()});c.removeAttribute('style');c.setAttribute('data-theme','dark');c.querySelector('body').removeAttribute('class');c.querySelector('body').removeAttribute('style');
  await art.publish('<!DOCTYPE html>'+c.outerHTML);
 }catch(err){toast('บันทึกไม่สำเร็จ: '+(err&&err.code||'ลองใหม่อีกครั้ง'))}}
var busy=false,want=null;
var MODE={home:['shutter',8,'> cd ~/home'],activities:['film',6,'> ls ./activities'],certs:['iris',1,'VERIFIED'],projects:['pixel',60,'> make projects'],shop:['slash',2,'> ./fivem --start']};
function dl(m,out){[].forEach.call($('#pt').querySelectorAll('i'),function(e,i){e.style.transitionDelay=(m==='shutter'?i*40:m==='film'?i*60:m==='pixel'?Math.random()*320:0)+'ms'})}
function go(np){busy=true;var pt=$('#pt'),M=MODE[np],c='m-'+M[0];
 pt.className=c;pt.innerHTML=new Array(M[1]+1).join('<i></i>')+'<span>'+M[2]+'</span>';dl(M[0]);void pt.offsetWidth;pt.className=c+' in';
 setTimeout(function(){page=np;render();scrollTo(0,0);dl(M[0]);pt.className=c+' out';setTimeout(function(){pt.className='';busy=false;if(want&&want!==page){var w=want;want=null;go(w)}},800)},800)}
function route(first){var h=location.hash.slice(1),np=PAGES.some(function(p){return p[0]===h})?h:'home';
 if(first===true||RM){page=np;render();scrollTo(0,0);return}
 if(busy){want=np;return}if(np!==page)go(np)}
addEventListener('hashchange',function(){route()});
/* theme */
function theme(t){document.documentElement.dataset.theme=t;$('#tg').textContent=t==='dark'?'DARK':'LIGHT';try{localStorage.setItem('pk-theme',t)}catch(e){}if(window._bgRedraw)window._bgRedraw()}
$('#tg').onclick=function(){theme(document.documentElement.dataset.theme==='dark'?'light':'dark')};
var th='dark';try{th=localStorage.getItem('pk-theme')||'dark'}catch(e){}
/* init */
var l=document.createElement('div');l.id='lb';l.dataset.tmp=1;l.innerHTML='<button>ปิด</button><img id="lbi" alt="">';l.onclick=function(e){if(e.target.id!=='lbi')l.classList.remove('on')};document.body.appendChild(l);
addEventListener('keydown',function(e){if(e.key==='Escape')l.classList.remove('on')});
var g=document.createElement('div');g.id='glow';g.dataset.tmp=1;document.body.appendChild(g);
if(!RM&&matchMedia('(pointer:fine)').matches)addEventListener('pointermove',function(e){g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
var pt=document.createElement('div');pt.id='pt';pt.dataset.tmp=1;document.body.appendChild(pt);
var au=document.createElement('div');au.id='au';au.dataset.tmp=1;au.innerHTML='<i></i><i></i><i></i>';document.body.prepend(au);
theme(th);bg();route(true);
(async function(){try{var u=await claude.use('user');if(u&&await u.isOwner()){owner=true;admin()}}catch(e){}})();
})();
