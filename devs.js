// Developer project lists (names from each developer's own site and market guides).
// Prices are not listed: every project shows Price on request.
var RG={sahel:['North Coast','الساحل الشمالي'],alamein:['New Alamein','العلمين الجديدة'],sokhna:['Ain Sokhna','العين السخنة']};
function P(a,b,x,y,sn,sa){return{a:a,b:b,x:x,y:y,sn:sn,sa:sa}}
var NW=['Nawy, Dec 2026','ناوي، ديسمبر 2026'];
var CP={
tmg:[['SouthMED','sahel'],['Virginia Beach','sahel']],
palmhills:[['Hacienda Ras El Hekma','sahel'],['Palm Hills New Alamein','alamein']],
emaar:[['Marassi','sahel'],['Soul','sahel']],
sodic:[['June','sahel'],['Caesar','sahel'],['Ogami','sahel']],
hap:[['SwanLake North Coast','sahel']],
tatweer:[['Fouka Bay','sahel'],['Salt','sahel'],['D-Bay','sahel'],['IL Monte Galala','sokhna']],
mountainview:[['Mountain View Ras El Hekma','sahel'],['LVLS','sahel']],
lavista:[['La Vista Bay East','sahel'],['La Vista Ras El Hikma','sahel'],['La Vista Gardens','sokhna']],
hydepark:[['Seashore','sahel']],
g:[['Seashell Ras El Hekma','sahel']],
modon:[['Wadi East','sahel'],['Marina Waterfront Residences','sahel']]};
var PN=['Prices are given on request. Arkan will get you the current price directly from the developer.','الأسعار عند الطلب. أركان هتجيبلك السعر الحالي مباشرة من المطور.'];
function ptxt(p,ar){if(!p||(!p.a&&!p.b))return ar?'السعر عند الطلب':'Price on request';
 if(p.b)return ar?'من '+p.a+' إلى '+p.b+' مليون جنيه':p.a+'M to '+p.b+'M EGP';return ar?'من '+p.a+' مليون جنيه':'From '+p.a+'M EGP'}
function compHTML(k,ar,only){var out='',keys=only?(Array.isArray(only)?only:[only]):['sahel','alamein','sokhna'],any=0;
 keys.forEach(function(r){var l=(CP[k]||[]).filter(function(c){return c[1]===r});if(!l.length)return;any=1;
  out+='<div class="cg"><h4>'+RG[r][ar?1:0]+'</h4>'+l.map(function(c){var p=c[2];return '<div class="ci"><div><b>'+c[0]+'</b>'+(p&&(ar?p.y:p.x)?'<small>'+(ar?p.y:p.x)+' · '+(ar?p.sa:p.sn)+'</small>':'')+'</div><span class="pr'+(p&&(p.a||p.b)?'':' no')+'">'+ptxt(p,ar)+'</span></div>'}).join('')+'</div>'});
 if(!any)return '<p class="cnone">'+(ar?'لا توجد مشروعات معلنة لهذا المطور في هذه المنطقة.':'No projects listed for this developer in this area.')+'</p>';
 return out+'<p class="pnote">'+PN[ar?1:0]+'</p>'}
