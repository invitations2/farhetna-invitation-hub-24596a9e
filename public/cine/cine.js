/* Roza · cinematic templates: shared engine.
   A template page sets window.CINE = {key, title, music, kind, scenes:[...], fx} and loads this file after ../inv-data.js.
   It plays a short film of painted scenes (camera moves, scene changes, drifting particles), then shows the invitation.
   A template with real footage adds film:{src,poster,caps:[{at:seconds,ar,en}]} (played instead of the scene moves; scenes[0] stays as the cover)
   and hero:{src,poster} (a muted loop behind the names). */
(function(){
"use strict";
var C=window.CINE||{},SB=C.sb||{};
var D={groom:"يوسف",bride:"ليان",groomEn:"Yousef",brideEn:"Layan",date:"2027-04-23",time:"20:00",venue:"قاعة الياسمين",venueEn:"Jasmine Hall",
  addr:"القاهرة الجديدة",addrEn:"New Cairo",map:"",intro:"",closing:"",thanks:"",dress:C.dress||[],dressNote:"",dressEn:"",program:null,rsvpBy:"",venuePhoto:"",wa:"",music:"",lang:"ar"};
var L=window.farhetnaData&&window.farhetnaData(C.key);
if(L){D=Object.assign({},D,{groomEn:"",brideEn:"",venueEn:"",addrEn:"",dress:[],program:[]},L);D.lang=(L.groom||L.bride)?"ar":"en"}
var KK=(L&&L.kind)?(/خطوب/.test(L.kind)?"engagement":/كتب|قران/.test(L.kind)?"katb":/حن/.test(L.kind)?"henna":"wedding"):(C.kind||"wedding");
var MODE=window.farhetnaMode||null,$=function(i){return document.getElementById(i)};
var lang=(function(){var q=location.search.match(/[?&]lang=(ar|en)/);return q?q[1]:(D.lang==="en"?"en":"ar")})();
var AD="٠١٢٣٤٥٦٧٨٩";
/* a real order says which occasion it is; the template's own kind is only its demo default */
var KIND={henna:{ar:"دعوة حنة",en:"Henna Night Invitation"},wedding:{ar:"دعوة زفاف",en:"Wedding Invitation"},engagement:{ar:"دعوة خطوبة",en:"Engagement Invitation"},katb:{ar:"دعوة كتب كتاب",en:"Katb Kitab Invitation"}};
var T={ar:{open:"افتحي الدعوة",skip:"تخطي",demo:"تجربة",scroll:"اسحبي لتحت",at:"الساعة ",pm:"مساءً",am:"صباحًا",cdT:"العد التنازلي ليومنا",u:["يوم","ساعة","دقيقة","ثانية"],today:"النهارده يومنا 🤍 مستنيينكم",
  hProg:"برنامج الحفل",hVen:"مكان الحفل",hDress:"الدريس كود",hCols:"الألوان المقترحة",rT:"يرجى تأكيد الحضور",before:"قبل يوم",bY:"سأكون حاضرًا",bN:"لن أتمكن من الحضور",
  name:"الاسم بالكامل",guests:"عدد الحضور",send:"إرسال الرد",sending:"بنبعت ردك…",errName:"اكتب اسمك من فضلك",errNet:"معرفناش نسجّل الرد. اتأكد من النت وجرب تاني.",
  okY:"مستنيينك 🤍",okN:"هتوحشنا",okP:"شكرًا إنك عرّفتنا. تقدر تعدّل ردك في أي وقت.",edit:"تعديل الرد",demoNote:"دي دعوة تجريبية، فالرد مش بيتسجل.",prevNote:"ده عرض معاينة، فالرد مش بيتسجل.",
  toWa:"هنحوّلك للواتساب عشان تبعت ردك…",mT:"موقع الحفل",mBT:"فتح الموقع على خرائط Google",tym:"نتشرف بحضوركم\nومشاركتنا هذه اللحظات الخاصة",again:"شوفي الافتتاحية تاني",
  defProg:[["18:00","استقبال الضيوف"],["19:00","الزفة"],["20:30","العشاء"],["21:30","الحفلة"]],bism:"بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
  msg:"يتشرف أهل العروسين بدعوتكم\nلمشاركتهم فرحة العمر",end:"وبحضوركم يكتمل فرحنا",and:"و"},
 en:{open:"Open the invitation",skip:"Skip",demo:"Demo",scroll:"Scroll down",at:"",pm:"PM",am:"AM",cdT:"Counting down to our day",u:["Days","Hours","Minutes","Seconds"],today:"Today is our day 🤍 see you there",
  hProg:"Order of the Day",hVen:"The Venue",hDress:"Dress Code",hCols:"Suggested colours",rT:"Kindly reply",before:"before",bY:"I will attend",bN:"Unable to attend",
  name:"Full name",guests:"Guests",send:"Send reply",sending:"Sending…",errName:"Please write your name",errNet:"We couldn't save your reply. Please try again.",
  okY:"See you there!",okN:"You'll be missed",okP:"Thank you for letting us know. You can edit your reply any time.",edit:"Edit reply",demoNote:"This is a sample invitation, so replies aren't saved.",prevNote:"This is a preview, so replies aren't saved.",
  toWa:"Taking you to WhatsApp…",mT:"The celebration venue",mBT:"Open in Google Maps",tym:"Thank you for being part\nof these special moments",again:"Watch the opening again",
  defProg:[["18:00","Welcome Reception"],["19:00","Grand Entrance"],["20:30","Dinner"],["21:30","Party"]],bism:"In the name of God, the Most Gracious, the Most Merciful",
  msg:"Together with their families\nrequest the honour of your presence",end:"Your presence completes our joy",and:"&"}};
function t(k){return T[lang][k]}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var ORN='<svg class="orn rv" viewBox="0 0 200 20" fill="none" stroke="currentColor" stroke-width="1"><path d="M10 10h66M124 10h66"/><path d="M100 2c-4 4-10 4-14 8 4 4 10 4 14 8 4-4 10-4 14-8-4-4-10-4-14-8z" fill="currentColor" fill-opacity=".2"/><circle cx="80" cy="10" r="1.6" fill="currentColor"/><circle cx="120" cy="10" r="1.6" fill="currentColor"/></svg>';

/* ---------- page skeleton ---------- */
var S=C.scenes||[],last=S[S.length-1]||{},F=C.film||null,HV=C.hero||null;if(HV&&HV.poster)last={img:HV.poster};
document.body.classList.add("locked");
document.body.insertAdjacentHTML("afterbegin",
'<div id="cv"><div class="back" id="cvBack"></div><div class="stage" id="stage">'+
S.map(function(s,i){return'<div class="sc'+(i?"":" on")+'" id="sc'+i+'"><div class="im" id="im'+i+'"'+(s.tr==="doors"?"":' style="background-image:url('+s.img+')"')+'>'+
  (s.tr==="doors"?'<div class="hf l" style="background-image:url('+s.img+')"></div><div class="hf r" style="background-image:url('+s.img+')"></div>':"")+'</div></div>'}).join("")+
(F?'<video class="film" id="film" muted playsinline preload="auto"'+(F.poster?' poster="'+F.poster+'"':'')+' src="'+F.src+'"></video>':'')+
'<div class="vig"></div><div class="flash" id="flash"></div><canvas id="fx"></canvas><div class="bar t"></div><div class="bar b"></div><div class="cap" id="cap"></div>'+
'<div class="cover"><div class="k" id="cvK"></div><div class="tt">'+esc(C.title||"")+'</div><div class="nm" id="cvN"></div><div class="ln"></div><div class="dt" id="cvD"></div>'+
'<button class="go" id="go" type="button"></button></div><button id="skip" type="button"></button></div></div>'+
'<main><div class="wrap"><header class="hero" id="hero"><div class="bg" style="background-image:url('+(last.img||"")+')"></div>'+
(HV&&HV.src?'<video class="bg" id="heroV" muted loop playsinline preload="none"'+(HV.poster?' poster="'+HV.poster+'"':'')+' src="'+HV.src+'"></video>':'')+
'<div class="hn"><div class="kk" id="hK"></div><div class="nm" id="hG"></div><div class="amp">&amp;</div><div class="nm" id="hB"></div><div class="nmar" id="hAr"></div><div class="dt" id="hDate"></div><div class="tm" id="hTime"></div></div>'+
'<div class="cue"><span id="cueT"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 9 6 6 6-6"/></svg></div></header>'+
'<section class="sec">'+ORN+'<div class="card rv"><div class="bism" id="bism"></div><div class="sub" id="msg"></div><div class="cn" id="fG"></div><div class="and" id="fAnd"></div><div class="cn" id="fB"></div>'+
'<div class="when" id="fWhen"></div><div class="when where" id="fWhere"></div><div class="end" id="fEnd"></div></div></section>'+
'<section class="sec"><div class="hA rv" id="hCd"></div><div class="cd rv" id="cd"></div><div class="hA rv" id="cdDone" hidden></div></section>'+
'<section class="sec" id="secProg">'+ORN+'<div class="hA rv" id="hProg"></div><div class="tl" id="tl"></div></section>'+
'<section class="sec">'+ORN+'<div class="hA rv" id="hVen"></div><div class="hA rv" id="vn" style="color:var(--acc)"></div><div class="sub rv" id="vc"></div><div class="vimg rv" id="vimg" hidden></div>'+
'<div class="map rv" id="map"></div><a class="mbtn rv" id="mBtn" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/></svg><span id="mBT"></span></a></section>'+
'<section class="sec" id="secDress">'+ORN+'<div class="hA rv" id="hDress"></div><div class="sub rv" id="hCols"></div><div class="sw rv" id="sw"></div><div class="sub rv" id="dNote"></div></section>'+
'<section class="sec" id="rsvp">'+ORN+'<div class="h rv">RSVP</div><div class="hA rv" id="rT"></div><div class="rv" id="dlWrap"><span class="dl"><span id="rBefore"></span><b id="dlV"></b></span></div>'+
'<div class="rbtns rv" id="rbtns"><button class="rb" type="button" data-a="1" id="bY"></button><button class="rb" type="button" data-a="0" id="bN"></button></div>'+
'<form class="rform" id="rf" hidden novalidate><input id="rn" maxlength="60" autocomplete="name"><div class="stp" id="cntBox"><span id="lG"></span><span><button type="button" id="minus">−</button><b id="cnt">1</b><button type="button" id="plus">+</button></span></div>'+
'<div class="err" id="err" role="alert"></div><button class="send" id="send" type="submit"></button></form>'+
'<div class="ok" id="ok" hidden role="status"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="24" cy="24" r="21"/><path d="m15 24.5 6 6 12-13"/></svg><b id="okB"></b><p id="okP"></p><button type="button" id="okE"></button></div></section>'+
'<section class="sec close">'+ORN+'<div class="ty rv">Thank You</div><div class="sub rv" id="tym"></div><div class="cnames rv" id="cn"></div><button class="again rv" id="again" type="button"></button>'+
'<div class="foot"><a href="/"><span class="rz-ar">💌 صمّمي دعوتك مع رُوزا</span><span class="rz-en">💌 Design your invitation with Roza</span></a></div></section></div></main>'+
'<button class="ctl" id="lg" type="button" aria-label="اللغة / Language">EN</button>'+
'<button class="ctl off" id="mu" type="button" aria-label="Music"><svg viewBox="0 0 20 20" fill="currentColor"><rect x="3" y="5" width="2" height="11" rx="1"/><rect x="7.5" y="3" width="2" height="13" rx="1"/><rect x="12" y="6" width="2" height="10" rx="1"/><rect x="16" y="4" width="2" height="12" rx="1"/></svg></button>'+
'<div class="flag" id="demoFlag"></div><audio id="bgm" loop preload="none" src="'+(C.music||"../music-canon.mp3")+'"></audio>');
$("cvBack").style.backgroundImage="url("+(S[0]||{}).img+")";

/* ---------- text ---------- */
function hm(){var ts=String(D.time||"20:00").replace(/[٠-٩]/g,function(c){return AD.indexOf(c)}),tp=ts.match(/\d+/g)||["20","00"],h=+tp[0]||0;
  if(/م|pm/i.test(ts)&&h<12)h+=12;if(/ص|am/i.test(ts)&&h===12)h=0;return[h,+(tp[1]||0)]}
var mapHref="",capI=-1;
function render(){
  var en=lang==="en";document.documentElement.lang=lang;document.documentElement.dir=en?"ltr":"rtl";
  var G=en?(D.groomEn||D.groom):(D.groom||D.groomEn),B=en?(D.brideEn||D.bride):(D.bride||D.brideEn);
  var hasEn=!!(D.groomEn&&D.brideEn),gE=D.groomEn||G,bE=D.brideEn||B,kind=(KIND[KK]||KIND.wedding)[lang];
  $("lg").textContent=en?"ع":"EN";$("go").textContent=t("open");$("skip").textContent=t("skip");$("demoFlag").textContent=t("demo");$("demoFlag").hidden=!!MODE;$("cueT").textContent=t("scroll");
  $("cvK").textContent=(KIND[KK]||KIND.wedding).en;
  var cn=$("cvN");cn.textContent=hasEn?(gE+" & "+bE):(G+" "+t("and")+" "+B);cn.classList.toggle("ar",!hasEn&&!en);
  var d=new Date((D.date||"2027-01-01")+"T12:00:00"),p=function(x){return(x<10?"0":"")+x},ds=p(d.getDate())+" . "+p(d.getMonth()+1)+" . "+d.getFullYear();
  $("cvD").textContent=ds;$("hK").textContent=kind;
  $("hG").textContent=hasEn?gE:G;$("hB").textContent=hasEn?bE:B;
  $("hG").style.fontFamily=$("hB").style.fontFamily=hasEn?"":"var(--ar)";$("hG").style.fontSize=$("hB").style.fontSize=hasEn?"":"2.6em";$("hG").style.direction=$("hB").style.direction=hasEn?"":"rtl";
  $("hAr").textContent=G+" "+T.ar.and+" "+B;$("hAr").hidden=en||!hasEn;$("hDate").textContent=ds;
  var x=hm(),tm=(x[0]%12||12)+":"+p(x[1])+" "+(x[0]>=12?t("pm"):t("am"));$("hTime").textContent=t("at")+tm;
  $("bism").textContent=t("bism");$("msg").textContent=(!en&&D.intro)||t("msg");$("fG").textContent=G;$("fB").textContent=B;$("fAnd").textContent=en?"&":"و";
  var day=d.toLocaleDateString(en?"en-GB":"ar-EG-u-nu-latn",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).replace("،","");
  $("fWhen").textContent=day+" · "+t("at")+tm;
  var v=en?(D.venueEn||D.venue):D.venue,a=en?(D.addrEn||D.addr):D.addr;
  mapHref=D.map||("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent([D.venue,D.addr].filter(Boolean).join(" ")));
  var fw=$("fWhere");fw.textContent="";var an=document.createElement("a");an.href=mapHref;an.target="_blank";an.rel="noopener";an.textContent=v||"";fw.appendChild(an);
  if(a){var sm=document.createElement("small");sm.textContent=a;fw.appendChild(sm)}
  $("fEnd").textContent=(!en&&D.closing)||t("end");
  $("hCd").textContent=t("cdT");$("cdDone").textContent=t("today");
  var cd=$("cd");cd.innerHTML="";t("u").forEach(function(u,i){if(i){var c=document.createElement("i");c.textContent=":";cd.appendChild(c)}
    var e=document.createElement("div");e.innerHTML="<b>00</b><small></small>";e.querySelector("small").textContent=u;cd.appendChild(e)});tick();
  var pr=(D.program&&D.program.length)?D.program:(L?[]:t("defProg"));$("secProg").hidden=!pr.length;$("hProg").textContent=t("hProg");
  var tl=$("tl");tl.innerHTML="";pr.forEach(function(r,i){var e=document.createElement("div");e.className="tr";e.style.transitionDelay=(.2+i*.25)+"s";
    var b=document.createElement("b");b.textContent=r[0]||"";var sp=document.createElement("span");sp.textContent=r[1]||"";e.appendChild(b);e.appendChild(sp);tl.appendChild(e)});
  $("hVen").textContent=t("hVen");$("vn").textContent=v||"";$("vc").textContent=a||"";
  $("vimg").hidden=!D.venuePhoto;if(D.venuePhoto)$("vimg").style.backgroundImage="url('"+String(D.venuePhoto).replace(/'/g,"%27")+"')";
  $("mBT").textContent=t("mBT");$("mBtn").href=mapHref;
  var dn=en?(D.dressEn||""):(D.dressNote||""),cols=(D.dress||[]).slice(0,5);
  $("hDress").textContent=t("hDress");$("hCols").textContent=t("hCols");$("hCols").hidden=!cols.length;
  var sw=$("sw");sw.innerHTML="";cols.forEach(function(c){var i=document.createElement("i");i.style.background=c;sw.appendChild(i)});
  $("dNote").textContent=dn;$("secDress").hidden=!(cols.length||dn);
  ["rT","bY","bN","send","again"].forEach(function(k){$(k).textContent=t(k)});$("rn").placeholder=t("name");$("lG").textContent=t("guests");$("okE").textContent=t("edit");
  var by=D.rsvpBy?new Date(D.rsvpBy+"T12:00:00"):null;$("dlWrap").hidden=!(by&&!isNaN(by));
  if(by&&!isNaN(by)){$("rBefore").textContent=t("before");$("dlV").textContent=by.toLocaleDateString(en?"en-GB":"ar-EG-u-nu-latn",{day:"numeric",month:"long"})}
  $("tym").textContent=(!en&&D.thanks)||t("tym");$("cn").textContent=hasEn?(gE+" & "+bE):(G+" "+t("and")+" "+B);
  if(!hasEn){$("cn").style.fontFamily="var(--ar)";$("cn").style.direction="rtl";$("cn").style.fontSize="1.7em"}
  if(capI>=0)setCap(capI);
  if(okS&&!$("ok").hidden)okShow(okS.r,okS.k);
}
function tgt(){var x=hm(),d=new Date((D.date||"2027-01-01")+"T00:00:00");d.setHours(x[0],x[1],0,0);return d}
function tick(){var b=document.querySelectorAll("#cd b");if(!b.length)return;var ms=tgt()-new Date();
  if(ms<=0){$("cd").hidden=true;$("cdDone").hidden=false;return}
  var s=Math.floor(ms/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
  b.forEach(function(e,i){e.textContent=(i&&v[i]<10?"0":"")+v[i]})}
setInterval(tick,1000);

/* ---------- music ---------- */
var au=$("bgm"),playing=false;if(D.music==="none"){au.removeAttribute("src");$("mu").hidden=true}else if(D.music)au.src=D.music;
function setMu(on){playing=on;$("mu").classList.toggle("off",!on);if(on){var pr=au.play();if(pr&&pr.catch)pr.catch(function(){setMu(false)})}else au.pause()}
$("mu").addEventListener("click",function(){setMu(!playing)});
$("lg").addEventListener("click",function(){lang=lang==="en"?"ar":"en";render()});

/* ---------- map + scroll reveals ---------- */
function loadMap(){var m=$("map");if(m.firstChild)return;var q=[D.venue,D.addr].filter(Boolean).join(" ");
  var f=document.createElement("iframe");f.loading="lazy";f.referrerPolicy="no-referrer-when-downgrade";f.title=q;
  f.src="https://maps.google.com/maps?q="+encodeURIComponent(q)+"&z=15&output=embed&hl="+(lang==="en"?"en":"ar");m.appendChild(f)}
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target);if(e.target.id==="map")loadMap()}})},{rootMargin:"0px 0px -10% 0px",threshold:.1}):null;
document.querySelectorAll(".rv,.tl").forEach(function(el){io?io.observe(el):el.classList.add("on")});if(!io)loadMap();

