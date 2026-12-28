import {getApps,getApp,initializeApp} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {getFirestore,collection,query,orderBy,limit,getDocs,doc,getDoc,runTransaction,increment,serverTimestamp,updateDoc,addDoc,deleteDoc} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
const cfg={apiKey:"AIzaSyDBMEwuXyyr3eiz1sL99oh-4sZDI8Sf5ck",authDomain:"arenatopup09.firebaseapp.com",projectId:"arenatopup09",storageBucket:"arenatopup09.firebasestorage.app",messagingSenderId:"26967872918",appId:"1:26967872918:web:da333cb50f309922b579b7"};
const app=getApps().length?getApp():initializeApp(cfg),auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const style=document.createElement("style");
style.textContent="#app{direction:rtl}.admin-userbar{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#17150f!important;border-color:#66501f!important}.admin-layout{display:grid;grid-template-columns:235px minmax(0,1fr);gap:18px;align-items:start;margin-top:16px}.admin-sidebar{position:sticky;top:14px;background:linear-gradient(180deg,#1b1913,#101010);border:1px solid #59451e;border-radius:18px;padding:14px;box-shadow:0 12px 32px #0005}.admin-brand{padding:8px 8px 16px;border-bottom:1px solid #493b20;margin-bottom:12px}.admin-brand strong{display:block;color:#f5c542;font-size:19px}.admin-brand small{color:#a99b7b}.admin-nav{display:flex;flex-direction:column;gap:7px}.admin-nav button{width:100%;text-align:right;margin:0;background:transparent;color:#ddd2b4;border:1px solid transparent;border-radius:11px;padding:12px 13px;font:700 15px Tajawal;transition:.15s}.admin-nav button:hover{background:#292316;border-color:#59451e;transform:none}.admin-nav button.active{background:linear-gradient(110deg,#493714,#241d0e);border-color:#c79b2e;color:#ffdf83;box-shadow:inset -3px 0 #f5c542}.admin-main{min-width:0}.admin-page{min-width:0}.admin-page[hidden]{display:none!important}.admin-page-heading{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin:0 0 14px}.admin-page-heading h2{margin:0;color:#f5c542}.admin-page-heading p{margin:4px 0 0;color:#a99b7b}.admin-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}.admin-kpi{background:linear-gradient(145deg,#201c12,#121212);border:1px solid #59451e;border-radius:15px;padding:16px;min-width:0}.admin-kpi span{display:block;color:#c7b98f;font-size:13px}.admin-kpi b{display:block;color:#f5c542;font-size:27px;margin-top:5px;overflow-wrap:anywhere}.admin-card{background:linear-gradient(145deg,#1b1a16,#121212);border:1px solid #59451e;border-radius:16px;padding:18px;margin:0 0 14px;box-shadow:0 10px 28px #0004}.admin-card h2{color:#f5c542;margin-top:0}.admin-page .scroll{max-width:100%;overflow-x:auto}.admin-page table{min-width:700px}.review-stars{color:#f5c542;white-space:nowrap}.review-comment{white-space:pre-wrap;min-width:180px;max-width:360px}.review-actions,.payment-actions{display:flex;gap:5px;flex-wrap:wrap}.review-actions button,.payment-actions button{margin:2px}.payment-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.payment-toolbar input,.payment-toolbar select{flex:1;min-width:150px}.payment-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0}.payment-summary>div{padding:12px;border:1px solid #59451e;border-radius:10px;background:#19160f}.payment-summary b{display:block;color:#f5c542;font-size:21px}.payment-receipt{width:92px;max-height:100px;object-fit:contain;border:1px solid #59451e;border-radius:8px;background:#080808}@media(max-width:850px){.admin-layout{grid-template-columns:1fr}.admin-sidebar{position:static}.admin-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.admin-nav button{text-align:center;padding:10px 6px;font-size:14px}.admin-brand{padding-bottom:10px}.admin-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:420px){.admin-kpi{padding:12px}.admin-kpi b{font-size:22px}.admin-card{padding:13px}}";
style.textContent+='.admin-sales-chart{display:grid;gap:9px}.admin-chart-legend{display:flex;gap:18px;color:#d7c58e;font-size:13px;margin-bottom:6px}.admin-chart-day{display:grid;grid-template-columns:65px minmax(0,1fr);gap:10px;align-items:center}.admin-chart-day>b{font-size:13px;color:#d9c99d}.admin-chart-bars{display:grid;grid-template-columns:minmax(60px,1fr) 65px;gap:4px 8px;align-items:center}.admin-chart-track{height:9px;background:#2a2a2a;border-radius:20px;overflow:hidden}.admin-chart-track i{display:block;height:100%;background:linear-gradient(90deg,#8d6a20,#ffd45a);border-radius:20px}.admin-chart-track.egp i{background:linear-gradient(90deg,#285a70,#66c5e8)}.admin-chart-bars small{color:#aaa;font-size:11px;text-align:left}@media(max-width:480px){.admin-chart-day{grid-template-columns:48px minmax(0,1fr)}.admin-chart-bars{grid-template-columns:minmax(30px,1fr) 48px;font-size:11px}}';
document.head.appendChild(style);
function addPanel(){
 const host=$("app");if(!host||$("adminLayout"))return;
 const status=host.querySelector("#who")?.closest(".panel");
 const productForm=host.querySelector("#saveProduct")?.closest(".panel");
 const products=host.querySelector("#products")?.closest(".panel");
 const orders=host.querySelector("#orders")?.closest(".panel");
 if(!productForm||!products||!orders)throw new Error("لم يتم العثور على أقسام المنتجات والطلبات الأصلية في صفحة الإدارة.");
 if(status)status.classList.add("admin-userbar");
 const layout=document.createElement("div");layout.id="adminLayout";layout.className="admin-layout";
 const sidebar=document.createElement("aside");sidebar.className="admin-sidebar";
 sidebar.innerHTML='<div class="admin-brand"><strong>ARENA TOPUP</strong><small>مركز إدارة المتجر</small></div><nav class="admin-nav" aria-label="أقسام الإدارة"><button type="button" data-admin-tab="overview">📊 الرئيسية</button><button type="button" data-admin-tab="products">🎮 المنتجات</button><button type="button" data-admin-tab="product-form">➕ إضافة منتج</button><button type="button" data-admin-tab="orders">📦 الطلبات</button><button type="button" data-admin-tab="payments">💳 المدفوعات</button><button type="button" data-admin-tab="reviews">⭐ التقييمات</button><button type="button" data-admin-tab="support">💬 الدعم</button><button type="button" data-admin-tab="activity">🧾 سجل النشاط</button><a class="back-link" href="index.html" style="display:block;text-align:center;margin-top:10px">↩ العودة إلى المتجر</a></nav>';
 const main=document.createElement("main");main.className="admin-main";
 const makePage=(key,title,subtitle)=>{const page=document.createElement("section");page.className="admin-page";page.dataset.adminView=key;page.hidden=true;if(title){const h=document.createElement("div");h.className="admin-page-heading";h.innerHTML='<div><h2>'+title+'</h2><p>'+subtitle+'</p></div>';page.appendChild(h)}main.appendChild(page);return page};
 const overview=makePage("overview","نظرة عامة","ملخص سريع لأداء Arena TopUp.");
 overview.insertAdjacentHTML("beforeend",'<div class="admin-kpis"><div class="admin-kpi"><span>الطلبات في آخر 100 طلب</span><b id="xOrders">—</b></div><div class="admin-kpi"><span>مدفوع ومعتمد</span><b id="xPaid">—</b></div><div class="admin-kpi"><span>بانتظار مراجعة الدفع</span><b id="xPending">—</b></div><div class="admin-kpi"><span>مبيعات معتمدة — SDG</span><b id="xRevenueSDG">—</b></div><div class="admin-kpi"><span>مبيعات معتمدة — EGP</span><b id="xRevenueEGP">—</b></div><div class="admin-kpi"><span>طلبات آخر 7 أيام</span><b id="xWeekOrders">—</b></div></div><section class="admin-card"><h2>نشاط الطلبات خلال آخر 7 أيام</h2><p class="muted">الرسم مبني على أحدث 100 طلب متاحين للوحة الإدارة، مع فصل الجنيه السوداني عن المصري.</p><div id="xSalesChart" class="admin-sales-chart"></div></section><section class="admin-card"><h2>أكثر المنتجات طلباً</h2><div id="xTopProducts" class="scroll">جارٍ التحميل...</div></section><section class="admin-card"><h2>مرحباً بك في لوحة الإدارة</h2><p class="muted">استخدم القائمة للوصول إلى كل قسم. بيانات المتجر والطلبات محفوظة كما هي.</p></section>');
 const productPage=makePage("products","إدارة المنتجات","عرض الباقات المنشورة وإخفاؤها أو تعديلها أو حذفها.");
 const formPage=makePage("product-form","إضافة منتج جديد","أدخل بيانات الباقة وأسعارها وحقول العميل المطلوبة.");
 const orderPage=makePage("orders","إدارة الطلبات","مراجعة بيانات العملاء وحالات الدفع والتنفيذ.");
 const paymentPage=makePage("payments","مراجعة المدفوعات","تحقق من التحويل والإيصال قبل اعتماد الدفع.");
 paymentPage.insertAdjacentHTML("beforeend",'<section class="admin-card"><div id="xPaymentSummary" class="payment-summary"></div><div class="payment-toolbar"><input id="xPaymentSearch" placeholder="بحث برقم الطلب أو البريد أو رقم العملية"><select id="xPaymentFilter"><option value="awaiting_review">بانتظار المراجعة</option><option value="all">كل الحالات</option><option value="approved">معتمد</option><option value="rejected">مرفوض</option></select><button type="button" id="xPaymentRefresh">تحديث</button></div><div id="xPayments" class="scroll">جارٍ تحميل المدفوعات...</div></section>');
 paymentPage.querySelector("#xPaymentRefresh").onclick=()=>loadPayments().catch(e=>alert("تعذر تحديث المدفوعات: "+e.message));
 const reviewPage=makePage("reviews","تقييمات العملاء","مراجعة التقييمات واعتمادها أو رفضها أو حذفها.");
 reviewPage.insertAdjacentHTML("beforeend",'<section class="admin-card"><div id="xReviews" class="scroll">جارٍ تحميل التقييمات...</div></section>');
 const supportPage=makePage("support","مركز الدعم","متابعة تذاكر العملاء وكتابة الردود وإغلاق الطلبات.");
 const activityPage=makePage("activity","سجل نشاط الإدارة","آخر 50 عملية إدارية مسجلة مع وقت التنفيذ ونوع التغيير.");
 activityPage.insertAdjacentHTML("beforeend",'<section class="admin-card"><div id="xActivity" class="scroll">جارٍ تحميل سجل النشاط...</div></section>');
 supportPage.insertAdjacentHTML("beforeend",'<section class="admin-card"><div id="xTickets" class="scroll">جارٍ تحميل التذاكر...</div></section>');
 productForm.dataset.adminView="product-form";products.dataset.adminView="products";orders.dataset.adminView="orders";
 productPage.appendChild(products);formPage.appendChild(productForm);orderPage.appendChild(orders);
 const orderPager=$("orderPager");if(orderPager)orderPage.appendChild(orderPager);
 layout.appendChild(sidebar);layout.appendChild(main);host.appendChild(layout);
 const pages=Array.from(main.querySelectorAll("[data-admin-view]"));
 const activate=key=>{
  pages.forEach(p=>p.hidden=p.dataset.adminView!==key);
  sidebar.querySelectorAll("[data-admin-tab]").forEach(b=>b.classList.toggle("active",b.dataset.adminTab===key));
  if(key==="reviews")loadReviews().catch(e=>{$("xReviews").textContent="تعذر تحميل التقييمات: "+e.message});
  if(key==="payments")loadPayments().catch(e=>{$("xPayments").textContent="تعذر تحميل المدفوعات: "+e.message});
  if(key==="overview")loadExtra().catch(e=>console.warn("Dashboard summary failed:",e));
  if(key==="activity")loadActivity().catch(e=>{$("xActivity").textContent="تعذر تحميل سجل النشاط: "+e.message});
 };
 sidebar.querySelectorAll("[data-admin-tab]").forEach(b=>b.addEventListener("click",()=>activate(b.dataset.adminTab)));
 activate("overview");
}
async function loadExtra(){
 const s=await getDocs(query(collection(db,"orders"),orderBy("createdAt","desc"),limit(100)));
 const rows=s.docs.map(d=>({id:d.id,...d.data()}));
 const paid=rows.filter(o=>o.paymentStatus==="approved");
 const sum=currency=>paid.filter(o=>o.currency===currency).reduce((n,o)=>n+(Number(o.total)||0),0);
 const money=n=>Number(n||0).toLocaleString("en-US");
 $("xOrders").textContent=String(rows.length);
 $("xPaid").textContent=String(paid.length);
 $("xPending").textContent=String(rows.filter(o=>o.paymentStatus==="awaiting_review").length);
 $("xRevenueSDG").textContent=money(sum("SDG"))+" SDG";
 $("xRevenueEGP").textContent=money(sum("EGP"))+" EGP";
 const now=Date.now(),week=now-7*24*60*60*1000;
 const recent=rows.filter(o=>o.createdAt?.toDate&&o.createdAt.toDate().getTime()>=week);
 $("xWeekOrders").textContent=String(recent.length);
 const days=Array.from({length:7},(_,i)=>{const d=new Date(now-(6-i)*86400000);return {key:d.toLocaleDateString("en-CA"),label:d.toLocaleDateString("ar-EG",{weekday:"short",day:"numeric"}),SDG:0,EGP:0}});
 for(const o of recent){const d=o.createdAt.toDate(),key=d.toLocaleDateString("en-CA"),slot=days.find(x=>x.key===key);if(slot&&o.paymentStatus==="approved"&&(o.currency==="SDG"||o.currency==="EGP"))slot[o.currency]+=Number(o.total)||0}
 const max=Math.max(1,...days.flatMap(d=>[d.SDG,d.EGP]));
 $("xSalesChart").innerHTML='<div class="admin-chart-legend"><span>● SDG</span><span>● EGP</span></div>'+days.map(d=>'<div class="admin-chart-day"><b>'+esc(d.label)+'</b><div class="admin-chart-bars"><div class="admin-chart-track"><i style="width:'+Math.round(d.SDG/max*100)+'%"></i></div><small>'+money(d.SDG)+'</small><div class="admin-chart-track egp"><i style="width:'+Math.round(d.EGP/max*100)+'%"></i></div><small>'+money(d.EGP)+'</small></div></div>').join("");
 const products=new Map();for(const o of rows){for(const item of (Array.isArray(o.items)?o.items:[])){const name=String(item.name||"منتج غير معروف");products.set(name,(products.get(name)||0)+1)}}
 const top=[...products.entries()].sort((a,b)=>b[1]-a[1]).slice(0,8);
 $("xTopProducts").innerHTML=top.length?'<table><tr><th>المنتج</th><th>عدد مرات الطلب</th></tr>'+top.map(([name,count])=>'<tr><td>'+esc(name)+'</td><td>'+count+'</td></tr>').join("")+'</table>':"لا توجد بيانات منتجات في الطلبات المعروضة.";
 const t=await getDocs(query(collection(db,"supportTickets"),orderBy("createdAt","desc"),limit(100)));
 $("xTickets").innerHTML=t.empty?"لا توجد تذاكر.":'<table><tr><th>البريد</th><th>العنوان</th><th>الرسالة</th><th>الحالة</th><th>الرد</th></tr>'+t.docs.map(d=>{const x=d.data();return '<tr><td>'+esc(x.email)+'</td><td>'+esc(x.subject)+'</td><td>'+esc(x.message)+'</td><td><select data-xstatus="'+esc(d.id)+'"><option value="open" '+(x.status==="open"?"selected":"")+'>مفتوح</option><option value="answered" '+(x.status==="answered"?"selected":"")+'>تم الرد</option><option value="closed" '+(x.status==="closed"?"selected":"")+'>مغلق</option></select></td><td><input data-xreply="'+esc(d.id)+'" value="'+esc(x.reply||"")+'" placeholder="رد الإدارة"><button data-xsave="'+esc(d.id)+'">حفظ</button></td></tr>'}).join("")+'</table>';
 $("xTickets").querySelectorAll("[data-xstatus]").forEach(e=>e.onchange=async()=>{try{await updateDoc(doc(db,"supportTickets",e.dataset.xstatus),{status:e.value,updatedAt:serverTimestamp()});await logActivity("تحديث تذكرة دعم",e.dataset.xstatus,"تغيير حالة التذكرة إلى "+e.value)}catch(err){alert("تعذر تحديث الحالة: "+err.message)}});
 $("xTickets").querySelectorAll("[data-xsave]").forEach(b=>b.onclick=async()=>{const id=b.dataset.xsave,reply=$("xTickets").querySelector('[data-xreply="'+id+'"]').value.trim(),ticket=t.docs.find(d=>d.id===id);if(!reply)return alert("اكتب الرد أولاً.");try{await updateDoc(doc(db,"supportTickets",id),{reply,status:"answered",updatedAt:serverTimestamp()});await addDoc(collection(db,"userNotifications",ticket.data().userId,"items"),{title:"رد جديد من الدعم",message:reply,read:false,createdAt:serverTimestamp()});await logActivity("الرد على تذكرة دعم",id,"تم إرسال رد للعميل");await loadExtra()}catch(e){alert("تعذر الحفظ: "+e.message)}});
}
async function loadActivity(){
 const host=$("xActivity");if(!host)return;host.textContent="جارٍ تحميل سجل النشاط...";
 const s=await getDocs(query(collection(db,"adminActivity"),orderBy("createdAt","desc"),limit(50)));
 if(s.empty){host.textContent="لا توجد عمليات مسجلة بعد.";return}
 host.innerHTML='<table><tr><th>الوقت</th><th>العملية</th><th>المعرّف</th><th>التفاصيل</th><th>المنفذ</th></tr>'+s.docs.map(d=>{const x=d.data(),date=x.createdAt?.toDate?x.createdAt.toDate().toLocaleString("ar-EG"):"—";return '<tr><td>'+esc(date)+'</td><td>'+esc(x.action)+'</td><td>'+esc(x.targetId||"—")+'</td><td>'+esc(x.summary||"—")+'</td><td>'+esc(x.actorEmail||"—")+'</td></tr>'}).join("")+'</table>';
}
async function logActivity(action,targetId,summary){
 try{await addDoc(collection(db,"adminActivity"),{action:String(action).slice(0,80),targetId:String(targetId||"").slice(0,140),summary:String(summary||"").slice(0,240),actorEmail:auth.currentUser?.email||"admin",createdAt:serverTimestamp()})}
 catch(e){console.warn("تعذر تسجيل العملية الإدارية:",e)}
}
window.ArenaAdminLog=logActivity;
async function loadPayments(){
 const host=$("xPayments");if(!host)return;host.textContent="جارٍ تحميل المدفوعات...";
 const snap=await getDocs(query(collection(db,"orders"),orderBy("createdAt","desc"),limit(100)));
 const rows=snap.docs.map(d=>({id:d.id,...d.data()}));
 const pending=rows.filter(o=>o.paymentStatus==="awaiting_review").length,approved=rows.filter(o=>o.paymentStatus==="approved").length,rejected=rows.filter(o=>o.paymentStatus==="rejected").length;
 $("xPaymentSummary").innerHTML='<div>بانتظار المراجعة<b>'+pending+'</b></div><div>معتمد<b>'+approved+'</b></div><div>مرفوض<b>'+rejected+'</b></div><div>المعروض<b>'+rows.length+'</b></div>';
 const render=()=>{
  const term=$("xPaymentSearch").value.trim().toLowerCase(),filter=$("xPaymentFilter").value;
  const shown=rows.filter(o=>(filter==="all"||o.paymentStatus===filter)&&(!term||[o.id,o.customerEmail,o.transactionId,o.payment].join(" ").toLowerCase().includes(term)));
  if(!shown.length){host.textContent="لا توجد مدفوعات تطابق البحث والحالة المختارة.";return}
  host.innerHTML='<table><tr><th>الطلب والتاريخ</th><th>العميل</th><th>المبلغ المحوّل</th><th>الوسيلة والمرجع</th><th>الإيصال</th><th>الحالة والإجراء</th></tr>'+shown.map(o=>{
   const date=o.createdAt?.toDate?o.createdAt.toDate().toLocaleString("ar-EG"):"—";
   const status=o.paymentStatus==="approved"?"معتمد":o.paymentStatus==="rejected"?"مرفوض":"بانتظار المراجعة";
   const receipt=o.receiptDataUrl?'<a href="'+esc(o.receiptDataUrl)+'" target="_blank" rel="noopener"><img class="payment-receipt" src="'+esc(o.receiptDataUrl)+'" alt="إيصال الطلب '+esc(o.id)+'"></a>':"لا يوجد إيصال";
   return '<tr><td><b>#'+esc(o.id)+'</b><br><small>'+esc(date)+'</small><br>'+esc(o.total)+' '+esc(o.currency)+'</td><td>'+esc(o.customerEmail||"—")+'</td><td>'+esc(o.paymentAmount)+' '+esc(o.currency)+'</td><td>'+esc(o.payment||"—")+'<br><small>'+esc(o.transactionId||"—")+'</small></td><td>'+receipt+'</td><td><b>'+status+'</b><div class="payment-actions">'+(o.paymentStatus!=="approved"?'<button data-payment-action="approved" data-payment-id="'+esc(o.id)+'">اعتماد</button>':"")+(o.paymentStatus!=="rejected"?'<button class="danger" data-payment-action="rejected" data-payment-id="'+esc(o.id)+'">رفض</button>':"")+'</div></td></tr>'
  }).join("")+'</table>';
  host.querySelectorAll("[data-payment-action]").forEach(btn=>btn.onclick=async()=>{
   const id=btn.dataset.paymentId,next=btn.dataset.paymentAction;
   if(!confirm(next==="approved"?"هل تحققت من وصول المبلغ فعلياً إلى حسابك؟":"هل تريد رفض إثبات الدفع لهذا الطلب؟"))return;
   btn.disabled=true;
   try{
    await updateDoc(doc(db,"orders",id),{paymentStatus:next,paymentReviewedAt:serverTimestamp(),updatedAt:serverTimestamp()});
    await logActivity(next==="approved"?"اعتماد دفعة":"رفض دفعة",id,"مراجعة إثبات الدفع وتحديث الحالة");
    const order=rows.find(x=>x.id===id);
    if(order?.userId){try{await addDoc(collection(db,"userNotifications",order.userId,"items"),{title:next==="approved"?"تم تأكيد الدفع":"تعذر اعتماد إثبات الدفع",message:next==="approved"?"تم تأكيد استلام دفعتك للطلب رقم "+id+". سيبدأ تنفيذ الطلب وفق حالته.":"تمت مراجعة إثبات الدفع للطلب رقم "+id+" ولم تتم الموافقة عليه. يرجى التواصل مع الدعم للمساعدة.",read:false,createdAt:serverTimestamp()})}catch(notificationError){console.warn("Payment saved; notification failed:",notificationError)}}
    await loadPayments();
   }catch(e){alert("تعذر تحديث حالة الدفع: "+e.message);btn.disabled=false}
  });
 };
 $("xPaymentSearch").oninput=render;$("xPaymentFilter").onchange=render;render();
}
async function loadReviews(){const host=$("xReviews");if(!host)return;host.textContent="جارٍ تحميل التقييمات...";const s=await getDocs(query(collection(db,"storeReviews"),orderBy("createdAt","desc"),limit(200)));if(s.empty){host.textContent="لا توجد تقييمات حتى الآن.";return}host.innerHTML='<table><tr><th>العميل</th><th>التقييم</th><th>الملاحظات</th><th>التاريخ</th><th>الحالة</th><th>الإجراءات</th></tr>'+s.docs.map(d=>{const x=d.data(),date=x.createdAt?.toDate?x.createdAt.toDate().toLocaleString("ar-EG"):"—",status=x.status==="approved"?"معتمد":x.status==="rejected"?"مرفوض":"بانتظار المراجعة";return '<tr><td>'+esc(x.customerName)+'<br><small>'+esc(x.customerEmail)+'</small></td><td><span class="review-stars">'+("⭐".repeat(Math.max(0,Math.min(5,Number(x.rating)||0))))+'</span> ('+esc(x.rating)+'/5)</td><td><div class="review-comment">'+esc(x.comment||"بدون ملاحظات")+'</div></td><td>'+esc(date)+'</td><td>'+status+'</td><td><div class="review-actions"><button data-review-status="approved" data-review-id="'+esc(d.id)+'" '+(x.status==="approved"?"disabled":"")+'>اعتماد</button><button class="danger" data-review-status="rejected" data-review-id="'+esc(d.id)+'" '+(x.status==="rejected"?"disabled":"")+'>رفض</button><button class="danger" data-review-delete="'+esc(d.id)+'">حذف</button></div></td></tr>'}).join("")+'</table>';host.querySelectorAll("[data-review-status]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await updateDoc(doc(db,"storeReviews",b.dataset.reviewId),{status:b.dataset.reviewStatus,moderatedAt:serverTimestamp()});
 await logActivity(b.dataset.reviewStatus==="approved"?"اعتماد تقييم":"رفض تقييم",b.dataset.reviewId,"مراجعة تقييم عميل");await loadReviews()}catch(e){alert("تعذر تحديث التقييم: "+e.message);b.disabled=false}});host.querySelectorAll("[data-review-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("هل تريد حذف هذا التقييم نهائياً؟"))return;b.disabled=true;try{await deleteDoc(doc(db,"storeReviews",b.dataset.reviewDelete));
 await logActivity("حذف تقييم",b.dataset.reviewDelete,"حذف تقييم عميل");await loadReviews()}catch(e){alert("تعذر حذف التقييم: "+e.message);b.disabled=false}})}