var DV=[
{k:'tmg',lg:'https://talaatmoustafa.com/wp-content/uploads/2023/10/Group-738-1.webp',bg:'d',en:'Talaat Moustafa Group (TMG)',ar:'مجموعة طلعت مصطفى',be:'An Egyptian real estate and hospitality group that develops large integrated communities.',ba:'مجموعة مصرية للتطوير العقاري والضيافة، تطوّر مجتمعات متكاملة كبيرة.'},
{k:'palmhills',lg:'https://www.palmhillsdevelopments.com/assets/images/header/Logo.svg',bg:'l',en:'Palm Hills Developments',ar:'بالم هيلز للتطوير العقاري',be:'Active since 1997 in residential, commercial and resort projects, including on the North Coast.',ba:'تعمل منذ عام 1997 في المشروعات السكنية والتجارية والمنتجعات، ومنها مشروعات في الساحل الشمالي.'},
{k:'emaar',lg:'https://www.emaarmisr.com/wp-content/uploads/2025/07/Emaar-Misr-Logo-SVG-White.svg',bg:'d',en:'Emaar Misr',ar:'إعمار مصر',be:'Emaar Misr describes its work as running since 1997.',ba:'تذكر إعمار مصر أن عملها يعود إلى عام 1997.'},
{k:'sodic',en:'SODIC',ar:'سوديك',be:'A listed Egyptian developer with three decades of operations, building mixed-use communities, including on the North Coast.',ba:'شركة تطوير عقاري مصرية مقيّدة في البورصة، لها ثلاثة عقود من العمل وتبني مجتمعات متعددة الاستخدامات، ومنها مشروعات في الساحل الشمالي.'},
{k:'hap',en:'Hassan Allam Properties',ar:'حسن علام العقارية',be:'The real estate arm of the Allam family, which started in construction in 1936; Hassan Allam Properties began in 2000.',ba:'الذراع العقاري لعائلة علام التي بدأت في المقاولات عام 1936، وبدأت حسن علام العقارية عام 2000.'},
{k:'orascom',lg:'https://www.orascomdh.com/orascomDevelopmentHorizontalLogo.png',bg:'l',en:'Orascom Development',ar:'أوراسكوم للتنمية',be:'A developer of integrated destinations, listed on the SIX Swiss Exchange.',ba:'شركة تطوير وجهات متكاملة مقيّدة في بورصة سويسرا (SIX).'},
{k:'ora',lg:'https://www.ora-egypt.com/logo-ora-dark.png',bg:'l',en:'ORA Developers',ar:'أورا للتطوير',be:'Founded in 2016 by Naguib Sawiris.',ba:'تأسست عام 2016 على يد نجيب ساويرس.'},
{k:'tatweer',en:'Tatweer Misr',ar:'تطوير مصر',be:'Operating since 2014.',ba:'تعمل منذ عام 2014.'},
{k:'mountainview',lg:'https://www.mountainviewegypt.com/images/MV_Logo_Horizontal.png',bg:'d',en:'Mountain View',ar:'ماونتن فيو',be:'Developer of gated communities in Egypt.',ba:'شركة تطوير مجتمعات مغلقة في مصر.'},
{k:'lavista',en:'La Vista Developments',ar:'لافيستا للتطوير',be:'Describes its work in resort and residential living in Egypt since 1991.',ba:'تذكر أن عملها في المنتجعات والسكن في مصر بدأ عام 1991.'},
{k:'hydepark',en:'Hyde Park Developments',ar:'هايد بارك للتطوير',be:'Established in 2011, developing residential, leisure and commercial projects.',ba:'تأسست عام 2011 وتطوّر مشروعات سكنية وترفيهية وتجارية.'},
{k:'g',en:'G Developments',ar:'جي للتطوير',be:'An Egyptian developer built on more than 50 years of real estate experience under Mahmoud El Gammal.',ba:'شركة تطوير مصرية قائمة على خبرة تتجاوز 50 عاماً في السوق العقاري بقيادة محمود الجمال.'},
{k:'modon',lg:'https://www.modon.com/ResourcePackages/ModonCorporate/Assets/src/Assets/images/modon-logo-black.png',bg:'l',en:'Modon (Ras El Hekma)',ar:'مدن (رأس الحكمة)',be:'Modon develops Ras El Hekma on the North Coast, a new city planned along 44 km of coastline with 17 curated precincts.',ba:'تطوّر مدن مشروع رأس الحكمة في الساحل الشمالي، وهي مدينة جديدة مخططة على امتداد 44 كم من الساحل بـ17 حياً مصمماً.'}];
// surprise features shared by both pages
function burst(){var c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none';c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);var x=c.getContext('2d'),P=[],cols=['#7fb0ff','#2f63b8','#dcebff','#fff'];
 for(var i=0;i<120;i++)P.push({x:innerWidth/2,y:innerHeight*.6,vx:(Math.random()-.5)*14,vy:-Math.random()*15-4,s:3+Math.random()*5,c:cols[i%4],r:Math.random()*6});
 var f=0;(function t(){x.clearRect(0,0,c.width,c.height);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.r+=.2;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);x.restore()});if(++f<110)requestAnimationFrame(t);else c.remove()})()}