/* ---------- RSVP ---------- */
var att=null,cntV=1,DEV=(function(){try{var k="farhetna_dev",v=localStorage.getItem(k);if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);localStorage.setItem(k,v)}return v}catch(e){return""}})();
var RK="roza_rsvp_"+C.key+"_"+(D.slug||D.groom+D.date);
document.querySelectorAll(".rb").forEach(function(b){b.onclick=function(){att=b.getAttribute("data-a")==="1";
  document.querySelectorAll(".rb").forEach(function(x){x.classList.toggle("on",x===b)});$("rf").hidden=false;$("cntBox").style.display=att?"":"none";$("rn").focus()}});
$("minus").onclick=function(){if(cntV>1){cntV--;$("cnt").textContent=cntV}};$("plus").onclick=function(){if(cntV<10){cntV++;$("cnt").textContent=cntV}};
function waLink(r){var wa=String(D.wa||"").replace(/\D/g,"");if(!wa)return"";if(/^0/.test(wa))wa="2"+wa;
  var B=D.bride||D.brideEn,G=D.groom||D.groomEn,EV={engagement:"خطوبة",katb:"كتب كتاب",henna:"حنة"}[KK]||"فرح",m=r.yes?("السلام عليكم 🤍\nأنا "+r.name+"، وبأكد حضوري "+EV+" "+B+" و"+G+" إن شاء الله\nعدد الحضور: "+r.count):("السلام عليكم 🤍\nأنا "+r.name+"، وللأسف مش هقدر أحضر "+EV+" "+B+" و"+G+". ألف مبروك!");
  return"https://wa.me/"+wa+"?text="+encodeURIComponent(m)}
