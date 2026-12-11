const $=id=>document.getElementById(id);
const defaults=[
 {id:1,name:"Elegant Three Piece",price:1250,desc:"আরামদায়ক ও সুন্দর ডিজাইন",image:""},
 {id:2,name:"Premium Kurti",price:850,desc:"নতুন কালেকশন",image:""},
 {id:3,name:"Ladies Handbag",price:990,desc:"স্টাইলিশ দৈনন্দিন ব্যাগ",image:""},
 {id:4,name:"Soft Cotton Dress",price:1450,desc:"সফট ফেব্রিক",image:""}
];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
let products=load("ss_products",defaults), cart=load("ss_cart",[]), settings=load("ss_settings",{name:"Smart Shop BD",whatsapp:"",pin:"1234"});
function save(){localStorage.setItem("ss_products",JSON.stringify(products));localStorage.setItem("ss_cart",JSON.stringify(cart));localStorage.setItem("ss_settings",JSON.stringify(settings))}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function money(n){return Number(n).toLocaleString("en-US")}
function render(){
 $("shopTitle").innerHTML=`${escapeHtml(settings.name)}<small>আপনার অনলাইন শপ</small>`;$("footerShop").textContent=settings.name;
 $("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);let q=$("search").value.toLowerCase();
 let shown=products.filter(p=>(p.name+" "+p.desc).toLowerCase().includes(q));
 $("productGrid").innerHTML=shown.map(p=>`<article class="product">${p.image?`<img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)}" onerror="this.outerHTML='<div class=\\'placeholder\\'>🛍️</div>'">`:`<div class="placeholder">🛍️</div>`}<div class="product-info"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.desc||"")}</p><div class="price">৳${money(p.price)}</div><button onclick="addCart(${p.id})">কার্টে যোগ করুন</button></div></article>`).join("");
 $("emptyState").classList.toggle("hidden",shown.length>0);
 $("year").textContent=new Date().getFullYear();renderCart();
}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function escapeAttr(s=""){return escapeHtml(s)}
window.addCart=id=>{let x=cart.find(x=>x.id===id);x?x.qty++:cart.push({id,qty:1});save();render();toast("কার্টে যোগ হয়েছে")};
function renderCart(){let rows=cart.map(c=>{let p=products.find(p=>p.id===c.id);return p?`<div class="cart-row"><span>${escapeHtml(p.name)} × ${c.qty}<br><small>৳${money(p.price*c.qty)}</small></span><button onclick="changeQty(${p.id},-1)">−</button><button onclick="changeQty(${p.id},1)">+</button></div>`:""}).join("");$("cartItems").innerHTML=rows||"<p>কার্ট খালি।</p>";$("cartTotal").textContent=money(cart.reduce((a,c)=>{let p=products.find(p=>p.id===c.id);return a+(p?p.price*c.qty:0)},0))}
window.changeQty=(id,n)=>{let c=cart.find(x=>x.id===id);if(c){c.qty+=n;if(c.qty<1)cart=cart.filter(x=>x.id!==id)}save();render()};
$("cartOpen").onclick=()=>$("cartDialog").showModal();$("adminOpen").onclick=()=>$("adminDialog").showModal();
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>$ (b.dataset.close).close());
$("search").oninput=render;
$("checkout").onclick=()=>{if(!cart.length)return toast("কার্ট খালি");if(!settings.whatsapp)return toast("Admin থেকে WhatsApp নম্বর সেট করুন");let lines=cart.map(c=>{let p=products.find(p=>p.id===c.id);return p?`${p.name} × ${c.qty} = ৳${p.price*c.qty}`:""}).filter(Boolean);let total=cart.reduce((a,c)=>a+((products.find(p=>p.id===c.id)?.price||0)*c.qty),0);let msg=`আসসালামু আলাইকুম, আমি অর্ডার করতে চাই:\n${lines.join("\n")}\nমোট: ৳${total}\n\nনাম:\nঠিকানা:`;window.open(`https://wa.me/${settings.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`,"_blank")};
$("loginBtn").onclick=()=>{if($("adminPin").value===settings.pin){$("loginArea").classList.add("hidden");$("adminArea").classList.remove("hidden");$("shopNameInput").value=settings.name;$("whatsappInput").value=settings.whatsapp;renderAdmin()}else toast("ভুল PIN")};
function renderAdmin(){$("adminProducts").innerHTML=products.map(p=>`<div class="admin-row"><span>${escapeHtml(p.name)} — ৳${money(p.price)}</span><button onclick="deleteProduct(${p.id})">মুছুন</button></div>`).join("")||"কোনো পণ্য নেই"}
window.deleteProduct=id=>{if(confirm("পণ্যটি মুছে ফেলবেন?")){products=products.filter(p=>p.id!==id);save();render();renderAdmin()}};
$("addProduct").onclick=()=>{let name=$("pName").value.trim(),price=Number($("pPrice").value);if(!name||!Number.isFinite(price)||price<0)return toast("পণ্যের নাম ও সঠিক দাম দিন");products.unshift({id:Date.now(),name,price,desc:$("pDesc").value.trim(),image:$("pImage").value.trim()});["pName","pPrice","pDesc","pImage"].forEach(id=>$(id).value="");save();render();renderAdmin();toast("পণ্য যোগ হয়েছে")};
$("saveSettings").onclick=()=>{settings.name=$("shopNameInput").value.trim()||"Smart Shop BD";settings.whatsapp=$("whatsappInput").value.trim();if($("newPinInput").value){if($("newPinInput").value.length<4)return toast("PIN কমপক্ষে ৪ অক্ষরের হতে হবে");settings.pin=$("newPinInput").value;$("newPinInput").value=""}save();render();toast("সেটিংস সংরক্ষিত")};
$("exportData").onclick=()=>{let blob=new Blob([JSON.stringify({products,settings},null,2)],{type:"application/json"});let a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="smart-shop-backup.json";a.click();URL.revokeObjectURL(a.href)};
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();