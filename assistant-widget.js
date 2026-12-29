(()=>{"use strict";
const css=document.createElement("style");
css.textContent=`
#arenaBotToggle{position:fixed;bottom:20px;left:18px;z-index:9998;border:0;border-radius:999px;padding:13px 18px;background:#e0ad35;color:#17130a;font:700 15px Tajawal,Arial;box-shadow:0 5px 22px #0008;cursor:pointer}
#arenaBot{position:fixed;left:16px;bottom:82px;width:min(360px,calc(100vw - 28px));height:min(490px,calc(100dvh - 115px));z-index:9999;background:#171717;color:#f7f2e7;border:1px solid #806322;border-radius:16px;box-shadow:0 12px 40px #000b;display:none;overflow:hidden;font-family:Tajawal,Arial,sans-serif}
#arenaBot.open{display:flex;flex-direction:column}#arenaBotHead{padding:13px 15px;background:#272116;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #57431d}
#arenaBotHead b{color:#f5c542}#arenaBotClose{background:none;color:#fff;border:0;font-size:22px;cursor:pointer}
#arenaBotMsgs{padding:12px;overflow:auto;flex:1;display:flex;flex-direction:column;gap:9px}
.arenaBotMsg{max-width:88%;padding:10px 12px;border-radius:12px;line-height:1.65;white-space:pre-wrap;font-size:14px}
.arenaBotMsg.bot{background:#292720;align-self:flex-start}.arenaBotMsg.user{background:#71531b;align-self:flex-end}
#arenaBotQuick{display:flex;gap:6px;flex-wrap:wrap;padding:0 10px 9px}
#arenaBotQuick button{background:#272116;color:#f5c542;border:1px solid #6a5222;border-radius:20px;padding:6px 9px;font:13px Tajawal;cursor:pointer}
#arenaBotForm{display:flex;gap:7px;padding:10px;border-top:1px solid #51401f}
#arenaBotInput{min-width:0;flex:1;background:#242424;color:white;border:1px solid #5b4b2b;border-radius:9px;padding:10px;font:14px Tajawal}
#arenaBotSend{background:#e0ad35;color:#17130a;border:0;border-radius:9px;padding:0 14px;font:700 14px Tajawal;cursor:pointer}
#arenaBotNote{font-size:10px;color:#aaa;text-align:center;padding:0 8px 7px}
`;
document.head.appendChild(css);
const toggle=document.createElement("button");toggle.id="arenaBotToggle";toggle.type="button";toggle.innerHTML='<svg width="25" height="25" viewBox="0 0 64 64" aria-hidden="true" style="vertical-align:middle;margin-left:7px"><path d="M32 7v7" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="5" r="4" fill="#fff2c2"/><rect x="10" y="17" width="44" height="36" rx="11" fill="#fff2c2" stroke="#17130a" stroke-width="3"/><rect x="17" y="25" width="30" height="16" rx="7" fill="#302719"/><circle cx="25" cy="33" r="3" fill="#f5c542"/><circle cx="39" cy="33" r="3" fill="#f5c542"/><path d="M24 47h16" stroke="#302719" stroke-width="3" stroke-linecap="round"/><path d="M5 30h5M54 30h5" stroke="#17130a" stroke-width="4" stroke-linecap="round"/></svg>مساعد Arena';
const panel=document.createElement("section");panel.id="arenaBot";panel.setAttribute("aria-label","مساعد Arena TopUp");panel.innerHTML='<div id="arenaBotHead"><div><b>مساعد Arena TopUp</b><div style="font-size:11px;color:#bbb">مساعدة فورية للعملاء</div></div><button id="arenaBotClose" type="button" aria-label="إغلاق">×</button></div><div id="arenaBotMsgs" aria-live="polite"></div><div id="arenaBotQuick"><button type="button" data-q="الأسعار">الأسعار</button><button type="button" data-q="طرق الدفع">طرق الدفع</button><button type="button" data-q="كيف أطلب؟">طريقة الطلب</button><button type="button" data-q="متابعة الطلب">متابعة طلب</button></div><form id="arenaBotForm"><input id="arenaBotInput" maxlength="300" placeholder="اكتب سؤالك هنا..." autocomplete="off"><button id="arenaBotSend" type="submit">إرسال</button></form><div id="arenaBotNote">مساعد آلي مجاني بإجابات فورية. للحالات الخاصة تواصل مع الدعم.</div>';
document.body.append(toggle,panel);
const $=id=>document.getElementById(id),wa="https://wa.me/201035179385";
function add(text,who){const m=document.createElement("div");m.className="arenaBotMsg "+who;m.textContent=text;$("arenaBotMsgs").appendChild(m);$("arenaBotMsgs").scrollTop=$("arenaBotMsgs").scrollHeight}
function norm(s){return String(s||"").toLowerCase().replace(/[أإآ]/g,"ا").replace(/[ىي]/g,"ي").replace(/[ة]/g,"ه").replace(/\s+/g," ").trim()}
function products(){return Array.isArray(window.arenaProducts)?window.arenaProducts:[]}
function answer(raw){
 const q=norm(raw),ps=products();
 if(/(سعر|اسعار|بكام|كم|price|تكلفه)/.test(q)){
  if(!ps.length)return "قائمة الأسعار لم تكتمل بعد أو لم يتم تحميلها. افتح صفحة الباقات بالموقع أو راسل الدعم للتأكد من السعر الحالي.";
  const matches=ps.filter(p=>q.length>8&&norm(p.name).split(" ").some(w=>w.length>2&&q.includes(w)));
  const list=matches.length?matches:ps;
  return "الأسعار المتاحة حالياً حسب قائمة المتجر:\n"+list.slice(0,matches.length?8:12).map(p=>"• "+p.name+": "+(p.sdg!=null?p.sdg+" جنيه سوداني":"")+(p.sdg!=null&&p.egp!=null?" / ":"")+(p.egp!=null?p.egp+" جنيه مصري":"")).join("\n")+(ps.length>list.length?"\nلعرض باقي الباقات افتح صفحة المنتجات بالموقع.":"");
 }
 if(/(دفع|تحويل|بنكك|فوري|اوكاش|ماي كاشي|وسيله الدفع)/.test(q))return "طرق الدفع المتاحة وتفاصيل الحساب تظهر لك عند اختيار الباقة وإتمام الطلب في صفحة المتجر. أرسل الطلب مع رقم العملية وصورة الإيصال، وانتظر مراجعة الإدارة قبل التنفيذ.";
 if(/(اطلب|طلب|اشتري|شراء|كيفيه الطلب|كيف اطلب)/.test(q))return "لطلب شحن: 1) سجّل الدخول. 2) اختر الباقة وأضفها للسلة. 3) أدخل بيانات اللاعب المطلوبة. 4) اختر وسيلة الدفع وأدخل المبلغ ورقم العملية وأرفق الإيصال. 5) أرسل الطلب وتابع حالته من صفحة طلباتي.";
 if(/(متابعه|حاله الطلب|طلبي|فين الطلب|رقم الطلب)/.test(q))return "يمكنك متابعة طلبك من صفحة «طلباتي» بعد تسجيل الدخول. ستظهر حالة الطلب وحالة مراجعة الدفع. إذا تأخر التحديث، أرسل رقم الطلب للدعم عبر واتساب: "+wa;
 if(/(الغاء|استرجاع|مشكله|مشكل|شكوى|ما وصل|لم يصل|خطا|خطأ|الدعم|موظف|مسؤول)/.test(q))return "حتى نراجع حالتك بدقة، تواصل مباشرة مع إدارة المتجر عبر واتساب، وأرسل رقم الطلب ووصف المشكلة: "+wa;
 if(/(سلام|مرحبا|اهلا|السلام عليكم|هاي|hello|hi)/.test(q))return "أهلاً بك في Arena TopUp! 👋 اسألني عن الأسعار أو طرق الدفع أو طريقة الطلب أو متابعة طلبك.";
 return "أقدر أساعدك في الأسعار وطرق الدفع وطريقة الطلب ومتابعة الطلبات. جرّب صياغة سؤالك بشكل مختلف، أو تواصل مع الدعم مباشرة: "+wa;
}
function send(v){const t=String(v||"").trim();if(!t)return;add(t,"user");$("arenaBotInput").value="";setTimeout(()=>add(answer(t),"bot"),120)}
toggle.addEventListener("click",()=>{panel.classList.toggle("open");if(panel.classList.contains("open")&&!$("arenaBotMsgs").children.length)add("أهلاً بك! أنا مساعد Arena TopUp. كيف أقدر أساعدك؟","bot")});
$("arenaBotClose").addEventListener("click",()=>panel.classList.remove("open"));
$("arenaBotForm").addEventListener("submit",e=>{e.preventDefault();send($("arenaBotInput").value)});
$("arenaBotQuick").addEventListener("click",e=>{const b=e.target.closest("button[data-q]");if(b)send(b.dataset.q)});
})();