var okS=null; /* the reply on screen, kept so a language switch can rewrite it */
function okShow(r,k){okS={r:r,k:k||"okP"};$("rbtns").hidden=true;$("rf").hidden=true;$("ok").hidden=false;$("okB").textContent=r.yes?t("okY"):t("okN");$("okP").textContent=t(okS.k)}
$("okE").onclick=function(){$("ok").hidden=true;$("rbtns").hidden=false;$("rf").hidden=false};
try{var prev=JSON.parse(localStorage.getItem(RK)||"null");if(prev&&MODE==="live"){$("rn").value=prev.name;att=prev.yes;cntV=prev.count||1;$("cnt").textContent=cntV;okShow(prev)}}catch(e){}
$("rf").onsubmit=function(e){e.preventDefault();if(att===null)return;var r={name:$("rn").value.trim(),yes:att,count:att?cntV:0,msg:""};$("err").textContent="";
  if(r.name.length<2){$("err").textContent=t("errName");$("rn").focus();return}
  if(MODE!=="live"){okShow(r,MODE==="preview"?"prevNote":"demoNote");return}
  var btn=$("send");btn.disabled=true;btn.textContent=t("sending");var fin=function(){btn.disabled=false;btn.textContent=t("send")};
  var toWa=function(){var w=waLink(r);if(w){$("err").textContent=t("toWa");setTimeout(function(){location.href=w},800)}else $("err").textContent=t("errNet");fin()};
  if(!D.slug||!SB.url){toWa();return}
  fetch(SB.url+"/rest/v1/rpc/add_rsvp",{method:"POST",headers:{"Content-Type":"application/json",apikey:SB.key,Authorization:"Bearer "+SB.key},
    body:JSON.stringify({p_slug:D.slug,p_name:r.name,p_attending:r.yes,p_guests:r.count,p_note:r.msg,p_device:DEV})})
  .then(function(res){if(!res.ok)throw new Error(res.status);return res.json()})
  .then(function(){try{localStorage.setItem(RK,JSON.stringify(r))}catch(e){}fin();okShow(r)}).catch(toWa)};