function budgetHint(inp,ar){var h=document.getElementById('bh');if(!h){h=document.createElement('div');h.id='bh';h.className='cnt';h.style.textAlign='start';inp.parentNode.insertBefore(h,inp.nextSibling)}
 inp.addEventListener('input',function(){var v=inp.value;if(/^[\d,.\s]+$/.test(v)&&/\d/.test(v)){var n=parseInt(v.replace(/\D/g,''),10);inp.value=n.toLocaleString('en-US');var m=n/1e6;h.textContent=n>=1e5?(window.L==='ar'?'= '+(+m.toFixed(2))+' مليون جنيه':'= '+(+m.toFixed(2))+' million EGP'):''}else h.textContent=''})}
(function(){var b=document.createElement('button');b.type='button';b.id='totop';b.setAttribute('aria-label','Top');b.innerHTML='&#8593;';b.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
 document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(b)});
 addEventListener('scroll',function(){b.classList.toggle('show',scrollY>700)},{passive:true})})();
function countUp(el,to){var t0=null;(function s(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(s)})(performance.now())}

/* ---- rev 6 effects ---- */
(function(){
try{
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var d=document;
// progress bar
var pb=d.createElement('div');pb.id='pgbar';d.body.appendChild(pb);
function pg(){var h=d.documentElement.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',pg,{passive:true});pg();
if(rm)return;
// intro splash, once per visit
if(!sessionStorage.getItem('arks')){
 sessionStorage.setItem('arks','1');
 var sp=d.createElement('div');sp.id='splash';sp.innerHTML='<b>ARKAN</b><i></i>';d.body.appendChild(sp);
 setTimeout(function(){sp.classList.add('out')},1300);setTimeout(function(){sp.remove()},2100);
}
// floating particles
var c=d.createElement('canvas');c.id='cvs';d.body.insertBefore(c,d.body.firstChild);
var x=c.getContext('2d'),W,H,P=[];
function rs(){W=c.width=innerWidth;H=c.height=innerHeight}rs();addEventListener('resize',rs);
var n=innerWidth<700?28:55;
for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,v:Math.random()*.25+.08,a:Math.random()*.5+.2});
(function f(){x.clearRect(0,0,W,H);for(var i=0;i<P.length;i++){var p=P[i];p.y-=p.v;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,6.3);x.fillStyle='rgba(150,190,255,'+p.a+')';x.fill()}requestAnimationFrame(f)})();
// button ripple
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.btn,button');if(!b)return;var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,i=d.createElement('i');i.className='rip';i.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';b.appendChild(i);setTimeout(function(){i.remove()},650)});
// 3D tilt on developer cards (mouse only)
if(matchMedia('(hover:hover)').matches){
 d.addEventListener('mousemove',function(e){var c=e.target.closest&&e.target.closest('.dc');d.querySelectorAll('.dc').forEach(function(k){if(k!==c)k.style.transform=''});if(!c)return;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(px*8)+'deg) rotateX('+(-py*8)+'deg) translateY(-4px)'});
 d.addEventListener('mouseleave',function(){d.querySelectorAll('.dc').forEach(function(k){k.style.transform=''})});
}
}catch(e){}
})();

