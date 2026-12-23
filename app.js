(()=>{const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];const body=document.body;const page=body.dataset.page||"home";
const dict={es:{},en:{}};let lang=localStorage.getItem("lmd-language")||"es";
function setLanguage(next){lang=next;localStorage.setItem("lmd-language",lang);document.documentElement.lang=lang;$$("[data-es][data-en]").forEach(el=>{el.textContent=el.dataset[lang]});const b=$("#languageToggle");if(b)b.innerHTML=lang==="es"?'ES <span>/</span> EN':'EN <span>/</span> ES';}
setLanguage(lang);$("#languageToggle")?.addEventListener("click",()=>setLanguage(lang==="es"?"en":"es"));
const motion=localStorage.getItem("lmd-motion")!=="off";if(!motion)body.classList.add("motion-off");const motionBtn=$("#motionToggle");if(motionBtn){const sync=()=>{motionBtn.textContent=body.classList.contains("motion-off")?"MOTION: OFF":"MOTION: ON";motionBtn.setAttribute("aria-pressed",String(!body.classList.contains("motion-off")));};sync();motionBtn.addEventListener("click",()=>{body.classList.toggle("motion-off");localStorage.setItem("lmd-motion",body.classList.contains("motion-off")?"off":"on");sync();});}
fetch("data.json").then(r=>r.ok?r.json():null).then(data=>{if(!data)return;$$("[data-bind]").forEach(el=>{const val=el.dataset.bind.split(".").reduce((o,k)=>o?.[k],data);if(val!==undefined&&val!==null&&val!=="")el.textContent=val;});$$("[data-href]").forEach(el=>{const val=el.dataset.href.split(".").reduce((o,k)=>o?.[k],data);if(val)el.href=val;else el.hidden=true;});}).catch(()=>{});
if(page!=="home")return;
const origin=$("#origin"),track=$("#originTrack"),site=$("#site");if(!origin||!track)return;
const seenKey="lmd-origin-seen-v1";let active=!localStorage.getItem(seenKey);let replay=false;let lastChapter=-1;
const chapters=[
{at:0.00,label:"01 / FUNDACIÓN",title:"NACE LMD.",text:"2026. Dos jugadores deciden construir algo propio. Los Marcados empieza aquí."},
{at:0.20,label:"02 / EL DÚO",title:"DOS. UN OBJETIVO.",text:"KEWZ dirige. RYFT ejecuta. Dos roles de trabajo, una misma dirección."},
{at:0.40,label:"03 / FILOSOFÍA",title:"NO EXCUSES.",text:"Se compite para ganar, no para participar. La disciplina empieza antes de la partida."},
{at:0.60,label:"04 / COMPETICIÓN",title:"BUILD. COMPETIR.",text:"Diamante I. El trabajo se mide en decisiones, consistencia y resultados verificables."},
{at:0.80,label:"05 / FUTURO",title:"MARCAMOS EL RITMO.",text:"KEWZ y RYFT. La historia no se promete. Se construye partida a partida."}
];
function finish(){if(!active)return;active=false;localStorage.setItem(seenKey,"1");body.classList.remove("origin-pending");body.classList.add("origin-done");origin.hidden=true;window.scrollTo(0,0);}
function start(){active=true;replay=true;origin.hidden=false;body.classList.remove("origin-done");body.classList.add("origin-pending");window.scrollTo(0,0);update();}
function update(){if(!active)return;const max=Math.max(1,origin.offsetHeight-window.innerHeight);const p=Math.max(0,Math.min(1,window.scrollY/max));const stage=$(".origin-stage");stage.style.setProperty("--p",p);$("#originProgress").style.transform="scaleX("+p+")";$("#originCounter").textContent=String(Math.min(5,Math.floor(p*5)+1)).padStart(2,"0")+" — 05";
const chapterIndex=Math.min(4,Math.floor(p*5));if(chapterIndex!==lastChapter){lastChapter=chapterIndex;const c=chapters[chapterIndex];$("#originChapter").textContent=c.label;$("#originTitle").innerHTML=c.title.replace(/\.$/,"")+"<span>.</span>";$("#originText").textContent=c.text;}
const gear=$(".gear-one"),gear2=$(".gear-two");if(!body.classList.contains("motion-off")){gear.style.transform="rotate("+(p*540)+"deg)";gear2.style.transform="rotate("+(-p*900)+"deg)";}else{gear.style.transform="none";gear2.style.transform="none";}
$("#originMark").style.opacity=String(Math.max(0,Math.min(1,(p-.91)/.07)));$("#originMark").style.transform="translate(-50%,0) scale("+(.5+Math.max(0,Math.min(1,(p-.91)/.07))*.5)+")";
$("#originDuo").style.opacity=String(Math.max(0,Math.min(1,(p-.78)/.1)));$("#originDuo").style.transform="translate(-50%,"+(20-Math.max(0,Math.min(1,(p-.78)/.1))*20)+"px)";
if(p>=.999){finish();}}
if(active){body.classList.add("origin-pending");window.addEventListener("scroll",update,{passive:true});window.addEventListener("resize",update);update();}else{origin.hidden=true;body.classList.add("origin-done");}
$("#skipOrigin")?.addEventListener("click",finish);$("#replayOrigin")?.addEventListener("click",start);
})();