/* ---------- drifting particles ---------- */
var fxOn=false,fxKind=(C.fx&&C.fx.kind)||"sparkle",fxCol=(C.fx&&C.fx.color)||"255,226,170",cvs=$("fx"),cx=cvs.getContext("2d"),P=[],W=0,H=0;
function size(){var r=cvs.getBoundingClientRect(),k=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cvs.width=W*k;cvs.height=H*k;cx.setTransform(k,0,0,k,0,0)}
function seed(p,start){p.x=Math.random()*W;p.s=.5+Math.random();p.a=Math.random()*6.28;p.w=.4+Math.random()*1.2;
  if(fxKind==="petal"){p.y=start?Math.random()*H:-20;p.vy=.5+Math.random()*.9;p.vx=-.3+Math.random()*.6}
  else if(fxKind==="firefly"){p.y=Math.random()*H;p.vy=-.1+Math.random()*.2;p.vx=-.2+Math.random()*.4}
  else if(fxKind==="star"){p.y=Math.random()*H*.75;p.vy=0;p.vx=0}
  else{p.y=start?Math.random()*H:H+10;p.vy=-(.2+Math.random()*.5);p.vx=-.15+Math.random()*.3}}
function frame(){if(!fxOn)return;cx.clearRect(0,0,W,H);
  for(var i=0;i<P.length;i++){var p=P[i];p.a+=.02*p.w;p.x+=p.vx+Math.sin(p.a)*.35;p.y+=p.vy;
    if(p.y>H+24||p.y<-24||p.x<-24||p.x>W+24)seed(p,false);
    var tw=.45+.55*Math.abs(Math.sin(p.a*1.3));
    if(fxKind==="petal"){cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle="rgba("+fxCol+","+(.55+.3*tw)+")";cx.beginPath();cx.ellipse(0,0,5*p.s+3,3*p.s+1.5,0,0,6.28);cx.fill();cx.restore()}
    else{var r=(fxKind==="firefly"?2.4:1.5)*p.s,g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5);
      g.addColorStop(0,"rgba("+fxCol+","+(.9*tw)+")");g.addColorStop(.25,"rgba("+fxCol+","+(.35*tw)+")");g.addColorStop(1,"rgba("+fxCol+",0)");
      cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,r*5,0,6.28);cx.fill()}}
  requestAnimationFrame(frame)}