/* ---- rev 7: installment calculator, voice input, draft save, app install, slow-server notice ---- */
(function(){
try{
var d=document,$=function(i){return d.getElementById(i)};
var isAr=function(){return d.documentElement.lang==='ar'};
var TX={en:{ct:'Installment calculator',cs:'Estimate your payment plan in seconds. This is a simple interest-free estimate; real plans differ by developer and project.',pr:'Unit price (EGP)',dp:'Down payment',yr:'Years to pay',yrs:'years',o1:'Down payment',o2:'Monthly',o3:'Every 3 months',send:'Use this plan in my request',note:'Estimate only. Not an offer.',mic:'Speak your request',micOn:'Listening...',inst:'Install the Arkan app',slow:'The server is waking up. Please wait up to a minute, your request is safe.',egp:'EGP'},
ar:{ct:'حاسبة الأقساط',cs:'اعرف خطة الدفع التقريبية في ثواني. ده تقدير بسيط بدون فوايد، والخطط الحقيقية بتختلف حسب المطور والمشروع.',pr:'سعر الوحدة (جنيه)',dp:'المقدم',yr:'عدد سنين التقسيط',yrs:'سنين',o1:'المقدم',o2:'القسط الشهري',o3:'القسط كل 3 شهور',send:'استخدم الخطة دي في طلبي',note:'تقدير فقط وليس عرضا.',mic:'اتكلم واكتب طلبك',micOn:'بسمعك...',inst:'ثبّت تطبيق أركان',slow:'السيرفر بيصحى. استنى لحد دقيقة، وطلبك في أمان.',egp:'جنيه'}};
var t=function(){return TX[isAr()?'ar':'en']};
var nf=function(n){return Math.round(n).toLocaleString(isAr()?'ar-EG':'en-US')};

// 1. installment calculator
var sec=d.createElement('section');sec.className='sec';sec.id='calc';
var req=$('req');if(req&&req.parentNode)req.parentNode.insertBefore(sec,req);
var st={p:5000000,dp:20,y:7};
function calc(){var T=t(),dpv=st.p*st.dp/100,rest=st.p-dpv,m=rest/(st.y*12);
 sec.innerHTML='<h2 class="rv in">'+T.ct+'</h2><div class="gl"></div><p class="sub">'+T.cs+'</p><div class="calc"><label class="cl">'+T.pr+'<input id="cp" inputmode="numeric" value="'+st.p.toLocaleString('en-US')+'"></label><label class="cl">'+T.dp+': <b>'+st.dp+'%</b><input id="cd" type="range" min="0" max="50" step="5" value="'+st.dp+'"></label><label class="cl">'+T.yr+': <b>'+st.y+' '+T.yrs+'</b><input id="cy" type="range" min="1" max="12" step="1" value="'+st.y+'"></label><div class="cout"><div><span>'+T.o1+'</span><b>'+nf(dpv)+' '+T.egp+'</b></div><div><span>'+T.o2+'</span><b>'+nf(m)+' '+T.egp+'</b></div><div><span>'+T.o3+'</span><b>'+nf(m*3)+' '+T.egp+'</b></div></div><button type="button" class="btn gold" id="cuse">'+T.send+'</button><p class="cnote">'+T.note+'</p></div>';
 var cp=$('cp');cp.oninput=function(){var v=parseInt(cp.value.replace(/\D/g,''),10)||0;st.p=Math.min(v,2000000000);upd(true)};
 $('cd').oninput=function(e){st.dp=+e.target.value;upd()};$('cy').oninput=function(e){st.y=+e.target.value;upd()};
 $('cuse').onclick=function(){var b=$('budget'),m2=$('msg');if(b)b.value=st.p.toLocaleString('en-US');if(m2){var line=(isAr()?'خطة الدفع: مقدم ':'Payment plan: down payment ')+st.dp+'% / '+st.y+(isAr()?' سنين':' years');if(m2.value.indexOf(line)<0)m2.value=(m2.value?m2.value+'\n':'')+line;m2.dispatchEvent(new Event('input',{bubbles:true}))}if(b)b.dispatchEvent(new Event('input',{bubbles:true}));$('req').scrollIntoView({behavior:'smooth'})};
}
function upd(keepInput){var T=t(),dpv=st.p*st.dp/100,m=(st.p-dpv)/(st.y*12),o=sec.querySelectorAll('.cout b'),lb=sec.querySelectorAll('.cl b');
 if(!o.length)return calc();o[0].textContent=nf(dpv)+' '+T.egp;o[1].textContent=nf(m)+' '+T.egp;o[2].textContent=nf(m*3)+' '+T.egp;lb[0].textContent=st.dp+'%';lb[1].textContent=st.y+' '+T.yrs;
 var cp=$('cp');if(!keepInput)cp.value=st.p.toLocaleString('en-US')}
calc();
new MutationObserver(calc).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});

// 2. voice input
var SR=window.SpeechRecognition||window.webkitSpeechRecognition,msg=$('msg');
if(SR&&msg){var mb=d.createElement('button');mb.type='button';mb.id='mic';mb.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg><span></span>';
 var lab=function(on){mb.querySelector('span').textContent=on?t().micOn:t().mic;mb.classList.toggle('rec',!!on)};lab(false);
 msg.parentNode.insertBefore(mb,msg);var rec=null;
 mb.onclick=function(){if(rec){rec.stop();return}rec=new SR();rec.lang=isAr()?'ar-EG':'en-US';rec.interimResults=false;rec.onresult=function(e){var s='';for(var i=e.resultIndex;i<e.results.length;i++)s+=e.results[i][0].transcript;msg.value=(msg.value?msg.value+' ':'')+s;msg.dispatchEvent(new Event('input',{bubbles:true}))};rec.onend=function(){rec=null;lab(false)};rec.onerror=function(){rec=null;lab(false)};lab(true);try{rec.start()}catch(e){rec=null;lab(false)}};
 new MutationObserver(function(){if(!rec)lab(false)}).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
}

// 3. draft autosave (this device only)
var K='arkd',ids=['name','phone','budget','msg'],sv={};
try{sv=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
ids.forEach(function(i){var el=$(i);if(!el)return;if(sv[i]&&!el.value){el.value=sv[i];el.dispatchEvent(new Event('input',{bubbles:true}))}el.addEventListener('input',function(){sv[i]=el.value;try{localStorage.setItem(K,JSON.stringify(sv))}catch(e){}})});
var okb=$('ok');if(okb)new MutationObserver(function(){if(okb.classList.contains('on')){try{localStorage.removeItem(K)}catch(e){}}}).observe(okb,{attributes:true,attributeFilter:['class']});

// 4. slow-server notice on submit
var of=window.fetch;window.fetch=function(u){var a=arguments,p=of.apply(this,a),isReq=typeof u==='string'&&u.indexOf('/api/request')===0;if(isReq){var tm=setTimeout(function(){var n=d.createElement('div');n.id='slown';n.textContent=t().slow;d.body.appendChild(n)},5000);var cl=function(){clearTimeout(tm);var n=$('slown');if(n)n.remove()};p.then(cl,cl)}return p};

// 5. installable app + instant repeat visits
var link=d.createElement('link');link.rel='manifest';link.href='/manifest.webmanifest';d.head.appendChild(link);
if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})});
var dp0=null;addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp0=e;if($('inst'))return;var b=d.createElement('button');b.id='inst';b.type='button';b.textContent=t().inst;b.onclick=function(){dp0.prompt();dp0=null;b.remove()};d.body.appendChild(b)});
}catch(e){}
})();

