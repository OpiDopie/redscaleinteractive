const $=s=>document.querySelector(s),esc=t=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const paras=t=>String(t||"").split(/\n\s*\n/).map(p=>`<p>${esc(p)}</p>`).join("");
const fmt=d=>new Date(d+"T00:00").toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
const L={discord:"Discord",steam:"Steam",youtube:"YouTube",instagram:"Instagram",tiktok:"TikTok",x:"X (Twitter)"};
let C,cat="All";
fetch("content.json?v="+Date.now()).then(r=>r.json()).then(d=>{C=d;init()}).catch(()=>{$("#intro").textContent="Content couldn’t load. If you opened this file directly, publish it or run a local web server."});
function init(){
 const s=C.site;document.title=s.name;$("#brandName").textContent=s.name;$("#tagline").textContent=s.tagline;$("#intro").textContent=s.intro;$("#yr").textContent=new Date().getFullYear();
 document.querySelectorAll("[data-social]").forEach(a=>{const u=s.socials[a.dataset.social];if(u){a.href=u;a.target="_blank";a.rel="noopener"}});
 $("#socials").innerHTML=Object.entries(s.socials).filter(([,u])=>u).map(([k,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${L[k]}</a></li>`).join("")||`<li class="empty">Social links coming soon.</li>`;
 $("#gameList").innerHTML=C.games.map(g=>`<a class="game" href="#" data-game="${esc(g.id)}"><div class="art" style="${g.art?`background-image:url('${esc(g.art)}')`:""}">${g.art?"":esc(g.title)}</div><h3>${esc(g.title)}</h3><p>${esc(g.status)}. ${esc(g.blurb)}</p></a>`).join("");
 $("#aboutText").innerHTML=paras(C.about.text);
 $("#team").innerHTML=C.about.team.map(t=>`<li><b>${esc(t.name)}</b><span>${esc(t.role)}</span></li>`).join("");
 $("#cats").innerHTML=["All",...C.categories].map(c=>`<button aria-pressed="${c==="All"}">${esc(c)}</button>`).join("");
 drawPosts();
}
function drawPosts(){const q=$("#q").value.toLowerCase();
 const l=[...C.posts].sort((a,b)=>b.date.localeCompare(a.date)).filter(p=>(cat==="All"||p.cat===cat)&&(p.title+p.excerpt+p.body).toLowerCase().includes(q));
 $("#posts").innerHTML=l.map(p=>`<article class="post" tabindex="0" role="button" data-post="${esc(p.id)}"><time>${fmt(p.date)}</time><div><span class="cat">${esc(p.cat)}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p>${p.image?`<img src="${esc(p.image)}" alt="" loading="lazy">`:""}</div></article>`).join("")||`<p class="empty">No posts match. Try another category or search.</p>`}
function open(h){$("#dlgBody").innerHTML=h;$("#dlg").showModal()}
document.addEventListener("click",e=>{
 const g=e.target.closest("[data-game]"),p=e.target.closest("[data-post]");
 if(g){e.preventDefault();const x=C.games.find(i=>i.id===g.dataset.game),w=C.site.wishlist;
  open(`<h2>${esc(x.title)}</h2><p>${esc(x.status)}</p>${x.art?`<img src="${esc(x.art)}" alt="">`:""}<div class="prose">${paras(x.description)}</div><p><b>Platforms:</b> ${esc(x.platforms)}<br><b>Release:</b> ${esc(x.release)}</p><ul>${(x.features||[]).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>${w?`<a class="btn" href="${esc(w)}" target="_blank" rel="noopener">Wishlist on Steam</a>`:""}`)}
 if(p){const x=C.posts.find(i=>i.id===p.dataset.post);open(`<p class="cat" style="color:var(--red);margin:0">${esc(x.cat)}</p><h2>${esc(x.title)}</h2><time class="empty">${fmt(x.date)}</time>${x.image?`<img src="${esc(x.image)}" alt="">`:""}<div class="prose">${paras(x.body||x.excerpt)}</div>`)}
 const c=e.target.closest("#cats button");if(c){cat=c.textContent;document.querySelectorAll("#cats button").forEach(b=>b.setAttribute("aria-pressed",b===c));drawPosts()}
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset.post)e.target.click()});
$("#q").addEventListener("input",()=>C&&drawPosts());
const nav=$("#nav"),bg=$("#burger"),mn=$("#menu");
const sc=()=>nav.classList.toggle("solid",scrollY>40);sc();addEventListener("scroll",sc,{passive:true});
bg.onclick=()=>bg.setAttribute("aria-expanded",mn.classList.toggle("open"));
mn.onclick=e=>{if(e.target.tagName==="A"){mn.classList.remove("open");bg.setAttribute("aria-expanded","false")}};
$("#form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target),to=C?.site.email||"";
 location.href=`mailto:${to}?subject=${encodeURIComponent("["+d.get("type")+"] "+d.get("subject"))}&body=${encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\n\n${d.get("message")}`)}`;
 $("#formNote").textContent="Opening your email app. If nothing opens, write to "+to+"."});