function fxStart(){if(fxOn||RM)return;size();P=[];var n=fxKind==="petal"?26:fxKind==="star"?46:34;for(var i=0;i<n;i++){var p={};seed(p,true);P.push(p)}fxOn=true;requestAnimationFrame(frame)}
addEventListener("resize",function(){if(fxOn)size()});

/* ---------- the film ---------- */
var RM=matchMedia("(prefers-reduced-motion:reduce)").matches,run=0,started=false;
function wait(ms,id){return new Promise(function(res,rej){setTimeout(function(){id===run?res():rej(new Error("stop"))},ms)})}
function tf(a){a=a||[1,0,0];return"scale("+a[0]+") translate("+(a[1]||0)+"%,"+(a[2]||0)+"%)"}
function setCap(i){capI=i;var c=F?(F.caps||[])[i]:(S[i]&&S[i].cap),el=$("cap");if(!c){el.classList.remove("on");return}el.textContent=c[lang]||c.ar||"";el.classList.add("on")}
function cam(i,ms){var s=S[i],el=$("im"+i);el.style.transformOrigin=s.origin||"50% 50%";
  return el.animate([{transform:tf(s.from)},{transform:tf(s.to)}],{duration:ms,fill:"forwards",easing:"cubic-bezier(.33,.1,.3,1)"})}