function addLoyaltyButtons(){const box=$("orders");if(!box)return;box.querySelectorAll("button[data-pay='approved']").forEach(async b=>{const id=b.dataset.id,row=b.closest("tr");if(!id||!row||row.dataset.extraActions==="1")return;row.dataset.extraActions="1";try{const snap=await getDoc(doc(db,"orders",id));if(!snap.exists())return;const data=snap.data(),td=row.cells[7]||row.lastElementChild;const notice=document.createElement("button");notice.textContent="إشعار العميل";notice.dataset.notify=id;notice.onclick=async()=>{notice.disabled=true;try{if(!data.userId)throw new Error("لا يوجد حساب عميل مرتبط بهذا الطلب.");await addDoc(collection(db,"userNotifications",data.userId,"items"),{title:"تحديث طلبك",message:"يوجد تحديث جديد على طلبك رقم "+id+". افتح صفحة طلباتي لمراجعة الحالة والتفاصيل.",read:false,createdAt:serverTimestamp()});notice.textContent="تم الإرسال"}catch(e){alert(e.message);notice.disabled=false}};td.appendChild(notice);if(data.paymentStatus!=="approved"||data.pointsAwarded)return;const award=document.createElement("button");award.textContent="منح 10 نقاط";award.dataset.award=id;award.onclick=async()=>{award.disabled=true;try{await runTransaction(db,async tx=>{const os=await tx.get(doc(db,"orders",id));if(!os.exists()||os.data().paymentStatus!=="approved"||os.data().pointsAwarded)throw new Error("تم منح النقاط مسبقاً أو لم يُعتمد الدفع.");const uid=os.data().userId;if(!uid)throw new Error("لا يوجد حساب مرتبط بالطلب.");tx.set(doc(db,"userProfiles",uid),{points:increment(10),updatedAt:serverTimestamp()},{merge:true});tx.set(doc(collection(db,"loyaltyLedger")),{userId:uid,orderId:id,points:10,createdAt:serverTimestamp()});tx.update(doc(db,"orders",id),{pointsAwarded:true,pointsAwardedAt:serverTimestamp(),updatedAt:serverTimestamp()})});award.textContent="تم منح النقاط"}catch(e){alert(e.message);award.disabled=false}};td.appendChild(award)}catch(e){row.dataset.extraActions="";console.warn(e)}})}

