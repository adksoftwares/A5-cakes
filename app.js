const DEFAULT_CAKES=[
{id:"floral-blush",name:"Blush Garden Cake",category:"Birthday",description:"Soft buttercream, delicate florals and a romantic finish.",image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85",tag:"Customer favourite"},
{id:"classic-wedding",name:"The Classic Wedding",category:"Wedding",description:"An elegant centrepiece for a day you’ll remember forever.",image:"https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=85",tag:"Wedding"},
{id:"pastel-baby",name:"Little Wonder",category:"Baby Shower",description:"Gentle pastel details for a beautiful new beginning.",image:"https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=85",tag:"Baby shower"},
{id:"chocolate-dream",name:"Chocolate Dream",category:"Birthday",description:"A rich, joyful design for chocolate lovers.",image:"https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&w=900&q=85",tag:"Chocolate"},
{id:"golden-celebration",name:"Golden Celebration",category:"Anniversary",description:"A little sparkle for a milestone worth celebrating.",image:"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=85",tag:"Special moments"},
{id:"pink-whimsy",name:"Pink Whimsy",category:"Kids",description:"Playful colours and sweet details for their big day.",image:"https://images.unsplash.com/photo-1562777717-dc6984f65a63?auto=format&fit=crop&w=900&q=85",tag:"Made with love"}
];
const STORE_KEY="a5cakes_settings_v1";
// Set the verified A5 Cakes WhatsApp number here in international format, digits only.
const BUSINESS_WHATSAPP="";
const readStore=()=>{try{return JSON.parse(localStorage.getItem(STORE_KEY))||{}}catch{return {}}};
const settings=readStore();
let cakes=Array.isArray(settings.cakes)&&settings.cakes.length?settings.cakes:DEFAULT_CAKES;
let activeCategory="All";
const grid=document.getElementById("cakeGrid"),filters=document.getElementById("categoryFilters"),toast=document.getElementById("toast");
function notify(message){toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200)}
function waLink(message){const number=(BUSINESS_WHATSAPP||readStore().whatsapp||"").replace(/[^0-9]/g,"");if(!number){notify("WhatsApp number is not set yet. Please contact A5 Cakes through social media.");return}window.open("https://wa.me/"+number+"?text="+encodeURIComponent(message),"_blank","noopener")}
function renderFilters(){const cats=["All",...new Set(cakes.map(c=>c.category).filter(Boolean))];filters.innerHTML=cats.map(c=>'<button class="filter-btn '+(c===activeCategory?"active":"")+'" data-category="'+escapeHtml(c)+'">'+escapeHtml(c)+'</button>').join("");filters.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderFilters();renderCakes()}))}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderCakes(){const list=activeCategory==="All"?cakes:cakes.filter(c=>c.category===activeCategory);if(!list.length){grid.innerHTML='<div class="empty-state">No cakes in this category just yet. Ask us for a custom design. ♡</div>';return}grid.innerHTML=list.map(c=>'<article class="cake-card"><div class="cake-image"><img loading="lazy" src="'+escapeHtml(c.image)+'" alt="'+escapeHtml(c.name)+'"><span class="cake-tag">'+escapeHtml(c.tag||c.category)+'</span></div><div class="cake-info"><h3>'+escapeHtml(c.name)+'</h3><p>'+escapeHtml(c.description||"A special cake made with love.")+'</p><div class="cake-order"><span>'+escapeHtml(c.category||"Custom cake")+'</span><button type="button" data-order="'+escapeHtml(c.id)+'">Enquire about this cake ↗</button></div></div></article>').join("");grid.querySelectorAll("[data-order]").forEach(b=>b.addEventListener("click",()=>{const c=cakes.find(x=>x.id===b.dataset.order);if(!c)return;const message="Hello A5 Cakes! 🎂

I’m interested in this cake design:
Cake: "+c.name+"
Occasion: "+c.category+"

Please let me know the available sizes, flavours and price.

Thank you! ❤️";waLink(message)}))}
document.getElementById("customOrderForm").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f),get=k=>(d.get(k)||"").toString().trim();const message=["Hello A5 Cakes! 🎂","CUSTOM CAKE REQUEST","", "Name: "+get("name"),"Contact number: "+get("phone"),"Occasion: "+get("occasion"),"Required date: "+get("date"),"Servings: "+(get("servings")||"Not specified"),"Quantity: "+get("quantity"),"Flavour: "+(get("flavour")||"Open to suggestions"),"Preferred colours: "+(get("colours")||"Open to suggestions"),"Cake idea / requirements: "+get("details"),"","Please let me know the design options, availability and quotation.","Thank you! ❤️"].join("
");const file=f.elements.reference.files[0];if(file)notify("Your WhatsApp message is ready. Please attach your inspiration photo in the chat before sending.");waLink(message)});
document.getElementById("generalWhatsapp").addEventListener("click",e=>{e.preventDefault();waLink("Hello A5 Cakes! ❤️ I would love to enquire about a custom cake. Please get in touch.")});
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();renderFilters();renderCakes();