function change(i,id){ /* from scene i to scene i+1, in the way scene i asks for */
  var a=$("sc"+i),b=$("sc"+(i+1)),kind=S[i].tr||"fade",ms=1500;
  $("cvBack").style.backgroundImage="url("+S[i+1].img+")";
  if(kind==="doors"){a.style.zIndex=2;b.classList.add("on");a.style.perspective="1400px";
    var o={duration:2400,fill:"forwards",easing:"cubic-bezier(.6,0,.3,1)"};
    a.querySelector(".hf.l").animate([{transform:"rotateY(0)"},{transform:"rotateY(-82deg) translateX(-6%)"}],o);
    a.querySelector(".hf.r").animate([{transform:"rotateY(0)"},{transform:"rotateY(82deg) translateX(6%)"}],o);
    a.animate([{opacity:1},{opacity:1,offset:.7},{opacity:0}],{duration:2600,fill:"forwards"});ms=2600}
  else if(kind==="push"){a.style.zIndex=2;b.classList.add("on");a.style.transformOrigin=S[i].origin||"50% 45%";
    a.animate([{transform:"scale(1)",opacity:1,filter:"blur(0)"},{transform:"scale(2.6)",opacity:0,filter:"blur(6px)"}],{duration:1700,fill:"forwards",easing:"cubic-bezier(.5,0,.6,1)"});ms=1700}
  else if(kind==="iris"){b.style.zIndex=2;b.classList.add("on");var at=S[i].origin||"50% 45%";
    b.animate([{clipPath:"circle(0% at "+at+")"},{clipPath:"circle(130% at "+at+")"}],{duration:1900,fill:"forwards",easing:"cubic-bezier(.6,0,.3,1)"});ms=1900}
  else if(kind==="flash"){$("flash").animate([{opacity:0},{opacity:1,offset:.45},{opacity:1,offset:.55},{opacity:0}],{duration:1600});
    setTimeout(function(){if(id===run){b.classList.add("on");b.style.zIndex=2}},720);ms=1600}
  else{b.style.zIndex=2;b.classList.add("on");b.animate([{opacity:0},{opacity:1}],{duration:1500,fill:"both",easing:"ease-in-out"})}
  return wait(ms,id).then(function(){a.classList.remove("on");a.style.zIndex="";b.style.zIndex=""})}
