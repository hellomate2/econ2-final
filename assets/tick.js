/* A checkbox on every box, section, graph and question, plus progress bars. */
(function(){
const K="econ2-ticks", S="econ2-tonight-saved-at", TK="econ2-tonight";
const SEL="main h2, main h3, main div.box, main div.q, main div.lc, main div.drill, main div.setup, main figure";
const load=()=>{try{return JSON.parse(localStorage.getItem(K)||"{}")}catch(e){return{}}};
const done=(st,p)=>Object.values(st[p]||{}).filter(Boolean).length;
const page=location.pathname.split("/").pop()||"index.html";
if(!document.querySelector("main"))return;
const skip=e=>e.closest("header,.toc,.next,.learnlink,#tkbar,details.ans,.plan,.blockhead,.box.key.learnlink")||e.matches(".keyhead,h3.lt,main>h1");
let items=[...document.querySelectorAll(SEL)].filter(e=>!skip(e));
items=items.filter(e=>!items.some(o=>o!==e&&o.contains(e)));
const css=document.createElement("style");
css.textContent=`.tk{float:right;display:inline-flex;gap:6px;align-items:center;font-weight:700;font-size:.85rem;font-style:normal;letter-spacing:0;text-transform:none;cursor:pointer;border:2px solid #2f7d4f;color:#2f7d4f;border-radius:8px;padding:3px 9px;background:var(--panel,#fff);margin:0 0 6px 10px;user-select:none;position:relative;z-index:2}
.tk input{width:17px;height:17px;accent-color:#2f7d4f;margin:0}
.isdone{outline:2px solid #2f7d4f;outline-offset:3px;border-radius:6px;background-color:rgba(47,125,79,.07)}
.isdone>.tk,h2.isdone .tk,h3.isdone .tk{background:#2f7d4f;color:#fff}
figure{overflow:visible}
#tkbar{position:sticky;top:0;z-index:50;background:var(--bg,#fff);color:var(--ink,#111);border-bottom:2px solid #2f7d4f;padding:8px 14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-weight:600;font-size:.95rem}
#tkbar .tr{flex:1;min-width:120px;height:12px;background:var(--rule,#e6e6e6);border-radius:6px;overflow:hidden}#tkbar .tr i{display:block;height:100%;background:#2f7d4f;transition:width .3s}
#tkbar #tkb{color:#2f7d4f;font-weight:700}#tkbar a{color:var(--accent,#7a5c3e)}#tkbar .sv{font-weight:400;color:var(--mute,#666);font-size:.82rem}`;
document.head.appendChild(css);
const bar=document.createElement("div");bar.id="tkbar";
bar.innerHTML=`<span id="tkp">This page: 0%</span><div class="tr"><i id="tkpf"></i></div><span id="tkb"></span><span class="sv" id="tksv"></span>`;
const hdr=document.querySelector("header.bar");(hdr?hdr.after(bar):document.body.prepend(bar));
const N=items.length;
const heads=[...document.querySelectorAll(".blockhead h2")];
function upd(){const st=load(),n=done(st,page),p=Math.round(100*n/N);
  document.getElementById("tkp").textContent=(page==="run.html"?"6-hour run: ":"This page: ")+`${n} of ${N} ticked (${p}%)`;document.getElementById("tkpf").style.width=p+"%";
  const t=localStorage.getItem(S);document.getElementById("tksv").textContent=t?"Saved "+new Date(+t).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}):"";}
function where(){if(!heads.length)return;let cur=heads[0];for(const h of heads){if(h.getBoundingClientRect().top<140)cur=h;}document.getElementById("tkb").textContent=cur.textContent.replace(/ \(.*\)$/,"");}
if(heads.length){addEventListener("scroll",where,{passive:true});where();}
items.forEach((el,i)=>{const id=el.id?("#"+el.id):("i"+i);const lab=document.createElement("label");lab.className="tk";
  const isQ=el.matches("div.q,div.drill");lab.innerHTML=`<input type="checkbox"> ${isQ?"Done":"Got it"}`;const cb=lab.querySelector("input");
  cb.checked=!!(load()[page]||{})[id];el.classList.toggle("isdone",cb.checked);
  cb.addEventListener("change",()=>{const s=load();s[page]=s[page]||{};if(cb.checked)s[page][id]=true;else delete s[page][id];localStorage.setItem(K,JSON.stringify(s));localStorage.setItem(S,Date.now());el.classList.toggle("isdone",cb.checked);upd();});
  if(el.tagName==="FIGURE"||el.matches("h2,h3"))el.prepend(lab);else el.prepend(lab);});
upd();
})();
