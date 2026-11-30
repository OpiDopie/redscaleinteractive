/* ===== EDIT YOUR CONTENT HERE ===== */
const SITE = {
  contactEmail: "hello@example.com", // TODO: your real email
  socials: { // TODO: paste real URLs; empty ones are hidden
    discord:"", steam:"", youtube:"", instagram:"", tiktok:"", x:""
  },
  steamWishlist: "", // TODO: Steam page URL when available
  team: [ // TODO: real names and roles
    {name:"Cousin One", role:"Role, e.g. Programming and design"},
    {name:"Cousin Two", role:"Role, e.g. Art and design"}
  ],
  games: [
    {id:"one-more-delivery", title:"One More Delivery", status:"In development",
     blurb:"Co-op elevator deliveries in an infinitely tall building.",
     description:"A cooperative game where players operate an elevator inside an infinitely tall building, completing unpredictable deliveries across increasingly strange and dangerous floors.",
     platforms:"PC (Steam)", release:"To be announced",
     features:["Cooperative elevator operation","Unpredictable deliveries","Increasingly strange and dangerous floors"]}
  ],
  categories:["Development Updates","Announcements","Behind the Scenes","Patch Notes","Community Updates"],
  posts: [ // TODO: replace sample posts. Newest first.
    {date:"2026-01-01", cat:"Announcements", title:"Sample post: welcome to RedScale", excerpt:"Replace this with your first announcement."},
    {date:"2026-01-02", cat:"Development Updates", title:"Sample post: building the elevator", excerpt:"Replace this with a real development update."}
  ]
};
/* ===== SITE CODE ===== */
const $=(s,r=document)=>r.querySelector(s), esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const labels={discord:"Discord",steam:"Steam",youtube:"YouTube",instagram:"Instagram",tiktok:"TikTok",x:"X (Twitter)"};
const fmt=d=>new Date(d+"T00:00").toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});

document.querySelectorAll("[data-social]").forEach(a=>{const u=SITE.socials[a.dataset.social];if(u){a.href=u;a.target="_blank";a.rel="noopener"}else a.href="#community"});
const wl=$("#wishlist");SITE.steamWishlist?(wl.href=SITE.steamWishlist,wl.target="_blank",wl.rel="noopener"):wl.style.display="none";
$("#yr").textContent=new Date().getFullYear();

$("#gameList").innerHTML=SITE.games.map(g=>`<article class="game"><p class="status">${esc(g.status)}</p><h4>${esc(g.title)}</h4><p>${esc(g.blurb)}</p><p><a href="#" data-game="${g.id}">View game</a></p></article>`).join("");
$("#team").innerHTML=SITE.team.map(t=>`<li>${esc(t.name)}<span>${esc(t.role)}</span></li>`).join("");
$("#socials").innerHTML=Object.entries(SITE.socials).filter(([,u])=>u).map(([k,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${labels[k]}</a></li>`).join("")||`<li class="empty">Social links coming soon. Add them in script.js.</li>`;

const dlg=$("#gameDlg");
document.addEventListener("click",e=>{const a=e.target.closest("[data-game]");if(!a)return;e.preventDefault();
 const g=SITE.games.find(x=>x.id===a.dataset.game);
 $("#gameBody").innerHTML=`<p class="status">${esc(g.status)}</p><h2>${esc(g.title)}</h2><p>${esc(g.description)}</p><p><b>Platforms:</b> ${esc(g.platforms)}<br><b>Release:</b> ${esc(g.release)}</p><ul>${g.features.map(f=>`<li>${esc(f)}</li>`).join("")}</ul>`;
 dlg.showModal()});

let cat="All";
function drawPosts(){const q=$("#q").value.toLowerCase();
 const list=SITE.posts.filter(p=>(cat==="All"||p.cat===cat)&&(p.title+p.excerpt).toLowerCase().includes(q));
 $("#posts").innerHTML=list.map(p=>`<article class="post"><div class="thumb"></div><div><p class="meta">${fmt(p.date)} · ${esc(p.cat)}</p><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></div></article>`).join("")||`<p class="empty">No posts match. Try another category or search term.</p>`}
$("#cats").innerHTML=["All",...SITE.categories].map(c=>`<button aria-pressed="${c==="All"}">${c}</button>`).join("");
$("#cats").addEventListener("click",e=>{if(e.target.tagName!=="BUTTON")return;cat=e.target.textContent;
 document.querySelectorAll("#cats button").forEach(b=>b.setAttribute("aria-pressed",b===e.target));drawPosts()});
$("#q").addEventListener("input",drawPosts);drawPosts();

const nav=$("#nav"),burger=$("#burger"),menu=$("#menu");
const onScroll=()=>nav.classList.toggle("solid",scrollY>40);onScroll();addEventListener("scroll",onScroll,{passive:true});
burger.onclick=()=>burger.setAttribute("aria-expanded",menu.classList.toggle("open"));
menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded","false")}});

const fn=$("#floorNum"),io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)fn.textContent=e.target.dataset.floor}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("[data-floor]").forEach(s=>io.observe(s));

$("#form").addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);
 const body=`Name: ${d.get("name")}\nEmail: ${d.get("email")}\nType: ${d.get("type")}\n\n${d.get("message")}`;
 location.href=`mailto:${SITE.contactEmail}?subject=${encodeURIComponent("["+d.get("type")+"] "+d.get("subject"))}&body=${encodeURIComponent(body)}`;
 $("#formNote").textContent="Opening your email app. If nothing opens, write to "+SITE.contactEmail+"."});