/* ---- rev 8: shortlist, budget match, call-time, WhatsApp fallback, share ---- */
(function(){
try{
var d=document,$=function(i){return d.getElementById(i)},ar=function(){return d.documentElement.lang==='ar'};
var X={en:{sl:'Shortlist',add:'Add to my request',wa:'Send on WhatsApp',empty:'Tap the star next to any project to save it here.',rm:'Remove',close:'Close',star:'Save to shortlist',bm:'Listed projects starting within this price',bn:'Starting prices are indicative (third-party market sites), not official. Many projects show price on request.',bnone:'No listed start price fits this budget. Arkan can check current prices for you.',ct:'Best time to call',c1:'Morning',c2:'Afternoon',c3:'Evening',sh:'Share',shm:'Arkan Real Estate: tell us your dream home.',copied:'Link copied',fb:'We could not reach the server. Your request is not lost: send it on WhatsApp in one tap.',fbb:'Send request on WhatsApp',sl2:'My shortlist: ',call:'Best time to call me: ',req:'Request: '},
ar:{sl:'المفضلة',add:'ضيفها لطلبي',wa:'ابعتها واتساب',empty:'اضغط النجمة جنب أي مشروع عشان تحفظه هنا.',rm:'شيل',close:'إغلاق',star:'احفظ في المفضلة',bm:'مشاريع سعر بدايتها المعلن ضمن الميزانية دي',bn:'أسعار البداية استرشادية من مواقع سوق خارجية وليست رسمية. ومشاريع كتير سعرها عند الطلب.',bnone:'مفيش مشروع بسعر بداية معلن يناسب الميزانية دي. أركان تقدر تراجع الأسعار الحالية لك.',ct:'أنسب وقت للاتصال',c1:'صباحا',c2:'بعد الظهر',c3:'مساء',sh:'شارك',shm:'أركان للعقارات: قولنا بيت أحلامك.',copied:'اتنسخ الرابط',fb:'معرفناش نوصل للسيرفر. طلبك مضاعش: ابعته واتساب بضغطة.',fbb:'ابعت الطلب واتساب',sl2:'مفضلتي: ',call:'أنسب وقت للاتصال بي: ',req:'الطلب: '}};
var t=function(){return X[ar()?'ar':'en']};
var K='arks2',list=[];try{list=JSON.parse(localStorage.getItem(K)||'[]')}catch(e){}
var save=function(){try{localStorage.setItem(K,JSON.stringify(list))}catch(e){}};
var waBase=function(){var a=$('waFloat');return a&&a.href?a.href.split('?')[0]:'https://wa.me/201113243107'};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

// shortlist stars inside developer modal
var mb=$('mb');
function stars(){if(!mb)return;var h=mb.querySelector('h3'),dn=h?h.textContent:'';mb.querySelectorAll('.ci').forEach(function(ci){if(ci.querySelector('.sbtn'))return;var b=ci.querySelector('b');if(!b)return;var key=dn+' | '+b.textContent;var s=d.createElement('button');s.type='button';s.className='sbtn';s.title=t().star;s.setAttribute('aria-label',t().star);s.textContent='\u2606';var on=function(){s.classList.toggle('on',list.indexOf(key)>-1);s.textContent=list.indexOf(key)>-1?'\u2605':'\u2606'};on();s.onclick=function(e){e.stopPropagation();var i=list.indexOf(key);if(i>-1)list.splice(i,1);else list.push(key);save();on();badge()};ci.insertBefore(s,ci.firstChild)})}
if(mb)new MutationObserver(stars).observe(mb,{childList:true,subtree:true});

// floating shortlist button + panel
var fb=d.createElement('button');fb.id='slbtn';fb.type='button';d.body.appendChild(fb);
var pn=d.createElement('div');pn.id='slpan';d.body.appendChild(pn);
function badge(){fb.textContent='\u2605 '+t().sl+' ('+list.length+')';fb.style.display=list.length?'block':'none';if(!list.length)pn.classList.remove('open');if(pn.classList.contains('open'))panel()}
function msgText(){return t().sl2+list.join('; ')}
function panel(){var T=t();pn.innerHTML='<button type="button" class="slx" aria-label="'+T.close+'">&times;</button><h4>'+T.sl+'</h4>'+(list.length?'<ul>'+list.map(function(k,i){return'<li><span>'+esc(k)+'</span><button type="button" data-i="'+i+'">'+T.rm+'</button></li>'}).join('')+'</ul><div class="slb"><button type="button" class="btn gold" id="sladd">'+T.add+'</button><a class="btn" id="slwa" target="_blank" rel="noopener" href="'+waBase()+'?text='+encodeURIComponent(msgText())+'">'+T.wa+'</a></div>':'<p>'+T.empty+'</p>');
 pn.querySelector('.slx').onclick=function(){pn.classList.remove('open')};
 pn.querySelectorAll('li button').forEach(function(b){b.onclick=function(){list.splice(+b.dataset.i,1);save();badge();if(mb)mb.querySelectorAll('.sbtn').forEach(function(x){x.remove()});stars()}});
 var a=$('sladd');if(a)a.onclick=function(){var m=$('msg');if(m){var line=msgText();if(m.value.indexOf(line)<0)m.value=(m.value?m.value+'\n':'')+line;m.dispatchEvent(new Event('input',{bubbles:true}))}pn.classList.remove('open');$('req').scrollIntoView({behavior:'smooth'})}}
fb.onclick=function(){pn.classList.toggle('open');if(pn.classList.contains('open'))panel()};
badge();stars();
new MutationObserver(badge).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});

// best time to call chips (adds to the free-text on send)
var msg=$('msg');
if(msg){var cw=d.createElement('div');cw.id='ctime';var sel='';
 var draw=function(){var T=t();cw.innerHTML='<span>'+T.ct+'</span>'+[['c1','10-1'],['c2','1-5'],['c3','5-9']].map(function(a){return'<button type="button" class="chip'+(sel===a[0]?' on':'')+'" data-c="'+a[0]+'">'+T[a[0]]+' ('+a[1]+')</button>'}).join('');cw.querySelectorAll('button').forEach(function(b){b.onclick=function(){sel=sel===b.dataset.c?'':b.dataset.c;draw()}})};
 draw();new MutationObserver(draw).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
 msg.parentNode.insertBefore(cw,msg.nextSibling.nextSibling||null);
 var f=$('f');if(f)f.addEventListener('submit',function(){var T=t();if(sel){var m=T.call+T[sel];if(msg.value.indexOf(T.call)<0)msg.value=(msg.value?msg.value+'\n':'')+m}},true);
}

// WhatsApp fallback if sending fails
var f2=window.fetch;window.fetch=function(u){var a=arguments,isReq=typeof u==='string'&&u.indexOf('/api/request')===0,body=isReq&&a[1]&&a[1].body;var p=f2.apply(this,a);if(isReq){var fail=function(){var b={};try{b=JSON.parse(body)}catch(e){}var T=t(),lines=[T.req+(b.type||''),b.area||'',b.budget?'Budget: '+b.budget:'',b.timing||'',b.phone?'Phone: '+b.phone:'',b.message||''].filter(Boolean).join('\n');var er=$('err');if(er){er.innerHTML=esc(T.fb)+' <a class="btn gold" target="_blank" rel="noopener" href="'+waBase()+'?text='+encodeURIComponent(lines)+'">'+esc(T.fbb)+'</a>'}};p.then(function(r){if(!r.ok&&r.status>=500)fail()},fail)}return p};

// share
var sb=d.createElement('button');sb.id='shbtn';sb.type='button';d.body.appendChild(sb);
var shl=function(){sb.textContent=t().sh};shl();new MutationObserver(shl).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
sb.onclick=function(){var data={title:'Arkan Real Estate',text:t().shm,url:location.origin+'/'};if(navigator.share)navigator.share(data).catch(function(){});else if(navigator.clipboard){navigator.clipboard.writeText(data.url).then(function(){sb.textContent=t().copied;setTimeout(shl,1800)})}};
}catch(e){}
})();

