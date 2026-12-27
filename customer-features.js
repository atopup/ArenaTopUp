import {getApps,getApp,initializeApp} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {getAuth,onAuthStateChanged,updateProfile} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {getFirestore,doc,getDoc,setDoc,collection,query,where,orderBy,limit,getDocs,onSnapshot,addDoc,updateDoc,serverTimestamp} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
const cfg={apiKey:"AIzaSyDBMEwuXyyr3eiz1sL99oh-4sZDI8Sf5ck",authDomain:"arenatopup09.firebaseapp.com",projectId:"arenatopup09",storageBucket:"arenatopup09.firebasestorage.app",messagingSenderId:"26967872918",appId:"1:26967872918:web:da333cb50f309922b579b7"};
const app=getApps().length?getApp():initializeApp(cfg),auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const css=document.createElement("style");css.textContent=".hub{margin:22px auto;padding:18px;background:linear-gradient(145deg,#1b1a16,#121212);border:1px solid #59451e;border-radius:16px;max-width:1080px}.hub h2,.hub h3{color:#f5c542}.hubgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px}.hubcard{padding:14px;border:1px solid #59451e;background:#171717;border-radius:12px;margin:12px 0}.hubcard strong{display:block;color:#f5c542;font-size:24px}.hub input,.hub textarea{width:100%;margin:6px 0;padding:12px;background:#1c1a15;border:1px solid #5a4a25;border-radius:9px;color:white;font:inherit}.hub button,.fav-btn{background:linear-gradient(135deg,#f8d66d,#c18a13);color:#17130a;border:0;border-radius:9px;padding:8px 12px;font:700 14px Tajawal;cursor:pointer}.hubline{padding:10px 0;border-bottom:1px solid #403821}.hubmuted{color:#9caec2;font-size:13px}.fav-btn{margin:6px 4px}";
document.head.appendChild(css);
const section=document.createElement("section");section.id="customerHub";section.className="hub";section.innerHTML='<h2>👤 حسابي ومزايا العميل</h2><div class="hubcard"><h3>📦 تتبع حالة الطلبات</h3><div id="hubOrderTimeline">سجّل الدخول لعرض حالة طلباتك.</div></div><div class="hubgrid"><div class="hubcard">نقاط الولاء<strong id="hubPoints">0</strong><span class="hubmuted">تُضاف بعد اعتماد الدفع</span><div id="hubPointsHistory" class="hubmuted"></div></div><div class="hubcard">الإشعارات<strong id="hubUnread">0</strong><span class="hubmuted">تحديثات حسابك</span></div><div class="hubcard">المفضلة<strong id="hubFavCount">0</strong><span class="hubmuted">باقاتك المحفوظة</span></div></div><div class="hubcard"><h3>الملف الشخصي</h3><input id="hubName" maxlength="80" placeholder="اسم العميل"><button id="hubSaveName">حفظ الاسم</button><p class="hubmuted" id="hubProfileMsg"></p></div><div class="hubcard"><h3>⭐ الباقات المفضلة</h3><div id="hubFavorites">سجّل الدخول لحفظ المفضلة.</div></div><div class="hubcard"><h3>🔔 الإشعارات</h3><div id="hubNotifications">لا توجد إشعارات بعد.</div></div><div class="hubcard" id="support"><h3>💬 مركز الدعم</h3><p class="hubmuted">أرسل استفسارك، وسيظهر رد الإدارة هنا.</p><input id="hubSubject" maxlength="100" placeholder="عنوان الاستفسار"><textarea id="hubMessage" maxlength="1000" rows="4" placeholder="اكتب رسالتك"></textarea><button id="hubSendTicket">إرسال إلى الدعم</button><p id="hubTicketMsg" class="hubmuted"></p><div id="hubTickets"></div></div>';
document.querySelector("main")?.appendChild(section);
let user=null,profile={favorites:[]},stopNotifs=null,stopProfile=null,stopUserOrders=null;
const say=(id,msg)=>{const e=$(id);if(e)e.textContent=msg};
async function loadFavorites(){const ids=Array.isArray(profile.favorites)?profile.favorites:[];say("hubFavCount",String(ids.length));if(!ids.length){$("hubFavorites").textContent="لا توجد باقات محفوظة بعد. اضغط ☆ بجانب أي باقة.";return}const docs=await Promise.all(ids.slice(0,100).map(id=>getDoc(doc(db,"products",id)).catch(()=>null)));$("hubFavorites").innerHTML=docs.filter(d=>d&&d.exists()).map(d=>{const p=d.data();return '<div class="hubline"><b>'+esc(p.name)+'</b> <button data-cartfav="'+esc(p.name)+'">إضافة للسلة</button> <button data-unfav="'+esc(d.id)+'">إزالة</button></div>'}).join("")||"لا توجد باقات متاحة."; $("hubFavorites").querySelectorAll("[data-unfav]").forEach(b=>b.onclick=()=>toggleFav(b.dataset.unfav));$("hubFavorites").querySelectorAll("[data-cartfav]").forEach(b=>b.onclick=()=>{const card=Array.from(document.querySelectorAll("#products .product")).find(c=>c.querySelector("b")?.textContent?.trim()===b.dataset.cartfav);card?.querySelector("button[data-index]")?.click()})}
async function toggleFav(id){if(!user){say("hubProfileMsg","سجّل الدخول أولاً لحفظ المفضلة.");return}const a=Array.isArray(profile.favorites)?profile.favorites.slice():[];profile.favorites=a.includes(id)?a.filter(x=>x!==id):a.concat(id);await setDoc(doc(db,"userProfiles",user.uid),{favorites:profile.favorites,updatedAt:serverTimestamp()},{merge:true});await loadFavorites()}
async function loadTickets(){if(!user)return;const s=await getDocs(query(collection(db,"supportTickets"),where("userId","==",user.uid),limit(20)));$("hubTickets").innerHTML=s.empty?"":'<h4>طلبات الدعم السابقة</h4>'+s.docs.map(d=>{const t=d.data();return '<div class="hubline"><b>'+esc(t.subject)+'</b> — '+esc(t.status==="closed"?"مغلق":t.status==="answered"?"تم الرد":"قيد المتابعة")+(t.reply?'<p>'+esc(t.reply)+'</p>':"")+'</div>'}).join("")}
async function activate(u){user=u;if(stopNotifs){stopNotifs();stopNotifs=null}if(stopProfile){stopProfile();stopProfile=null}if(stopUserOrders){stopUserOrders();stopUserOrders=null}if(!u){profile={favorites:[]};say("hubPoints","0");say("hubUnread","0");say("hubFavCount","0");$("hubOrderTimeline").textContent="سجّل الدخول لعرض طلباتك.";$("hubFavorites").textContent="سجّل الدخول لحفظ المفضلة."; $("hubNotifications").textContent="سجّل الدخول لعرض الإشعارات.";$("hubTickets").innerHTML="";return}const ref=doc(db,"userProfiles",u.uid),snap=await getDoc(ref);profile=snap.exists()?snap.data():{favorites:[],points:0};if(!snap.exists())await setDoc(ref,{name:u.displayName||"",favorites:[],points:0,createdAt:serverTimestamp()});$("hubName").value=profile.name||u.displayName||"";say("hubPoints",String(profile.points||0));const ledger=await getDocs(query(collection(db,"loyaltyLedger"),where("userId","==",u.uid),limit(20)));$("hubPointsHistory").innerHTML=ledger.empty?"لا توجد نقاط مسجلة بعد.":ledger.docs.map(d=>d.data()).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0)).map(x=>"<div>+"+Number(x.points||0)+" نقطة — طلب #"+esc(x.orderId)+"</div>").join("");stopProfile=onSnapshot(ref,snap=>{if(snap.exists()){profile=snap.data();say("hubPoints",String(profile.points||0));loadFavorites().catch(()=>{})}});stopUserOrders=onSnapshot(query(collection(db,"orders"),where("userId","==",u.uid),limit(20)),snap=>{const rows=snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));$("hubOrderTimeline").innerHTML=rows.length?rows.map(o=>{const pay=o.paymentStatus==="approved"?"تم تأكيد الدفع":o.paymentStatus==="rejected"?"إثبات الدفع مرفوض":"بانتظار مراجعة الدفع";const state=({new:"تم استلام الطلب",processing:"قيد التنفيذ",completed:"اكتمل الطلب",cancelled:"تم إلغاء الطلب"})[o.status]||"تم استلام الطلب";return '<div class="hubline"><b>طلب #'+esc(o.id)+'</b><p>'+esc(pay)+'</p><p>'+esc(state)+'</p><span class="hubmuted">'+Number(o.total||0).toLocaleString("en-US")+' '+esc(o.currency||"") +'</span></div>'}).join(""):"لا توجد طلبات حتى الآن."});await loadFavorites();await loadTickets();stopNotifs=onSnapshot(query(collection(db,"userNotifications",u.uid,"items"),orderBy("createdAt","desc"),limit(30)),s=>{const rows=s.docs.map(d=>({id:d.id,...d.data()}));say("hubUnread",String(rows.filter(n=>!n.read).length));$("hubNotifications").innerHTML=rows.length?rows.map(n=>'<div class="hubline"><b>'+esc(n.title||"تحديث")+'</b><p>'+esc(n.message||"")+'</p>'+(!n.read?'<button data-markread="'+esc(n.id)+'">تحديد كمقروء</button>':'<span class="hubmuted">تمت القراءة</span>')+'</div>').join(""):"لا توجد إشعارات بعد."; $("hubNotifications").querySelectorAll("[data-markread]").forEach(b=>b.onclick=()=>updateDoc(doc(db,"userNotifications",u.uid,"items",b.dataset.markread),{read:true}))})}
onAuthStateChanged(auth,u=>activate(u).catch(e=>say("hubProfileMsg","تعذر تحميل بيانات الحساب: "+e.message)));
$("hubSaveName").onclick=async()=>{if(!user){say("hubProfileMsg","سجّل الدخول أولاً.");return}const name=$("hubName").value.trim();if(!name){say("hubProfileMsg","اكتب الاسم أولاً.");return}try{await setDoc(doc(db,"userProfiles",user.uid),{name,updatedAt:serverTimestamp()},{merge:true});await updateProfile(user,{displayName:name});say("hubProfileMsg","تم حفظ الاسم.")}catch(e){say("hubProfileMsg","تعذر الحفظ: "+e.message)}};
$("hubSendTicket").onclick=async()=>{if(!user){say("hubTicketMsg","سجّل الدخول أولاً.");return}const subject=$("hubSubject").value.trim(),message=$("hubMessage").value.trim();if(subject.length<3||message.length<10){say("hubTicketMsg","اكتب عنواناً ورسالة لا تقل عن 10 أحرف.");return}try{await addDoc(collection(db,"supportTickets"),{userId:user.uid,email:user.email,subject,message,status:"open",createdAt:serverTimestamp()});$("hubSubject").value="";$("hubMessage").value="";say("hubTicketMsg","تم إرسال طلبك إلى الدعم.");await loadTickets()}catch(e){say("hubTicketMsg","تعذر الإرسال: "+e.message)}};
const productBox=$("products");if(productBox){const addFavs=()=>productBox.querySelectorAll(".product").forEach(card=>{if(card.querySelector(".fav-btn"))return;const b=document.createElement("button");b.className="fav-btn";b.type="button";b.textContent="☆";b.title="إضافة للمفضلة";b.onclick=async()=>{if(!user){say("hubProfileMsg","سجّل الدخول أولاً.");return}const name=card.querySelector("b")?.textContent?.trim();if(!name)return;try{const s=await getDocs(query(collection(db,"products"),where("active","==",true)));const match=s.docs.find(d=>d.data().name===name);if(match)await toggleFav(match.id)}catch(e){say("hubProfileMsg","تعذر حفظ المفضلة: "+e.message)}};card.appendChild(b)});new MutationObserver(addFavs).observe(productBox,{childList:true,subtree:true});addFavs()}

