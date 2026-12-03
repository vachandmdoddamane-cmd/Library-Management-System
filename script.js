const defaultBooks = [
 {id:1,title:"The Design of Everyday Things",author:"Don Norman",category:"Technology",tag:"DESIGN",cover:"cover-a",access:"Open access",display:"DESIGN"},
 {id:2,title:"The Alchemist",author:"Paulo Coelho",category:"Literature",tag:"FICTION",cover:"cover-b",access:"Read online",display:"THE<br>ALCHEMIST"},
 {id:3,title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",tag:"SCIENCE",cover:"cover-c",access:"Open access",display:"A BRIEF<br>HISTORY<br>OF TIME"},
 {id:4,title:"Atomic Habits",author:"James Clear",category:"Self-growth",tag:"GROWTH",cover:"cover-d",access:"Read online",display:"ATOMIC<br>HABITS"},
 {id:5,title:"The Little Prince",author:"Antoine de Saint-Exupéry",category:"Literature",tag:"CLASSIC",cover:"cover-e",access:"Open access",display:"THE LITTLE<br>PRINCE"},
 {id:6,title:"Clean Code",author:"Robert C. Martin",category:"Technology",tag:"COMPUTING",cover:"cover-f",access:"Read online",display:"CLEAN<br>CODE"}
];
const sampleExchange = [
 {title:"Introduction to Algorithms",author:"Thomas H. Cormen",area:"Campus community",condition:"Very good",cover:"c2"},
 {title:"Wings of Fire",author:"A. P. J. Abdul Kalam",area:"Bengaluru",condition:"Good",cover:"c3"},
 {title:"The Psychology of Money",author:"Morgan Housel",area:"Campus community",condition:"Very good",cover:""}
];
const $ = s => document.querySelector(s);
const userBooks = JSON.parse(localStorage.getItem("openshelf-books") || "[]");
let category = "All";
function renderLibrary(){
 const q=$("#searchInput").value.toLowerCase();
 const books=[...userBooks.map(b=>({...b,cover:"cover-e",tag:"COMMUNITY",display:b.title.toUpperCase()})),...defaultBooks];
 const filtered=books.filter(b=>(category==="All"||b.category===category)&&`${b.title} ${b.author} ${b.category}`.toLowerCase().includes(q));
 $("#libraryGrid").innerHTML=filtered.length?filtered.map(b=>`<article class="book-card"><div class="cover ${b.cover}"><span>${b.display}</span><small>OPENSHELF COLLECTION</small></div><div class="card-meta"><span>${b.tag||b.category}</span><span>✦ Curated</span></div><h3>${escapeHTML(b.title)}</h3><p>by ${escapeHTML(b.author)}</p><div class="card-bottom"><span>${b.access||"Community listing"}</span><button class="small-action" data-read="${b.id}">View details ↗</button></div></article>`).join(""):'<div class="empty-state">No books found. Try another search or category.</div>';
 $("#bookCount").textContent=String(books.length).padStart(2,"0");
}
function renderExchange(){
 const saved=JSON.parse(localStorage.getItem("openshelf-exchange")||"[]");
 const all=[...saved,...sampleExchange];
 $("#exchangeGrid").innerHTML=all.map((b,i)=>`<article class="exchange-card-item"><div class="mini-cover ${b.cover||"c1"}">${b.cover==="c2"?"ALGO":b.cover==="c3"?"WINGS":"BOOK"}</div><div><h3>${escapeHTML(b.title)}</h3><p>by ${escapeHTML(b.author)}<br>${escapeHTML(b.area||"Community")} · ${escapeHTML(b.condition||"Good")}</p><span class="availability">● Available to request</span><button class="request-btn" data-request="${i}">Request this book →</button></div></article>`).join("");
}
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function openForm(){$("#bookDialog").showModal();}
["#listBookTop","#listBookHero","#listBookBottom"].forEach(s=>$(s).addEventListener("click",openForm));
$("#bookForm").addEventListener("submit",e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const book={...data,id:Date.now(),tag:"COMMUNITY",display:data.title.toUpperCase()};
 userBooks.unshift(book);localStorage.setItem("openshelf-books",JSON.stringify(userBooks));
 const exchange=JSON.parse(localStorage.getItem("openshelf-exchange")||"[]");
 exchange.unshift({...data,area:data.area||"Community",cover:""});localStorage.setItem("openshelf-exchange",JSON.stringify(exchange));
 e.currentTarget.reset();$("#bookDialog").close();renderLibrary();renderExchange();toast("Your book has been added to the community!");
});
$("#searchInput").addEventListener("input",renderLibrary);
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderLibrary();});
$("#exchangeGrid").addEventListener("click",e=>{const b=e.target.closest("[data-request]");if(b)toast("Demo request noted! Add a backend to contact the book owner.");});
$("#libraryGrid").addEventListener("click",e=>{const b=e.target.closest("[data-read]");if(b)toast("Demo catalogue item. Add a verified reading URL to enable access.");});
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").addEventListener("click",e=>{if(e.target.tagName==="A")$("#nav").classList.remove("open");});
renderLibrary();renderExchange();
