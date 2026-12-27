import {getApps,getApp,initializeApp} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import {getAuth,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import {getFirestore,collection,query,orderBy,limit,getDocs,doc,getDoc,runTransaction,increment,serverTimestamp,updateDoc,addDoc,deleteDoc} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
const cfg={apiKey:"AIzaSyDBMEwuXyyr3eiz1sL99oh-4sZDI8Sf5ck",authDomain:"arenatopup09.firebaseapp.com",projectId:"arenatopup09",storageBucket:"arenatopup09.firebasestorage.app",messagingSenderId:"26967872918",appId:"1:26967872918:web:da333cb50f309922b579b7"};
const app=getApps().length?getApp():initializeApp(cfg),auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const style=document.createElement("style");style.textContent=".extra-admin{background:linear-gradient(145deg,#1b1a16,#121212);border:1px solid #59451e;border-radius:14px;padding:16px;margin:14px 0;box-shadow:0 10px 28px #0004}.extra-admin h2{color:#f5c542}.extra-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}.extra-stat{border:1px solid #59451e;border-radius:12px;padding:13px}.extra-stat b{display:block;color:#f5c542;font-size:23px}.admin-nav{display:flex;gap:8px;flex-wrap:wrap;padding:12px;margin:14px 0;background:#14120e;border:1px solid #59451e;border-radius:14px;position:sticky;top:8px;z-index:10}.admin-nav button{margin:0;flex:1;min-width:115px}.admin-nav button.active{outline:2px solid #f5c542;box-shadow:0 0 0 3px #f5c54222}.admin-view-hidden{display:none!important}.review-stars{color:#f5c542;white-space:nowrap}.review-comment{white-space:pre-wrap;min-width:180px;max-width:360px}.review-actions{display:flex;gap:5px;flex-wrap:wrap}.review-actions button{margin:2px}.payment-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.payment-toolbar input,.payment-toolbar select{flex:1;min-width:150px}.payment-summary{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin:12px 0}.payment-summary>div{padding:12px;border:1px solid #59451e;border-radius:10px}.payment-summary b{display:block;color:#f5c542;font-size:21px}.payment-receipt{width:92px;max-height:100px;object-fit:contain;border:1px solid #59451e;border-radius:8px;background:#080808}.payment-actions{display:flex;gap:5px;flex-wrap:wrap}.payment-actions button{margin:2px}@media(max-width:650px){.admin-nav{position:static;display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.admin-nav button{min-width:0}.review-comment{min-width:150px}}";document.head.appendChild(style);
function addPanel(){if($("extraAdmin"))return;const host=$("app");if(!host)return;
 const direct=Array.from(host.children).filter(x=>x.classList.contains("panel"));
 const productForm=direct.find(x=>x.querySelector("h2")?.textContent.includes("إضافة / تعديل منتج"));
 const products=direct.find(x=>x.querySelector("h2")?.textContent.trim()==="المنتجات");
 const orders=direct.find(x=>x.querySelector("h2")?.textContent.trim()==="الطلبات");
 const status=direct.find(x=>x.querySelector("#who"));
 if(productForm)productForm.dataset.adminView="product-form";
 if(products)products.dataset.adminView="products";
 if(orders)orders.dataset.adminView="orders";
 const el=document.createElement("div");el.id="extraAdmin";
 el.innerHTML='<section class="extra-admin" data-admin-view="overview"><h2>📈 مؤشرات المتجر</h2><div class="extra-grid"><div class="extra-stat">طلبات آخر 100<b id="xOrders">—</b></div><div class="extra-stat">مدفوع ومعتمد<b id="xPaid">—</b></div><div class="extra-stat">بانتظار المراجعة<b id="xPending">—</b></div><div class="extra-stat">إجمالي المبالغ المعتمدة<b id="xRevenue">—</b></div></div><p class="muted">الأرقام محسوبة من أحدث 100 طلب فقط.</p></section><section class="extra-admin" data-admin-view="payments"><h2>💳 مراجعة المدفوعات</h2><p class="muted">مراجعة مستقلة لإيصالات التحويل. لا تعتمد أي عملية إلا بعد التأكد من وصول المبلغ فعلياً.</p><div id="xPaymentSummary" class="payment-summary"></div><div class="payment-toolbar"><input id="xPaymentSearch" placeholder="بحث برقم الطلب أو البريد أو رقم العملية"><select id="xPaymentFilter"><option value="awaiting_review">بانتظار المراجعة</option><option value="all">كل الحالات</option><option value="approved">معتمد</option><option value="rejected">مرفوض</option></select><button type="button" id="xPaymentRefresh">تحديث</button></div><div id="xPayments" class="scroll">جارٍ تحميل المدفوعات...</div></section><section class="extra-admin" data-admin-view="reviews"><h2>⭐ تقييمات العملاء</h2><p class="muted">التقييمات الجديدة تظهر هنا بانتظار المراجعة. يمكنك اعتمادها أو رفضها أو حذفها.</p><div id="xReviews" class="scroll">جارٍ تحميل التقييمات...</div></section><section class="extra-admin" data-admin-view="support"><h2>💬 إدارة تذاكر الدعم</h2><div id="xTickets" class="scroll">جارٍ التحميل...</div></section>';
 host.appendChild(el);
 const nav=document.createElement("nav");nav.className="admin-nav";nav.setAttribute("aria-label","أقسام لوحة الإدارة");
 nav.innerHTML='<button type="button" data-admin-tab="overview">📊 الرئيسية</button><button type="button" data-admin-tab="product-form">➕ إضافة منتج</button><button type="button" data-admin-tab="products">🎮 المنتجات</button><button type="button" data-admin-tab="orders">📦 الطلبات</button><button type="button" data-admin-tab="payments">💳 المدفوعات</button><button type="button" data-admin-tab="reviews">⭐ التقييمات</button><button type="button" data-admin-tab="support">💬 الدعم</button>';
 if(status)status.insertAdjacentElement("afterend",nav);else host.insertBefore(nav,host.firstChild);
 const views=Array.from(host.querySelectorAll("[data-admin-view]"));
 const activate=key=>{views.forEach(v=>v.classList.toggle("admin-view-hidden",v.dataset.adminView!==key));nav.querySelectorAll("[data-admin-tab]").forEach(b=>b.classList.toggle("active",b.dataset.adminTab===key));if(key==="reviews")loadReviews().catch(e=>{$("xReviews").textContent="تعذر تحميل التقييمات: "+e.message});if(key==="payments")loadPayments().catch(e=>{$("xPayments").textContent="تعذر تحميل المدفوعات: "+e.message})};
 nav.querySelectorAll("[data-admin-tab]").forEach(b=>b.addEventListener("click",()=>activate(b.dataset.adminTab)));
 activate("overview");loadExtra();
}
async function loadExtra(){const s=await getDocs(query(collection(db,"orders"),orderBy("createdAt","desc"),limit(100))),rows=s.docs.map(d=>({id:d.id,...d.data()}));$("xOrders").textContent=String(rows.length);$("xPaid").textContent=String(rows.filter(o=>o.paymentStatus==="approved").length);$("xPending").textContent=String(rows.filter(o=>o.paymentStatus==="awaiting_review").length);$("xRevenue").textContent=rows.filter(o=>o.paymentStatus==="approved").reduce((n,o)=>n+(Number(o.total)||0),0).toLocaleString("en-US");const t=await getDocs(query(collection(db,"supportTickets"),orderBy("createdAt","desc"),limit(100)));$("xTickets").innerHTML=t.empty?"لا توجد تذاكر.":'<table><tr><th>البريد</th><th>العنوان</th><th>الرسالة</th><th>الحالة</th><th>الرد</th></tr>'+t.docs.map(d=>{const x=d.data();return '<tr><td>'+esc(x.email)+'</td><td>'+esc(x.subject)+'</td><td>'+esc(x.message)+'</td><td><select data-xstatus="'+esc(d.id)+'"><option value="open" '+(x.status==="open"?"selected":"")+'>مفتوح</option><option value="answered" '+(x.status==="answered"?"selected":"")+'>تم الرد</option><option value="closed" '+(x.status==="closed"?"selected":"")+'>مغلق</option></select></td><td><input data-xreply="'+esc(d.id)+'" value="'+esc(x.reply||"")+'" placeholder="رد الإدارة"><button data-xsave="'+esc(d.id)+'">حفظ</button></td></tr>'}).join("")+'</table>'; $("xTickets").querySelectorAll("[data-xstatus]").forEach(e=>e.onchange=()=>updateDoc(doc(db,"supportTickets",e.dataset.xstatus),{status:e.value,updatedAt:serverTimestamp()}));$("xTickets").querySelectorAll("[data-xsave]").forEach(b=>b.onclick=async()=>{const id=b.dataset.xsave,reply=$("xTickets").querySelector('[data-xreply="'+id+'"]').value.trim(),ticket=t.docs.find(d=>d.id===id);if(!reply)return alert("اكتب الرد أولاً.");try{await updateDoc(doc(db,"supportTickets",id),{reply,status:"answered",updatedAt:serverTimestamp()});await addDoc(collection(db,"userNotifications",ticket.data().userId,"items"),{title:"رد جديد من الدعم",message:reply,read:false,createdAt:serverTimestamp()});await loadExtra()}catch(e){alert("تعذر الحفظ: "+e.message)}})}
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
    const order=rows.find(x=>x.id===id);
    if(order?.userId){try{await addDoc(collection(db,"userNotifications",order.userId,"items"),{title:next==="approved"?"تم تأكيد الدفع":"تعذر اعتماد إثبات الدفع",message:next==="approved"?"تم تأكيد استلام دفعتك للطلب رقم "+id+". سيبدأ تنفيذ الطلب وفق حالته.":"تمت مراجعة إثبات الدفع للطلب رقم "+id+" ولم تتم الموافقة عليه. يرجى التواصل مع الدعم للمساعدة.",read:false,createdAt:serverTimestamp()})}catch(notificationError){console.warn("Payment saved; notification failed:",notificationError)}}
    await loadPayments();
   }catch(e){alert("تعذر تحديث حالة الدفع: "+e.message);btn.disabled=false}
  });
 };
 $("xPaymentSearch").oninput=render;$("xPaymentFilter").onchange=render;render();
}
$("xPaymentRefresh").onclick=()=>loadPayments().catch(e=>alert("تعذر تحديث المدفوعات: "+e.message));

