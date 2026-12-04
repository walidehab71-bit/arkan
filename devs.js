// Developer project lists (names from each developer's own site and market guides).
// Prices are indicative starting figures from third-party market sites (Aug-Nov 2026), not official price lists.
var RG={sahel:['North Coast','الساحل الشمالي'],alamein:['New Alamein','العلمين الجديدة'],sokhna:['Ain Sokhna','العين السخنة']};
function P(a,b,x,y,sn,sa){return{a:a,b:b,x:x,y:y,sn:sn,sa:sa}}
var NW=['Nawy, Dec 2026','ناوي، ديسمبر 2026'];
var CP={
tmg:[['SouthMED','sahel'],['Virginia Beach','sahel']],
palmhills:[['Hacienda Ras El Hekma','sahel'],['Palm Hills New Alamein','alamein',P(5,0,'Developer start price','أقل سعر من المطور',NW[0],NW[1])]],
emaar:[['Marassi','sahel'],['Soul','sahel']],
sodic:[['June','sahel',P(25.2,0,'Developer start price','أقل سعر من المطور',NW[0],NW[1])],['Caesar','sahel'],['Ogami','sahel']],
hap:[['SwanLake North Coast','sahel']],
tatweer:[['Fouka Bay','sahel'],['Salt','sahel',P(5.4,0,'Developer start price','أقل سعر من المطور',NW[0],NW[1])],['D-Bay','sahel'],['IL Monte Galala','sokhna']],
mountainview:[['Mountain View Ras El Hekma','sahel',P(16.8,0,'Developer start price','أقل سعر من المطور',NW[0],NW[1])],['LVLS','sahel']],
lavista:[['La Vista Bay East','sahel',P(17.5,0,'Developer start price','أقل سعر من المطور',NW[0],NW[1])],['La Vista Ras El Hikma','sahel'],['La Vista Gardens','sokhna']],
hydepark:[['Seashore','sahel']],
g:[['Seashell Ras El Hekma','sahel']],
modon:[['Wadi East','sahel'],['Marina Waterfront Residences','sahel']]};
var PN=['Starting prices are taken from Nawy (December 2026) where the developer price is listed there. They are not official price lists and change often. Where no price is shown, Arkan will get you the current price.','أسعار البداية مأخوذة من موقع ناوي (ديسمبر 2026) حيث يعرض سعر المطور. وهي ليست قوائم أسعار رسمية وتتغير كثيراً. والمشروع اللي مفيهوش سعر، أركان هتجيبلك سعره الحالي.'];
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
