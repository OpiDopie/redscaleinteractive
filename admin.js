const $=s=>document.querySelector(s),esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let D,sha,cfg=JSON.parse(localStorage.getItem("rs_gh")||"{}"),tab="Site",dirty=false;
const SOC=["discord","steam","youtube","instagram","tiktok","x"],TABS=["Site","About","Games","Devlogs"];
$("#repo").value=cfg.repo||"";$("#branch").value=cfg.branch||"main";$("#token").value=cfg.token||"";
const b64=s=>btoa(unescape(encodeURIComponent(s))),unb64=s=>decodeURIComponent(escape(atob(s.replace(/\n/g,""))));
const say=(m,id="#status")=>$(id).textContent=m;
async function gh(path,opt={}){const r=await fetch(`https://api.github.com/repos/${cfg.repo}/contents/${path}`+(opt.method?"":`?ref=${cfg.branch}&t=${Date.now()}`),{...opt,headers:{Authorization:"Bearer "+cfg.token,Accept:"application/vnd.github+json"}});
 const j=await r.json();if(!r.ok)throw new Error(j.message||r.status);return j}
async function load(){const j=await gh("content.json");sha=j.sha;D=JSON.parse(unb64(j.content))}
$("#connect").onclick=async()=>{cfg={repo:$("#repo").value.trim(),branch:$("#branch").value.trim()||"main",token:$("#token").value.trim()};
 say("Connecting…","#loginNote");try{await load();localStorage.setItem("rs_gh",JSON.stringify(cfg));$("#login").hidden=true;$("#editor").hidden=false;draw()}catch(e){say("Couldn’t connect: "+e.message+". Check the repo name, branch and token permissions.","#loginNote")}};
$("#logout").onclick=()=>{localStorage.removeItem("rs_gh");location.reload()};
$("#backup").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(D,null,2)],{type:"application/json"}));a.download="content-backup.json";a.click()};
$("#save").onclick=async()=>{say("Saving…");try{const j=await gh("content.json",{method:"PUT",body:JSON.stringify({message:"Update site content via admin",content:b64(JSON.stringify(D,null,2)+"\n"),sha,branch:cfg.branch})});
 sha=j.content.sha;dirty=false;say("Saved. The live site updates in about a minute.")}catch(e){say("Save failed: "+e.message+". If the file changed elsewhere, reload this page.")}};
addEventListener("beforeunload",e=>{if(dirty){e.preventDefault();e.returnValue=""}});
const get=(o,p)=>p.split(".").reduce((a,k)=>a?.[k],o);
function set(p,v){const k=p.split("."),l=k.pop();k.reduce((a,x)=>a[x],D)[l]=v;dirty=true;say("Unsaved changes")}
const F=(label,p,o={})=>{const v=get(D,p),val=o.lines?(v||[]).join("\n"):v;
 const inp=o.area?`<textarea rows="${o.area}" data-p="${p}" ${o.lines?'data-l="1"':""}>${esc(val)}</textarea>`:o.sel?`<select data-p="${p}">${o.sel.map(s=>`<option ${s===v?"selected":""}>${esc(s)}</option>`).join("")}</select>`:`<input type="${o.type||"text"}" data-p="${p}" value="${esc(val)}">`;
 return `<label>${label}${o.img?`<div class="imgf">${inp}<label class="mini" style="display:inline-block;font-weight:400">Upload<input type="file" accept="image/*" data-up="${p}" hidden></label></div>`:inp}</label>`};