async function loadReviews(){const host=$("xReviews");if(!host)return;host.textContent="جارٍ تحميل التقييمات...";const s=await getDocs(query(collection(db,"storeReviews"),orderBy("createdAt","desc"),limit(200)));if(s.empty){host.textContent="لا توجد تقييمات حتى الآن.";return}host.innerHTML='<table><tr><th>العميل</th><th>التقييم</th><th>الملاحظات</th><th>التاريخ</th><th>الحالة</th><th>الإجراءات</th></tr>'+s.docs.map(d=>{const x=d.data(),date=x.createdAt?.toDate?x.createdAt.toDate().toLocaleString("ar-EG"):"—",status=x.status==="approved"?"معتمد":x.status==="rejected"?"مرفوض":"بانتظار المراجعة";return '<tr><td>'+esc(x.customerName)+'<br><small>'+esc(x.customerEmail)+'</small></td><td><span class="review-stars">'+("⭐".repeat(Math.max(0,Math.min(5,Number(x.rating)||0))))+'</span> ('+esc(x.rating)+'/5)</td><td><div class="review-comment">'+esc(x.comment||"بدون ملاحظات")+'</div></td><td>'+esc(date)+'</td><td>'+status+'</td><td><div class="review-actions"><button data-review-status="approved" data-review-id="'+esc(d.id)+'" '+(x.status==="approved"?"disabled":"")+'>اعتماد</button><button class="danger" data-review-status="rejected" data-review-id="'+esc(d.id)+'" '+(x.status==="rejected"?"disabled":"")+'>رفض</button><button class="danger" data-review-delete="'+esc(d.id)+'">حذف</button></div></td></tr>'}).join("")+'</table>';host.querySelectorAll("[data-review-status]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await updateDoc(doc(db,"storeReviews",b.dataset.reviewId),{status:b.dataset.reviewStatus,moderatedAt:serverTimestamp()});await loadReviews()}catch(e){alert("تعذر تحديث التقييم: "+e.message);b.disabled=false}});host.querySelectorAll("[data-review-delete]").forEach(b=>b.onclick=async()=>{if(!confirm("هل تريد حذف هذا التقييم نهائياً؟"))return;b.disabled=true;try{await deleteDoc(doc(db,"storeReviews",b.dataset.reviewDelete));await loadReviews()}catch(e){alert("تعذر حذف التقييم: "+e.message);b.disabled=false}})}

function addLoyaltyButtons(){const box=$("orders");if(!box)return;box.querySelectorAll("button[data-pay='approved']").forEach(async b=>{const id=b.dataset.id,row=b.closest("tr");if(!id||!row||row.dataset.extraActions==="1")return;row.dataset.extraActions="1";try{const snap=await getDoc(doc(db,"orders",id));if(!snap.exists())return;const data=snap.data(),td=row.cells[7]||row.lastElementChild;const notice=document.createElement("button");notice.textContent="إشعار العميل";notice.dataset.notify=id;notice.onclick=async()=>{notice.disabled=true;try{if(!data.userId)throw new Error("لا يوجد حساب عميل مرتبط بهذا الطلب.");await addDoc(collection(db,"userNotifications",data.userId,"items"),{title:"تحديث طلبك",message:"يوجد تحديث جديد على طلبك رقم "+id+". افتح صفحة طلباتي لمراجعة الحالة والتفاصيل.",read:false,createdAt:serverTimestamp()});notice.textContent="تم الإرسال"}catch(e){alert(e.message);notice.disabled=false}};td.appendChild(notice);if(data.paymentStatus!=="approved"||data.pointsAwarded)return;const award=document.createElement("button");award.textContent="منح 10 نقاط";award.dataset.award=id;award.onclick=async()=>{award.disabled=true;try{await runTransaction(db,async tx=>{const os=await tx.get(doc(db,"orders",id));if(!os.exists()||os.data().paymentStatus!=="approved"||os.data().pointsAwarded)throw new Error("تم منح النقاط مسبقاً أو لم يُعتمد الدفع.");const uid=os.data().userId;if(!uid)throw new Error("لا يوجد حساب مرتبط بالطلب.");tx.set(doc(db,"userProfiles",uid),{points:increment(10),updatedAt:serverTimestamp()},{merge:true});tx.set(doc(collection(db,"loyaltyLedger")),{userId:uid,orderId:id,points:10,createdAt:serverTimestamp()});tx.update(doc(db,"orders",id),{pointsAwarded:true,pointsAwardedAt:serverTimestamp(),updatedAt:serverTimestamp()})});award.textContent="تم منح النقاط"}catch(e){alert(e.message);award.disabled=false}};td.appendChild(award)}catch(e){row.dataset.extraActions="";console.warn(e)}})}

function addOrderFilters(){const orders=$("orders");if(!orders||$("xOrderSearch"))return;const bar=document.createElement("div");bar.style.cssText="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0";bar.innerHTML='<input id="xOrderSearch" placeholder="بحث برقم الطلب أو البريد أو Player ID" style="flex:1;min-width:180px"><select id="xOrderFilter"><option value="all">كل الطلبات</option><option value="awaiting_review">بانتظار الدفع</option><option value="approved">مدفوع ومعتمد</option><option value="rejected">مرفوض</option></select>';orders.parentElement.insertBefore(bar,orders);const apply=()=>{const term=$("xOrderSearch").value.trim().toLowerCase(),filter=$("xOrderFilter").value;orders.querySelectorAll("tr").forEach((row,i)=>{if(i===0)return;const text=row.textContent.toLowerCase(),status=row.cells[7]?.textContent||"";row.hidden=!!(term&&!text.includes(term))||!!(filter!=="all"&&!status.includes(filter))})};bar.querySelectorAll("input,select").forEach(el=>el.addEventListener("input",apply));bar.querySelectorAll("select").forEach(el=>el.addEventListener("change",apply));new MutationObserver(apply).observe(orders,{childList:true,subtree:true})}

let observer,booted=false;
function bootAdminExtensions(){
 const u=auth.currentUser,host=$("app");
 if(!u||u.email?.trim().toLowerCase()!=="sudanstore09@gmail.com"||!u.emailVerified||!host||host.classList.contains("hidden"))return;
 if(booted)return;
 try{
  addPanel();
  addOrderFilters();
  const box=$("orders");
  if(box){if(observer)observer.disconnect();observer=new MutationObserver(addLoyaltyButtons);observer.observe(box,{childList:true,subtree:true});addLoyaltyButtons()}
  booted=true;
 }catch(e){
  console.error("Admin extensions failed to initialize:",e);
  let error=$("adminExtensionError");
  if(!error){error=document.createElement("p");error.id="adminExtensionError";error.className="extra-admin";host.insertBefore(error,host.firstChild)}
  error.textContent="تعذر تشغيل أقسام الإدارة الإضافية: "+(e?.message||String(e));
 }
}
onAuthStateChanged(auth,()=>{bootAdminExtensions();});
const adminHost=$("app");
if(adminHost){
 new MutationObserver(()=>bootAdminExtensions()).observe(adminHost,{attributes:true,attributeFilter:["class"]});
}
document.addEventListener("DOMContentLoaded",bootAdminExtensions);
window.addEventListener("load",bootAdminExtensions);
setTimeout(bootAdminExtensions,500);
setTimeout(bootAdminExtensions,1500);