(function setupCustomerPages(){
 const main=document.querySelector("main"); if(!main || document.getElementById("page-home")) return;
 const makePage=(id,title,description="")=>{const page=document.createElement("section");page.className="page-view";page.id="page-"+id;page.innerHTML='<h2 class="page-heading">'+title+'</h2>'+(description?'<p class="page-description">'+description+'</p>':"");main.appendChild(page);return page};
 const pages={
  home:makePage("home","مرحباً بك في Arena TopUp","كل خدمات الشحن والباقات في مكان واحد."),
  products:makePage("products","🎮 باقات الألعاب","باقات الشحن المتاحة للألعاب. اختر الباقة وأضفها إلى سلتك."),
  subscriptions:makePage("subscriptions","💎 الاشتراكات الرقمية","اشتراكات Canva وChatGPT والخدمات الرقمية."),
  cart:makePage("cart","🛒 سلة الطلبات","راجع الباقات التي اخترتها وبيانات الدفع قبل إرسال الطلب."),
  account:makePage("account","👤 حسابي","إدارة الملف الشخصي والمفضلة والإشعارات."),
  orders:makePage("orders","📦 طلباتي والفواتير","تابع حالة الطلبات وراجع فواتيرك."),
  support:makePage("support","💬 مركز الدعم","أرسل استفسارك وتابع رد فريق الدعم."),
  loyalty:makePage("loyalty","⭐ نقاط الولاء","رصيد نقاطك وسجل النقاط المكتسبة."),
  info:makePage("info","ℹ️ معلومات المتجر","معلومات وسياسات Arena TopUp.")
 };
 const move=(selector,page)=>{const el=main.querySelector(":scope > "+selector);if(el)page.appendChild(el)};
 move(".hero",pages.home);move(".features",pages.home);move("#comingSoon",pages.home);
 // Separate Canva and ChatGPT subscriptions from the general upcoming-services area.
 const comingGrid=document.querySelector("#comingSoon .coming-grid");
 if(comingGrid){
  const subscriptionCards=Array.from(comingGrid.children).filter(card=>/Canva|ChatGPT/i.test(card.textContent));
  if(subscriptionCards.length){
   const subscriptionSection=document.createElement("section");
   subscriptionSection.id="subscriptionCatalog";
   subscriptionSection.className="info-section";
   subscriptionSection.innerHTML='<p class="muted">اختر الخدمة الرقمية التي تريدها. هذه الخدمات ستظل موضحة بأنها قادمة إلى أن يتم تفعيل الطلب عليها.</p>';
   const subscriptionGrid=document.createElement("div");
   subscriptionGrid.className="coming-grid";
   subscriptionCards.forEach(card=>subscriptionGrid.appendChild(card));
   subscriptionSection.appendChild(subscriptionGrid);
   main.appendChild(subscriptionSection);
  }
 }
 const toolsBar=main.querySelector(":scope > .tools");if(toolsBar)pages.products.appendChild(toolsBar);
 move("#products",pages.products);move("#subscriptionCatalog",pages.subscriptions);move("#cart",pages.cart);
 move("#myOrders",pages.orders);move("#invoice",pages.orders);
 const hub=document.getElementById("customerHub");
 if(hub){
  const cards=Array.from(hub.children);
  const summary=cards.find(x=>x.classList.contains("hubgrid"));
  const summaryCards=summary?Array.from(summary.children):[];
  const loyalty=summaryCards.find(x=>x.querySelector("#hubPoints"));
  const unread=summaryCards.find(x=>x.querySelector("#hubUnread"));
  const favoriteCount=summaryCards.find(x=>x.querySelector("#hubFavCount"));
  const timeline=cards.find(x=>x.querySelector("#hubOrderTimeline"));
  const account=cards.find(x=>x.querySelector("#hubName"));
  const favorites=cards.find(x=>x.querySelector("#hubFavorites"));
  const notifications=cards.find(x=>x.querySelector("#hubNotifications"));
  const support=cards.find(x=>x.id==="support"||x.querySelector("#hubSendTicket"));
  if(timeline)pages.orders.appendChild(timeline);
  if(loyalty)pages.loyalty.appendChild(loyalty);
  [unread,favoriteCount,account,favorites,notifications].filter(Boolean).forEach(x=>pages.account.appendChild(x));
  if(support)pages.support.appendChild(support);
  hub.remove();
 }
 const about=document.createElement("section");about.className="info-section";about.innerHTML="<h2>من نحن</h2><p>Arena TopUp منصة لاستقبال طلبات شحن الألعاب والبطاقات الرقمية بطريقة سهلة وواضحة.</p>";pages.info.appendChild(about);
 const policy=document.createElement("section");policy.className="info-section";policy.innerHTML="<h2>سياسة الخصوصية</h2><p>نستخدم بيانات الحساب والطلب لمعالجة طلباتك وعرض حالتها. لا نطلب كلمة مرور اللعبة أو كلمات المرور الشخصية.</p><h2>الشروط والأحكام</h2><p>تأكد من صحة Player ID وبيانات الطلب. يبدأ التنفيذ بعد مراجعة الطلب وتأكيد الدفع، وقد تختلف مدة التنفيذ حسب الخدمة.</p>";pages.info.appendChild(policy);
 const links=Array.from(document.querySelectorAll(".site-sidebar a[data-page]"));
 function showPage(key,updateHash=true){
  if(!pages[key])key="home";
  Object.entries(pages).forEach(([name,node])=>node.classList.toggle("active",name===key));
  links.forEach(a=>{const active=a.dataset.page===key;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(updateHash)history.replaceState(null,"","#page-"+key);
  if(window.innerWidth<=760){const side=document.getElementById("siteSidebar"),toggle=document.getElementById("menuToggle");side?.classList.remove("open");toggle?.setAttribute("aria-expanded","false");if(toggle)toggle.textContent="☰"}
  window.scrollTo({top:0,behavior:"smooth"});
 }
 links.forEach(a=>a.addEventListener("click",e=>{e.preventDefault();showPage(a.dataset.page)}));
 const initial=location.hash.startsWith("#page-")?location.hash.slice(6):"home";showPage(initial,false);
 window.addEventListener("hashchange",()=>{if(location.hash.startsWith("#page-"))showPage(location.hash.slice(6),false)});
})();