function draw(){$("#tabs").innerHTML=TABS.map(t=>`<button aria-pressed="${t===tab}" data-tab="${t}">${t}</button>`).join("");
 let h="";
 if(tab==="Site")h=`<div class="box">${F("Studio name","site.name")}${F("Tagline","site.tagline")}${F("Intro text","site.intro",{area:3})}${F("Contact email","site.email")}${F("Steam wishlist URL","site.wishlist")}</div><div class="box"><b>Social links</b><p class="h">Leave blank to hide a link.</p>${SOC.map(s=>F(s,"site.socials."+s)).join("")}</div>`;
 if(tab==="About")h=`<div class="box">${F("About text (blank line = new paragraph)","about.text",{area:8})}</div><b>Team</b>${D.about.team.map((t,i)=>`<div class="box g2">${F("Name",`about.team.${i}.name`)}${F("Role",`about.team.${i}.role`)}<button class="mini" data-del="about.team.${i}">Remove</button></div>`).join("")}<button class="mini" data-add="about.team">Add team member</button>`;
 if(tab==="Games")h=D.games.map((g,i)=>`<div class="box"><b>${esc(g.title||"New game")}</b>${F("Title",`games.${i}.title`)}${F("ID (letters and dashes, unique)",`games.${i}.id`)}<div class="g2">${F("Status",`games.${i}.status`)}${F("Release info",`games.${i}.release`)}</div>${F("Short blurb",`games.${i}.blurb`)}${F("Description",`games.${i}.description`,{area:4})}${F("Platforms",`games.${i}.platforms`)}${F("Features (one per line)",`games.${i}.features`,{area:3,lines:1})}${F("Cover image path or URL",`games.${i}.art`,{img:1})}<button class="mini danger" data-del="games.${i}">Delete game</button></div>`).join("")+`<button class="mini" data-add="games">Add game</button>`;
 if(tab==="Devlogs")h=`<button class="btn" data-add="posts">New post</button><div style="height:1rem"></div>`+D.posts.map((p,i)=>`<div class="box"><b>${esc(p.title||"New post")}</b>${F("Title",`posts.${i}.title`)}<div class="g2">${F("Date",`posts.${i}.date`,{type:"date"})}${F("Category",`posts.${i}.cat`,{sel:D.categories})}</div>${F("Excerpt",`posts.${i}.excerpt`,{area:2})}${F("Full article (blank line = new paragraph)",`posts.${i}.body`,{area:8})}${F("Image path or URL",`posts.${i}.image`,{img:1})}<button class="mini danger" data-del="posts.${i}">Delete post</button></div>`).join("");
 $("#panel").innerHTML=h}
const blank={"about.team":()=>({name:"",role:""}),games:()=>({id:"game-"+Date.now(),title:"",status:"In development",blurb:"",description:"",platforms:"",release:"To be announced",features:[],art:""}),posts:()=>({id:"post-"+Date.now(),date:new Date().toISOString().slice(0,10),cat:D.categories[0],title:"",excerpt:"",body:"",image:""})};
document.addEventListener("click",e=>{const t=e.target;
 if(t.dataset.tab){tab=t.dataset.tab;draw()}
 if(t.dataset.add){get(D,t.dataset.add)[t.dataset.add==="posts"?"unshift":"push"](blank[t.dataset.add]());dirty=true;draw()}
 if(t.dataset.del&&confirm("Delete this? You can still reload before saving to undo.")){const k=t.dataset.del.split("."),i=+k.pop();get(D,k.join(".")).splice(i,1);dirty=true;draw()}});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.p)set(t.dataset.p,t.dataset.l?t.value.split("\n").map(s=>s.trim()).filter(Boolean):t.value)});
document.addEventListener("change",async e=>{const t=e.target;if(!t.dataset.up||!t.files[0])return;const f=t.files[0];
 if(f.size>5e6)return say("Image is over 5 MB. Please resize it first.");
 say("Uploading image…");const buf=new Uint8Array(await f.arrayBuffer());let s="";buf.forEach(c=>s+=String.fromCharCode(c));
 const path="assets/uploads/"+Date.now()+"-"+f.name.replace(/[^\w.-]/g,"_");
 try{await gh(path,{method:"PUT",body:JSON.stringify({message:"Upload image via admin",content:btoa(s),branch:cfg.branch})});set(t.dataset.up,path);draw();say("Image uploaded. Remember to save.")}catch(x){say("Upload failed: "+x.message)}});
if(cfg.token&&cfg.repo)$("#connect").click();