function heroPlay(){var h=$("heroV");if(h&&!RM){var pr=h.play();if(pr&&pr.catch)pr.catch(function(){})}}
function finish(){run++;var fv=$("film");if(fv)fv.pause();heroPlay();$("cv").classList.add("out");document.body.classList.remove("locked");document.body.classList.add("open");
  setTimeout(function(){$("cv").hidden=true;var h=$("hero");if(fxOn){h.appendChild(cvs);cvs.style.zIndex=1;size()}},1500)}
function play(){if(started)return;started=true;var id=++run;if(D.music!=="none")setMu(true);
  if(RM){finish();return}
  $("cv").classList.add("play");fxStart();
  if(F){var v=$("film"),caps=F.caps||[],done=false,end=function(){if(done||id!==run)return;done=true;$("cap").classList.remove("on");setTimeout(function(){if(id===run)finish()},350)};
    v.classList.add("on");v.currentTime=0;
    v.ontimeupdate=function(){var k=-1;for(var j=0;j<caps.length;j++)if(v.currentTime>=caps[j].at)k=j;if(k!==capI){if(k<0)$("cap").classList.remove("on");else setCap(k)}
      if(v.duration&&v.currentTime>v.duration-.6)$("cap").classList.remove("on")};
    v.onended=end;v.onerror=end;var pv=v.play();if(pv&&pv.catch)pv.catch(end);
    setTimeout(function(){if(id===run&&v.currentTime<.2)end()},6000); /* footage that never starts must not trap the guest */
    return}
  (function step(i){cam(i,(S[i].hold||3600)+1700);
    return wait(500,id).then(function(){setCap(i);return wait(S[i].hold||3600,id)}).then(function(){$("cap").classList.remove("on");
      if(i<S.length-1)return wait(350,id).then(function(){return change(i,id)}).then(function(){return step(i+1)})})})(0)
  .then(function(){return wait(500,id)}).then(finish).catch(function(){})}
$("go").addEventListener("click",play);$("skip").addEventListener("click",finish);
$("again").addEventListener("click",function(){location.href=location.pathname+location.hash;if(!/[?&]open=1/.test(location.search))location.reload()});
render();
S.slice(1).forEach(function(s){var i=new Image();i.src=s.img}); /* warm the next scenes while the cover shows */
if(/[?&]open=1/.test(location.search)){started=true;$("cv").hidden=true;document.body.classList.remove("locked");document.body.classList.add("open");heroPlay()}
})();
