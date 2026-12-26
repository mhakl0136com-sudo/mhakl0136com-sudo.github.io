(function(){
function cur(){try{var c=SAVE.career;if(!c)return 0;return Math.round((c.day||1)*100+(c.rating||0)*100+Math.max(0,c.money||0))}catch(e){return 0}}
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function rpc(f,b){return fetch(SB_URL+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:SB_KEY,'Content-Type':'application/json'},body:JSON.stringify(b||{})}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){return t?JSON.parse(t):null})}
function el(t,txt,css,p){var e=document.createElement(t);if(txt)e.textContent=txt;if(css)e.style.cssText=css;if(p)p.appendChild(e);return e}
if(!window.SB_URL||!window.SB_KEY||!/^https?:/.test(location.protocol))return;
var btn=el('button','🏆 المتصدرين','position:fixed;left:50%;transform:translateX(-50%);bottom:8px;z-index:99999;background:#2a1b2d;color:#ffd27a;border:0;border-radius:99px;padding:8px 14px;font:bold 14px Cairo,sans-serif',document.body);
function open_(){
var w=el('div','','position:fixed;inset:0;z-index:100000;background:#2a1b2d;color:#fff;overflow:auto;padding:16px;text-align:center;font:15px Cairo,sans-serif',document.body);w.dir='rtl';
['keydown','keyup','pointerdown','pointerup','touchstart','touchend','click'].forEach(function(n){w.addEventListener(n,function(e){e.stopPropagation()})});
el('button','✕ إغلاق','padding:6px 14px',w).onclick=function(){w.remove()};
el('h2','🏆 أول 10','',w);var list=el('div','جاري التحميل...','',w);
function load(){rpc('top10').then(function(r){list.textContent=r.length?'':'لسه مفيش لاعبين';r.forEach(function(p,i){el('div',(i+1)+'. '+p.name+' — '+p.score,'padding:4px;border-bottom:1px solid #4a2a4f',list)})}).catch(function(){list.textContent='تعذر تحميل القائمة'})}
load();
el('h3','سجل سكورك: '+cur(),'',w);
var s='display:block;margin:6px auto;padding:8px;width:240px;max-width:90%';
var n=el('input','',s,w);n.placeholder='اسمك (بيظهر للكل)';n.maxLength=20;n.value=get('wa-name')||'';
var t=el('input','',s,w);t.placeholder='موبايلك (للأدمن بس)';t.inputMode='tel';t.value=get('wa-phone')||'';
el('div','رقمك بنستخدمه للتواصل لو كسبت. لو أقل من 18 استأذن ولي أمرك.','font-size:12px',w);
var go=el('button','سجّل','padding:8px 24px;margin:8px',w),msg=el('div','','',w);
go.onclick=function(){var name=n.value.trim(),ph=t.value.trim();
if(!cur()){msg.textContent='ابدأ اللعب الأول';return}
if(name.length<2||!/^01[0125][0-9]{8}$/.test(ph)){msg.textContent='اكتب اسمك ورقم موبايل مصري صحيح';return}
var id=get('wa-id')||crypto.randomUUID();set('wa-id',id);set('wa-name',name);set('wa-phone',ph);
rpc('submit_score',{p_id:id,p_name:name,p_phone:ph,p_score:cur()}).then(function(){msg.textContent='اتسجل ✅';load()}).catch(function(){msg.textContent='حصلت مشكلة، جرب تاني'})}}
btn.onclick=open_;
})();
