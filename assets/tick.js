/* Checkboxes on every lesson section and practice question, plus progress bars. */
(function(){
const K="econ2-ticks", S="econ2-tonight-saved-at", TK="econ2-tonight";
const COUNT={"learn-1.html":9,"learn-2.html":10,"learn-3.html":8,"learn-4.html":8,"learn-5.html":8,"learn-6.html":7,"learn-7.html":8,"1-short-run.html":21,"2-trade.html":19,"3-labor-capital.html":21,"4-measuring.html":13,"5-growth.html":14,"6-exchange-rates.html":15,"7-micro.html":7};
const UNIT=["1-short-run.html","2-trade.html","3-labor-capital.html","4-measuring.html","5-growth.html","6-exchange-rates.html","7-micro.html"];
/* minutes per step: [learn, practice, mc] for blocks 1-7, then the final */
const MIN=[[20,25,10],[20,25,10],[20,25,10],[15,10,0],[15,10,0],[15,10,0],[15,10,0]], FINAL=90;
const TOTAL=MIN.reduce((a,m)=>a+m[0]+m[1]+m[2],0)+FINAL;
const load=()=>JSON.parse(localStorage.getItem(K)||"{}");
const loadT=()=>JSON.parse(localStorage.getItem(TK)||"{}");
const frac=(st,p)=>Math.min(1,Object.values(st[p]||{}).filter(Boolean).length/COUNT[p]);
function overall(){
  const st=load(),t=loadT(); let m=0;
  for(let i=0;i<7;i++){m+=MIN[i][0]*frac(st,`learn-${i+1}.html`)+MIN[i][1]*frac(st,UNIT[i])+(t["m"+(i+1)]?MIN[i][2]:0);}
  if(t.f1)m+=FINAL;
  return Math.round(100*m/TOTAL);
}
function stamp(){localStorage.setItem(S,Date.now());}
window.econ2Overall=overall;
const page=location.pathname.split("/").pop()||"index.html";
if(!(page in COUNT))return;
let items;
if(page.startsWith("learn-")) items=[...document.querySelectorAll("div.lc")];
else{const start=document.getElementById("practice"),end=document.getElementById("recap");
  items=[...document.querySelectorAll("div.q")].filter(q=>start&&(start.compareDocumentPosition(q)&4)&&(!end||(q.compareDocumentPosition(end)&4)));}
const css=document.createElement("style");
css.textContent=`.tk{float:right;display:inline-flex;gap:6px;align-items:center;font-weight:700;font-size:.9rem;cursor:pointer;border:2px solid #2f7d4f;color:#2f7d4f;border-radius:8px;padding:4px 10px;background:var(--panel,#fff);margin:0 0 6px 10px;user-select:none}
.tk input{width:18px;height:18px;accent-color:#2f7d4f;margin:0}.isdone{border-color:#2f7d4f!important;background:rgba(47,125,79,.07)!important;box-shadow:inset 4px 0 0 #2f7d4f}
.isdone .tk{background:#2f7d4f;color:#fff}
#tkbar{position:sticky;top:0;z-index:50;background:var(--bg,#fff);color:var(--ink,#111);border-bottom:2px solid #2f7d4f;padding:8px 14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-weight:600;font-size:.95rem}
#tkbar .tr{flex:1;min-width:120px;height:12px;background:var(--rule,#e6e6e6);border-radius:6px;overflow:hidden}#tkbar .tr i{display:block;height:100%;background:#2f7d4f;transition:width .3s}
#tkbar a{color:var(--accent,#7a5c3e)}#tkbar .sv{font-weight:400;color:var(--mute,#666);font-size:.82rem}`;
document.head.appendChild(css);
const bar=document.createElement("div");bar.id="tkbar";
bar.innerHTML=`<span id="tkp">This page: 0%</span><div class="tr"><i id="tkpf"></i></div><span id="tko">6-hour plan: 0%</span><div class="tr"><i id="tkof"></i></div><a href="tonight.html">Back to the plan</a><span class="sv" id="tksv"></span>`;
const hdr=document.querySelector("header.bar");(hdr?hdr.after(bar):document.body.prepend(bar));
function upd(){const st=load(),n=Object.values(st[page]||{}).filter(Boolean).length,p=Math.round(100*n/COUNT[page]),o=overall();
  document.getElementById("tkp").textContent=`This page: ${n} of ${COUNT[page]} (${p}%)`;document.getElementById("tkpf").style.width=p+"%";
  document.getElementById("tko").textContent=`6-hour plan: ${o}%`;document.getElementById("tkof").style.width=o+"%";
  const t=localStorage.getItem(S);document.getElementById("tksv").textContent=t?"Saved "+new Date(+t).toLocaleTimeString([], {hour:"numeric",minute:"2-digit"}):"";}
items.forEach((el,i)=>{const id=el.id||("i"+i);const lab=document.createElement("label");lab.className="tk";
  lab.innerHTML=`<input type="checkbox"> ${page.startsWith("learn-")?"Read it":"Done"}`;const cb=lab.querySelector("input");
  const st=load();cb.checked=!!(st[page]||{})[id];el.classList.toggle("isdone",cb.checked);
  cb.addEventListener("change",()=>{const s=load();s[page]=s[page]||{};s[page][id]=cb.checked;localStorage.setItem(K,JSON.stringify(s));stamp();el.classList.toggle("isdone",cb.checked);upd();
    if(cb.checked){const nx=items[i+1];if(nx)nx.scrollIntoView({behavior:"smooth",block:"start"});}});
  el.prepend(lab);});
upd();
})();