function addOrderFilters(){const orders=$("orders");if(!orders||$("xOrderSearch"))return;const bar=document.createElement("div");bar.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0";bar.innerHTML='<input id="xOrderSearch" placeholder="بحث برقم الطلب أو البريد أو Player ID" style="flex:1;min-width:180px"><select id="xOrderFilter"><option value="all">كل الطلبات</option><option value="awaiting_review">بانتظار الدفع</option><option value="approved">مدفوع ومعتمد</option><option value="rejected">مرفوض</option></select>';orders.parentElement.insertBefore(bar,orders);const apply=()=>{const term=$("xOrderSearch").value.trim().toLowerCase(),filter=$("xOrderFilter").value;orders.querySelectorAll("tr").forEach((row,i)=>{if(i===0)return;const text=row.textContent.toLowerCase(),status=row.cells[7]?.textContent||"";row.hidden=!!(term&&!text.includes(term))||!!(filter!=="all"&&!status.includes(filter))})};bar.querySelectorAll("input,select").forEach(el=>el.addEventListener("input",apply));bar.querySelectorAll("select").forEach(el=>el.addEventListener("change",apply));new MutationObserver(apply).observe(orders,{childList:true,subtree:true})}

let observer,adminBooted=false;
function bootAdminExtensions(){
 const user=auth.currentUser,host=$("app");
 if(!user||user.email?.trim().toLowerCase()!=="sudanstore09@gmail.com"||!user.emailVerified||!host||host.classList.contains("hidden"))return;
 if(adminBooted)return;
 try{
  addPanel();
  addOrderFilters();
  const box=$("orders");
  if(box){if(observer)observer.disconnect();observer=new MutationObserver(addLoyaltyButtons);observer.observe(box,{childList:true,subtree:true});addLoyaltyButtons()}
  adminBooted=true;
 }catch(e){
  console.error("Admin dashboard initialization failed:",e);
  let error=$("adminExtensionError");
  if(!error){error=document.createElement("section");error.id="adminExtensionError";error.className="admin-card";host.appendChild(error)}
  error.textContent="تعذر تشغيل لوحة الإدارة الجديدة: "+(e?.message||String(e));
 }
}
onAuthStateChanged(auth,()=>bootAdminExtensions());
const adminHost=$("app");
if(adminHost)new MutationObserver(()=>bootAdminExtensions()).observe(adminHost,{attributes:true,attributeFilter:["class"]});
document.addEventListener("DOMContentLoaded",bootAdminExtensions);
window.addEventListener("load",bootAdminExtensions);
setTimeout(bootAdminExtensions,500);
setTimeout(bootAdminExtensions,1500);