/* ---- rev 10: affordability finder, buyer checklist, WhatsApp topic buttons ---- */
(function(){
try{
var d=document,$=function(i){return d.getElementById(i)},ar=function(){return d.documentElement.lang==='ar'};
var X={en:{at:'What can I afford?',as:'Start from your monthly budget instead. We work out the unit price that fits, as a simple interest-free estimate.',am:'Monthly budget (EGP)',dp:'Down payment',yr:'Years to pay',yrs:'years',res:'Estimated unit price you can aim for',dpv:'Down payment',note:'Estimate only. Not an offer.',egp:'EGP',
ct:'Before you buy: your checklist',cs:'General tips to ask about before paying for any unit. Tick each one as you go. This is not legal advice.',items:['Get the contract draft and read it before paying anything.','Ask for the delivery date in writing.','Ask for the full payment plan: down payment, every installment and any extra fees.','Ask what maintenance deposit or club fees apply.','Ask which finishing level is included.','Look at what the developer has already delivered in other projects.','Pay only to the company\'s official account and keep every receipt.'],done:'done',wq:'Questions? Ask Arkan on WhatsApp',w:[['Payment plans','Hello Arkan, I would like to ask about payment plans.'],['Delivery dates','Hello Arkan, I would like to ask about delivery dates.'],['Finishing','Hello Arkan, I would like to ask about the finishing level.']]},
ar:{at:'أقدر أشتري بكام؟',as:'ابدأ من قسطك الشهري. هنحسب سعر الوحدة المناسب كتقدير بسيط بدون فوايد.',am:'القسط الشهري (جنيه)',dp:'المقدم',yr:'عدد سنين التقسيط',yrs:'سنين',res:'سعر الوحدة التقريبي اللي تقدر تستهدفه',dpv:'المقدم',note:'تقدير فقط وليس عرضا.',egp:'جنيه',
ct:'قبل ما تشتري: قايمتك',cs:'نصايح عامة تسأل عنها قبل ما تدفع في أي وحدة. علّم على كل واحدة وانت ماشي. دي مش استشارة قانونية.',items:['خد نسخة العقد واقرأها قبل ما تدفع أي مبلغ.','اطلب ميعاد الاستلام مكتوب.','اطلب خطة الدفع كاملة: المقدم وكل قسط وأي مصاريف زيادة.','اسأل عن وديعة الصيانة أو رسوم النادي لو فيه.','اسأل مستوى التشطيب المشمول إيه.','بص على المشاريع اللي المطور سلّمها قبل كده.','ادفع بس على حساب الشركة الرسمي واحتفظ بكل إيصال.'],done:'تم',wq:'عندك سؤال؟ اسأل أركان على واتساب',w:[['خطط الدفع','أهلا أركان، عايز أسأل عن خطط الدفع.'],['مواعيد الاستلام','أهلا أركان، عايز أسأل عن مواعيد الاستلام.'],['التشطيب','أهلا أركان، عايز أسأل عن مستوى التشطيب.']]}};
var t=function(){return X[ar()?'ar':'en']};
var nf=function(n){return Math.round(n).toLocaleString(ar()?'ar-EG':'en-US')};
var waBase=function(){var a=$('waFloat');return a&&a.href?a.href.split('?')[0]:'https://wa.me/201113243107'};
var req=$('req'),anchor=$('calc')||req;if(!req||!req.parentNode)return;
var s1=d.createElement('section');s1.className='sec';s1.id='afford';
var s2=d.createElement('section');s2.className='sec';s2.id='chk';
req.parentNode.insertBefore(s1,req);req.parentNode.insertBefore(s2,req);
var st={m:50000,dp:20,y:7},CK='arkc',ck=[];try{ck=JSON.parse(localStorage.getItem(CK)||'[]')}catch(e){}
function price(){return st.m*st.y*12/(1-st.dp/100)}
function r1(){var T=t();
 s1.innerHTML='<h2 class="rv in">'+T.at+'</h2><div class="gl"></div><p class="sub">'+T.as+'</p><div class="calc"><label class="cl">'+T.am+'<input id="am" inputmode="numeric" value="'+st.m.toLocaleString('en-US')+'"></label><label class="cl">'+T.dp+': <b id="adv">'+st.dp+'%</b><input id="ad" type="range" min="0" max="50" step="5" value="'+st.dp+'"></label><label class="cl">'+T.yr+': <b id="ayv">'+st.y+' '+T.yrs+'</b><input id="ay" type="range" min="1" max="12" step="1" value="'+st.y+'"></label><div class="cout" style="grid-template-columns:1fr 1fr"><div><span>'+T.res+'</span><b id="ap">'+nf(price())+' '+T.egp+'</b></div><div><span>'+T.dpv+'</span><b id="adp">'+nf(price()*st.dp/100)+' '+T.egp+'</b></div></div><p class="cnote">'+T.note+'</p></div>';
 var am=$('am');am.oninput=function(){st.m=Math.min(parseInt(am.value.replace(/\D/g,''),10)||0,100000000);u()};
 $('ad').oninput=function(e){st.dp=+e.target.value;u()};$('ay').oninput=function(e){st.y=+e.target.value;u()};}
function u(){var T=t();$('ap').textContent=nf(price())+' '+T.egp;$('adp').textContent=nf(price()*st.dp/100)+' '+T.egp;$('adv').textContent=st.dp+'%';$('ayv').textContent=st.y+' '+T.yrs}
function r2(){var T=t(),n=T.items.length,c=ck.filter(function(i){return i<n}).length;
 s2.innerHTML='<h2 class="rv in">'+T.ct+'</h2><div class="gl"></div><p class="sub">'+T.cs+'</p><div class="calc"><div class="ckbar"><i style="width:'+(c/n*100)+'%"></i></div><p class="ckn">'+c+' / '+n+' '+T.done+'</p><ul class="cklist">'+T.items.map(function(x,i){return'<li><label><input type="checkbox" data-i="'+i+'"'+(ck.indexOf(i)>-1?' checked':'')+'><span>'+x+'</span></label></li>'}).join('')+'</ul><h5 class="ckq">'+T.wq+'</h5><div class="ckw">'+T.w.map(function(w){return'<a class="chip" target="_blank" rel="noopener" href="'+waBase()+'?text='+encodeURIComponent(w[1])+'">'+w[0]+'</a>'}).join('')+'</div></div>';
 s2.querySelectorAll('input[type=checkbox]').forEach(function(b){b.onchange=function(){var i=+b.dataset.i,k=ck.indexOf(i);if(b.checked&&k<0)ck.push(i);if(!b.checked&&k>-1)ck.splice(k,1);try{localStorage.setItem(CK,JSON.stringify(ck))}catch(e){}var n2=t().items.length,c2=ck.filter(function(x){return x<n2}).length;s2.querySelector('.ckbar i').style.width=(c2/n2*100)+'%';s2.querySelector('.ckn').textContent=c2+' / '+n2+' '+t().done}})}
r1();r2();
new MutationObserver(function(){r1();r2()}).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
}catch(e){}
})();
