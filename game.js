/* One in a Joe: NFL rarity game. Load this file from jsDelivr with a tiny index.html. */
(function(){
var st=document.createElement("style");st.textContent=`
:root{--tx:#eafbf1;--mut:#8fbfa6;--ac:#ffd24a;--card:rgba(6,30,20,.72);--line:rgba(255,255,255,.14);
--common:#b8c4cf;--uncommon:#47d98f;--rare:#4aa8ff;--epic:#b977ff;--joe:#ffd24a;
padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);box-sizing:border-box}
*{box-sizing:border-box}
html,body{margin:0;min-height:100%}
body{color:var(--tx);font-family:"Trebuchet MS",system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
background:repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 2px,transparent 2px 64px),linear-gradient(180deg,#0a3a27 0%,#06241a 55%,#03140e 100%);background-attachment:fixed}
main{max-width:520px;margin:0 auto;padding:18px 16px 40px;min-height:100vh}
.hidden{display:none!important}
.logo{font-family:Impact,"Arial Black",sans-serif;font-size:44px;letter-spacing:1px;text-align:center;margin:18px 0 0;line-height:1;text-transform:uppercase}
.logo b{color:var(--ac)}
.tag{text-align:center;color:var(--mut);margin:8px 0 22px}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;margin:12px 0;backdrop-filter:blur(4px)}
button{font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:14px;padding:14px 18px;background:var(--ac);color:#10241a;letter-spacing:.3px}
button.alt{background:transparent;color:var(--tx);border:2px solid var(--line)}
button:disabled{opacity:.5;cursor:wait}
.big{width:100%;font-size:19px;margin:6px 0;padding:16px}
table{width:100%;border-collapse:collapse;font-size:14px}
td{padding:6px 4px;border-bottom:1px solid var(--line)}td:last-child{text-align:right;font-weight:800}
.dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:8px;vertical-align:middle}
.mut{color:var(--mut);font-size:13px}
/* game */
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.pips{display:flex;gap:6px;flex:1;margin-right:12px}
.pips i{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.18)}
.pips i.cur{background:var(--ac)}.pips i.done{background:var(--uncommon)}
#pts{font-weight:900;font-size:18px}
.field{position:relative;height:30px;border-radius:10px;background:linear-gradient(90deg,#1b7a4c,#145c3a);border:1px solid var(--line);overflow:hidden;margin-bottom:14px}
.field::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,rgba(255,255,255,.28) 0 2px,transparent 2px 10%)}
.field .ez{position:absolute;right:0;top:0;bottom:0;width:10%;background:var(--ac);opacity:.35}
.field .ball{position:absolute;top:2px;left:0;font-size:22px;transition:left .8s cubic-bezier(.2,.9,.3,1)}
.timer{height:10px;border-radius:6px;background:rgba(255,255,255,.15);overflow:hidden}
.timer div{height:100%;width:100%;background:var(--uncommon);transition:background .3s}
.secs{text-align:center;font-family:Impact,sans-serif;font-size:34px;margin:6px 0 0}
.prompt{font-family:Impact,"Arial Black",sans-serif;font-size:30px;line-height:1.15;text-align:center;margin:12px 6px 16px;text-transform:uppercase}
.hint{text-align:center;color:var(--mut);font-size:13px;margin-bottom:10px}
input[type=text]{width:100%;font:inherit;font-size:20px;text-align:center;padding:15px;border-radius:14px;border:2px solid var(--line);background:rgba(0,0,0,.35);color:var(--tx)}
input[type=text]:focus{outline:none;border-color:var(--ac)}
.tier{display:inline-block;padding:4px 12px;border-radius:99px;font-weight:900;font-size:12px;text-transform:uppercase;color:#10241a;letter-spacing:.5px}
.t-common{background:var(--common)}.t-uncommon{background:var(--uncommon)}.t-rare{background:var(--rare)}.t-epic{background:var(--epic)}.t-joe{background:var(--joe)}.t-none{background:#556;color:#fff}
.result{text-align:center;padding:6px 0}
.result .num{font-family:Impact,sans-serif;font-size:56px;color:var(--ac);line-height:1.1}
.note{color:var(--mut);margin:6px 0 0;font-size:14px}
.nich{margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);text-align:left}
.nich h4{margin:0 0 6px;font-size:13px;text-transform:uppercase;color:var(--mut);letter-spacing:.6px}
.chips span{display:inline-block;margin:0 6px 6px 0;padding:5px 11px;border-radius:99px;font-weight:700;font-size:14px;color:#10241a}
.row{display:flex;gap:8px}.row>button{flex:1}
.final{text-align:center}
.final .score{font-family:Impact,sans-serif;font-size:64px;color:var(--ac);line-height:1}
.rank{font-size:20px;font-weight:800;margin:4px 0 10px}
pre{white-space:pre-wrap;font:inherit;background:rgba(0,0,0,.3);border-radius:12px;padding:12px;text-align:center;font-size:18px}
.rev{margin:10px 0;padding:12px;border-radius:14px;background:rgba(0,0,0,.25);border:1px solid var(--line)}
.rev .p{font-weight:800;text-transform:uppercase;font-size:14px;margin-bottom:6px}
.rev .you{font-size:14px;margin-bottom:6px}
#err{color:#ff9d9d;text-align:center;min-height:20px}
`;document.head.appendChild(st);
document.body.insertAdjacentHTML("beforeend",`<main>
<div id="home">
  <h1 class="logo">One in a <b>Joe</b> 🏈</h1>
  <p class="tag">The daily NFL drive. Seven prompts. Rarer answers, more points.</p>
  <button class="big" id="bDaily">Start the Daily Drive</button>
  <button class="big alt" id="bInf">♾️ Infinite Mode</button>
  <div id="dstat" class="mut" style="text-align:center;margin:6px 0 4px"></div>
  <div style="text-align:center;margin-bottom:12px"><a href="#" id="keyLink" class="mut"></a></div>
  <div class="card">
    <div class="mut" style="margin-bottom:8px">HOW IT WORKS: type one answer in 25 seconds. Any valid answer counts, but the more obscure it is, the more it scores. Max 700.</div>
    <table>
      <tr><td><span class="dot" style="background:var(--common)"></span>Common</td><td>10</td></tr>
      <tr><td><span class="dot" style="background:var(--uncommon)"></span>Uncommon</td><td>25</td></tr>
      <tr><td><span class="dot" style="background:var(--rare)"></span>Rare</td><td>50</td></tr>
      <tr><td><span class="dot" style="background:var(--epic)"></span>Epic</td><td>75</td></tr>
      <tr><td><span class="dot" style="background:var(--joe)"></span>One in a Joe</td><td>100</td></tr>
    </table>
  </div>
</div>

<div id="game" class="hidden">
  <div class="top"><div class="pips" id="pips"></div><div id="pts">0</div></div>
  <div class="field"><div class="ez"></div><div class="ball" id="ball">🏈</div></div>
  <div id="play">
    <div class="timer"><div id="tbar"></div></div>
    <div class="secs" id="secs">25</div>
    <div class="prompt" id="prompt"></div>
    <div class="hint">Type your answer, the more obscure the better</div>
    <input type="text" id="ans" placeholder="Your answer…" autocomplete="off" autocapitalize="words" spellcheck="false">
    <button class="big" id="bSub" style="margin-top:12px">Lock it in</button>
  </div>
  <div id="resBox" class="card hidden">
    <div class="result" id="result"></div>
    <div class="nich hidden" id="nich"></div>
    <div class="row" style="margin-top:12px">
      <button id="bNext">Next</button>
      <button id="bEnd" class="alt hidden">End run</button>
    </div>
  </div>
  <p id="err"></p>
</div>

<div id="final" class="hidden">
  <div class="card final">
    <div class="mut" id="fdate"></div>
    <div class="score" id="fscore"></div>
    <div class="mut">out of 700</div>
    <div class="rank" id="frank"></div>
    <pre id="share"></pre>
    <div class="row"><button id="bCopy">Copy results</button><button class="alt" id="bHome">Home</button></div>
  </div>
  <h3 style="margin:18px 4px 0">The nichest answers 🔎</h3>
  <p class="mut" style="margin:4px 4px 8px">What you could have said to hit One in a Joe.</p>
  <div id="revList"></div>
  <p id="err2" class="mut" style="text-align:center"></p>
</div>
</main>`);

const TIERS=["common","uncommon","rare","epic","joe"];
const LABEL={common:"Common",uncommon:"Uncommon",rare:"Rare",epic:"Epic",joe:"One in a Joe"};
const PTS={common:10,uncommon:25,rare:50,epic:75,joe:100};
const EMO={common:"⬜",uncommon:"🟩",rare:"🟦",epic:"🟪",joe:"🟨",none:"⬛"};
const TIME=25;
const RANKS=[[0,"Practice Squad"],[150,"Special Teamer"],[300,"Starter"],[420,"Pro Bowler"],[540,"All-Pro"],[640,"Hall of Famer"],[700,"Perfect Drive"]];

const PROMPTS=[
"Name an NFL player","Name an NFL quarterback","Name an NFL running back","Name an NFL wide receiver",
"Name an NFL tight end","Name an NFL offensive lineman","Name an NFL defensive lineman","Name an NFL linebacker",
"Name an NFL cornerback or safety","Name an NFL kicker or punter","Name an NFL head coach",
"Name a player who won NFL MVP","Name a Super Bowl MVP","Name a player who played for the Dallas Cowboys",
"Name a player who played for the Green Bay Packers","Name a player who played for the New York Giants",
"Name a player who played for the New York Jets","Name a player who played for the Philadelphia Eagles",
"Name a player who played for the Chicago Bears","Name a player who played for the Pittsburgh Steelers",
"Name a player who played for the Kansas City Chiefs","Name a player who played for the Raiders",
"Name a Pro Football Hall of Famer","Name an NFL player drafted in the first round","Name an undrafted NFL player",
"Name an NFL player from the 1970s","Name an NFL player from the 1990s","Name an NFL player from the 2010s",
"Name a player who played for 3 or more NFL teams","Name an NFL Offensive Rookie of the Year",
"Name an NFL Defensive Player of the Year","Name a player who played college football at Alabama",
"Name a player who played college football at Ohio State","Name an NFL player who went to a small college",
"Name an NFL stadium (past or present)","Name a former NFL team (relocated or defunct)",
"Name an NFL player with a one-syllable last name","Name an NFL player who also played another pro sport"
];

const $=id=>document.getElementById(id);
const show=(id,on)=>$(id).classList.toggle("hidden",!on);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function tierChip(t){const s=el("span","tier t-"+(t||"none"),t?LABEL[t]:"No points");return s}
function todayKey(){const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function rng(seed){let h=2166136261;for(const c of seed){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}
 return()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
function shuffled(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,"").replace(/\s+/g," ").trim();

let sample=null,S=null,timer=null,endAt=0;
async function getSample(){
 if(sample)return sample;
 try{if(window.claude&&claude.use){const s=await claude.use("sample");if(s){sample=s;return s}}}catch(e){}
 sample={json:async(ins,opts)=>{
  let key=store.get("joe-key","");
  if(!key){key=(window.prompt("Paste your Anthropic API key (console.anthropic.com). It is saved only in this browser.")||"").trim();if(!key)throw new Error("Add your AI key to play: tap the 🔑 link on the home screen.");store.set("joe-key",key)}
  const model=opts&&opts.modelTier==="quick"?"claude-haiku-5-5":"claude-sonnet-5-5";
  let resp;
  try{resp=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":key,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model,max_tokens:2000,messages:[{role:"user",content:ins}]})})}
  catch(e){throw new Error("Couldn't reach the AI. This network may block api.anthropic.com.")}
  if(resp.status===401){store.set("joe-key","");throw new Error("That API key was rejected. Tap 🔑 to enter a new one.")}
  if(!resp.ok)throw new Error("AI error "+resp.status+". Try again.");
  const data=await resp.json();
  const text=(data.content||[]).map(c=>c.text||"").join("");
  const a=text.indexOf("{"),b=text.lastIndexOf("}");
  if(a<0||b<0)throw new Error("AI gave an unreadable answer. Try again.");
  return JSON.parse(text.slice(a,b+1));
 }};
 return sample;
}
$("keyLink").onclick=e=>{e.preventDefault();const k=(window.prompt("Paste your Anthropic API key (saved only in this browser). Leave blank to remove it.")||"").trim();store.set("joe-key",k);$("keyLink").textContent=k?"🔑 AI key saved (tap to change)":"🔑 Add AI key"};
(()=>{const k=store.get("joe-key","");$("keyLink").textContent=k?"🔑 AI key saved (tap to change)":"🔑 Add AI key"})();

async function judge(prompt,answer){
 const ck="joe-j|"+prompt+"|"+norm(answer);const c=store.get(ck,null);if(c)return c;
 const s=await getSample();if(!s)throw new Error("AI judging isn't available in this view.");
 const ins=`You judge an NFL trivia rarity game like Krillion. Prompt: "${prompt}". Player's answer: "${answer}".
First decide if it is a real, valid answer that fits the prompt (accept common misspellings and nicknames of real people/teams; reject made-up or wrong-category answers).
Then rate rarity by how likely a typical group of NFL fans would be to say it:
common = household names and obvious picks (Tom Brady, Patrick Mahomes, Dallas Cowboys)
uncommon = well-known stars or long-time starters most fans recognize
rare = solid pros, role players, or past stars only dedicated fans name
epic = obscure: backups, journeymen, old linemen, deep cuts few fans would think of
joe = One in a Joe: an extremely obscure but real answer almost nobody would ever say
Be consistent and fair. Return ONLY JSON: {"valid":boolean,"tier":"common|uncommon|rare|epic|joe","name":"proper name","note":"one short fun sentence"}`;
 const r=await s.json(ins,{modelTier:"quick"});
 if(r&&typeof r==="object")store.set(ck,r);return r;
}
async function nichestRaw(prompts){
 const out={};const need=[];
 prompts.forEach(p=>need.push(p));
 if(need.length){
  const s=await getSample();if(!s)throw new Error("no sample");
  const ins=`NFL trivia rarity game. For each prompt below, give real answers that would score the very highest rarity: "joe" = One in a Joe (the most obscure legitimate answers imaginable, deep cuts almost nobody would say, give 3) and "epic" (obscure, give 2). Every answer must be a real, verifiable NFL person/team/place that truly fits the prompt; no guessing. Prompts: ${JSON.stringify(need)}.
Return ONLY JSON: {"items":[{"prompt":"<exact prompt>","joe":["..."],"epic":["..."]}]}`;
  const r=await s.json(ins,{modelTier:"default"});
  (r&&r.items||[]).forEach(it=>{if(it&&it.prompt){const v={joe:it.joe||[],epic:it.epic||[]};out[it.prompt]=v}});
 }
 return out;
}

const RUBRIC=`Rarity scale for an NFL trivia game, by how likely a typical group of NFL fans is to say the answer:
common = household names and obvious picks (Tom Brady, Patrick Mahomes, Jim Thorpe for 'played two pro sports')
uncommon = well-known stars or long-time starters most fans recognize
rare = solid pros, role players, or past stars only dedicated fans name
epic = obscure: backups, journeymen, old linemen, deep cuts few fans would think of
joe = One in a Joe: extremely obscure but real, almost nobody would ever say it`;
const RANK=t=>TIERS.indexOf(t);
async function nichest(prompts){
 const out={},need=[];
 prompts.forEach(p=>{const c=store.get("joe-n2|"+p,null);if(c)out[p]=c;else need.push(p)});
 if(need.length){
  const raw=await nichestRaw(need);
  const s=await getSample();
  const cand=[];
  need.forEach(p=>{const v=raw[p];if(!v)return;(v.joe||[]).concat(v.epic||[]).forEach(a=>cand.push({prompt:p,answer:a}))});
  let ver=[];
  try{
   const r=await s.json(RUBRIC+"\nRate each candidate answer for its prompt using this exact scale. Famous or widely known names must be common or uncommon, never epic or joe. Mark valid false if the answer isn't real or doesn't truly fit the prompt. Candidates: "+JSON.stringify(cand)+'\nReturn ONLY JSON: {"items":[{"prompt":"","answer":"","valid":true,"tier":"common|uncommon|rare|epic|joe"}]}',{modelTier:"default"});
   ver=(r&&r.items)||[];
  }catch(e){}
  need.forEach(p=>{
   const v={joe:[],epic:[]};
   ver.filter(x=>x&&x.prompt===p&&x.valid).forEach(x=>{if(x.tier==="joe")v.joe.push(x.answer);else if(x.tier==="epic")v.epic.push(x.answer)});
   out[p]=v;if(ver.length)store.set("joe-n2|"+p,v);
  });
 }
 // never list an answer the judge already placed lower (e.g. the player's own answer)
 const res={};
 prompts.forEach(p=>{const v=out[p]||{joe:[],epic:[]};
  const keep=(list,tier)=>list.filter(a=>{const j=store.get("joe-j|"+p+"|"+norm(a),null);return !(j&&j.valid&&RANK(j.tier)<RANK(tier))});
  res[p]={joe:keep(v.joe,"joe"),epic:keep(v.epic,"epic")}});
 return res;
}
function nichBlock(v){
 const w=el("div");
 if(v.joe&&v.joe.length){const h=el("h4","","One in a Joe answers");const c=el("div","chips");
  v.joe.forEach(a=>{const sp=el("span","",a);sp.style.background="var(--joe)";c.appendChild(sp)});w.appendChild(h);w.appendChild(c)}
 if(v.epic&&v.epic.length){const h=el("h4","","Epic answers");const c=el("div","chips");
  v.epic.forEach(a=>{const sp=el("span","",a);sp.style.background="var(--epic)";c.appendChild(sp)});w.appendChild(h);w.appendChild(c)}
 return w;
}

function pips(){const p=$("pips");p.textContent="";if(S.mode!=="daily"){const t=el("span","mut","Infinite · round "+S.n);p.appendChild(t);return}
 for(let i=0;i<7;i++){const x=el("i",i<S.log.length?"done":i===S.log.length?"cur":"");p.appendChild(x)}}
function ball(){const pct=Math.min(S.score/700,1)*88;$("ball").style.left=pct+"%";$("pts").textContent=S.score+" pts"}
function stopTimer(){if(timer){clearInterval(timer);timer=null}}

function startRound(){
 S.done=false;$("err").textContent="";
 if(S.mode==="infinite"){let p;do{p=PROMPTS[Math.floor(Math.random()*PROMPTS.length)]}while(p===S.prompt&&PROMPTS.length>1);S.prompt=p}
 else S.prompt=S.prompts[S.log.length];
 $("prompt").textContent=S.prompt;$("ans").value="";$("ans").disabled=false;$("bSub").disabled=false;
 show("play",true);show("resBox",false);pips();ball();$("ans").focus();
 endAt=Date.now()+TIME*1000;stopTimer();
 timer=setInterval(()=>{const left=Math.max(0,endAt-Date.now());
  $("secs").textContent=Math.ceil(left/1000);const f=left/(TIME*1000);const b=$("tbar");b.style.width=(f*100)+"%";
  b.style.background=f>.5?"var(--uncommon)":f>.2?"var(--joe)":"#ff6b6b";
  if(left<=0)submit(true)},100);
}

async function submit(auto){
 if(S.done)return;S.done=true;stopTimer();
 const a=$("ans").value.trim();$("ans").disabled=true;$("bSub").disabled=true;
 const prompt=S.prompt;
 let entry;
 if(!a){entry={p:prompt,a:"(no answer)",tier:null,pts:0,note:auto?"Time ran out!":"No answer given."}}
 else{
  $("secs").textContent="…";
  let r;
  try{r=await judge(prompt,a)}
  catch(e){S.done=false;$("err").textContent=(e&&e.message)||"Judging failed, try again.";$("ans").disabled=false;$("bSub").disabled=false;$("secs").textContent="⏸";return}
  const ok=r&&r.valid&&TIERS.includes(r.tier);
  entry={p:prompt,a:(r&&r.name)||a,tier:ok?r.tier:null,pts:ok?PTS[r.tier]:0,note:ok?(r.note||""):"Not a valid answer for this prompt."};
 }
 S.log.push(entry);S.score+=entry.pts;
 if(S.mode==="daily")store.set("joe-d-"+todayKey(),{log:S.log,score:S.score});
 showResult(entry);
}

async function showResult(e){
 show("play",false);show("resBox",true);pips();ball();
 const r=$("result");r.textContent="";
 r.appendChild(tierChip(e.tier));
 r.appendChild(el("div","num",e.pts?"+"+e.pts:"0"));
 r.appendChild(el("div","",e.a));
 r.appendChild(el("div","note",e.note));
 const n=$("nich");n.textContent="";show("nich",false);
 const last=S.mode==="daily"&&S.log.length>=7;
 $("bNext").textContent=last?"See results":"Next prompt";
 show("bEnd",S.mode==="infinite");
 if(S.mode==="infinite"){
  show("nich",true);n.appendChild(el("h4","","Loading the nichest answers…"));
  try{const v=(await nichest([e.p]))[e.p];n.textContent="";if(v)n.appendChild(nichBlock(v));else show("nich",false)}
  catch(x){show("nich",false)}
 }
}

function next(){
 if(S.mode==="daily"&&S.log.length>=7){endGame();return}
 if(S.mode==="infinite")S.n++;
 startRound();
}

async function endGame(){
 stopTimer();show("game",false);show("home",false);show("final",true);
 $("fdate").textContent=S.mode==="daily"?"Daily Drive · "+todayKey():"Infinite run · "+S.log.length+" rounds";
 $("fscore").textContent=S.score;
 let rk=RANKS[0][1];RANKS.forEach(([m,n])=>{if(S.score>=m)rk=n});$("frank").textContent=rk;
 const g=S.log.map(l=>EMO[l.tier||"none"]).join("");
 $("share").textContent="One in a Joe 🏈 "+(S.mode==="daily"?todayKey():"Infinite")+"\n"+g+"\n"+S.score+(S.mode==="daily"?"/700":" pts");
 const list=$("revList");list.textContent="";$("err2").textContent="";
 const cards={};
 S.log.forEach(l=>{const d=el("div","rev");d.appendChild(el("div","p",l.p));
  const y=el("div","you","You: "+l.a+" ");y.appendChild(tierChip(l.tier));if(l.pts)y.appendChild(document.createTextNode("  +"+l.pts));d.appendChild(y);
  const slot=el("div");slot.appendChild(el("div","mut","Finding the nichest answers…"));d.appendChild(slot);cards[l.p+"|"+Math.random()]=[l.p,slot];list.appendChild(d)});
 if(S.mode==="daily"){const sv=store.get("joe-d-"+todayKey(),{});store.set("joe-d-"+todayKey(),{log:S.log,score:S.score,finished:true})}
 try{
  const ps=[...new Set(S.log.map(l=>l.p))];
  const res=await nichest(ps);
  Object.values(cards).forEach(([p,slot])=>{slot.textContent="";const v=res[p];if(v)slot.appendChild(nichBlock(v));else slot.appendChild(el("div","mut","No answers found for this one."))});
 }catch(x){Object.values(cards).forEach(([p,slot])=>{slot.textContent=""});$("err2").textContent="Couldn't load the nichest answers right now."}
}

function startDaily(){
 const key="joe-d-"+todayKey();const sv=store.get(key,null);
 S={mode:"daily",prompts:shuffled(PROMPTS,rng("joe-"+todayKey())).slice(0,7),log:[],score:0};
 if(sv){S.log=sv.log||[];S.score=sv.score||0;if(sv.finished||S.log.length>=7){endGame();return}}
 show("home",false);show("final",false);show("game",true);startRound();
}
function startInfinite(){S={mode:"infinite",log:[],score:0,n:1};show("home",false);show("final",false);show("game",true);startRound()}
function home(){stopTimer();show("game",false);show("final",false);show("home",true);dstat()}
function dstat(){const sv=store.get("joe-d-"+todayKey(),null);
 $("dstat").textContent=sv&&sv.finished?"Today's drive: "+sv.score+"/700. Come back tomorrow!":sv?"Daily in progress: "+sv.log.length+"/7":"A fresh daily drive is ready."}

$("bDaily").onclick=startDaily;$("bInf").onclick=startInfinite;$("bHome").onclick=home;
$("bSub").onclick=()=>submit(false);$("bNext").onclick=next;$("bEnd").onclick=endGame;
$("ans").addEventListener("keydown",e=>{if(e.key==="Enter")submit(false)});
$("bCopy").onclick=async()=>{try{await navigator.clipboard.writeText($("share").textContent);$("bCopy").textContent="Copied!"}catch(e){}};
dstat();

})();
