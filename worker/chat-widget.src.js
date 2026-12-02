(function(){
if(window.__mnChat)return;window.__mnChat=1;
var API='__API__',WA='https://wa.me/201021924181?text='+encodeURIComponent('السلام عليكم، عايز استفسر عن منتج');
var GREET='أهلاً بيك في محل منصور، أنا المساعد الآلي. قولي مشكلتك في الكهرباء أو السباكة وأنا أسألك كام سؤال أحدد العيب وأرشحلك الحل المناسب.';
var QUICK=['عندي ماسورة بتنقط، أعمل إيه؟','عايز لمبات ليد توفر','إيه الفرق بين القواطع؟'];
var host=document.createElement('div');host.id='mn-chat-host';host.style.cssText='position:fixed;z-index:2147483647;left:0;top:0;width:0;height:0';document.body.appendChild(host);
var root=host.attachShadow({mode:'open'});
root.innerHTML='<style>:host{all:initial}*{box-sizing:border-box;font-family:Cairo,Tajawal,system-ui,sans-serif}'+`
.chat-fab{position:fixed;right:20px;bottom:22px;z-index:41;display:flex;align-items:center;gap:8px;height:52px;padding:0 18px;border:0;border-radius:26px;background:linear-gradient(135deg,#f2b84b,#d99a1f);color:#0d1f38;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 10px 26px rgba(4,14,28,.35)}
.chat-fab .ic{font-size:22px}
.chat-panel[hidden]{display:none}.chat-panel{position:fixed;right:20px;bottom:22px;z-index:70;width:min(475px,calc(100vw - 24px));height:min(700px,calc(100dvh - 40px));display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:#fff;color:#15243a;box-shadow:0 24px 60px rgba(3,10,20,.5);border:1px solid rgba(242,184,75,.5)}
.chat-head{display:flex;align-items:center;justify-content:space-between;padding:7px 14px;background:linear-gradient(135deg,#0d1f38,#16365a);color:#fff;border-bottom:2px solid #f2b84b}
.chat-head b{display:block;font-size:14.5px;line-height:1.3}.chat-head small{color:#f2b84b;font-size:11px;line-height:1.2}
.chat-x{background:rgba(255,255,255,.14);color:#fff;border:0;width:28px;height:28px;border-radius:50%;font-size:13px;cursor:pointer}
.chat-body{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f4f7fb}
.chat-msg{max-width:86%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.7;white-space:pre-wrap;word-break:break-word}
.chat-msg.bot{align-self:flex-start;background:#fff;border:1px solid #e3e9f0;border-top-right-radius:4px}
.chat-msg.me{align-self:flex-end;background:#16365a;color:#fff;border-top-left-radius:4px}
.chat-quick{display:flex;flex-direction:column;gap:6px;align-items:flex-start}
.chat-quick button{background:#fff;border:1px solid #f2b84b;color:#7a5208;border-radius:14px;padding:7px 12px;font-size:13.5px;font-weight:700;cursor:pointer}
.chat-typing{display:flex;gap:5px;padding:14px}.chat-typing i{width:7px;height:7px;border-radius:50%;background:#9aa8b8;animation:chatdot 1s infinite}
.chat-typing i:nth-child(2){animation-delay:.15s}.chat-typing i:nth-child(3){animation-delay:.3s}
@keyframes chatdot{0%,80%,100%{opacity:.3}40%{opacity:1}}
.chat-foot{padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #e3e9f0}
.chat-wa{text-decoration:none;display:block;text-align:center;background:#1ca66b;color:#fff;border-radius:12px;padding:8px;font-size:13.5px;font-weight:800;margin-bottom:8px}
.chat-foot form{display:flex;gap:8px}
.chat-foot input{flex:1;min-width:0;border:1px solid #cfd8e3;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px}
.chat-foot form button{border:0;border-radius:12px;padding:0 16px;background:#0d1f38;color:#f2b84b;font-weight:800;font-family:inherit;cursor:pointer}
.chat-foot form button:disabled{opacity:.45}
.chat-note{display:block;margin-top:6px;color:#6b7a8d;font-size:11.5px;text-align:center}
.chat-cards{align-self:flex-start;flex-shrink:0;display:flex;gap:8px;max-width:100%;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:thin}
.chat-card{flex:0 0 auto;width:148px;background:#fff;border:1px solid #f2b84b;border-radius:12px;padding:8px 9px;display:flex;flex-direction:column;gap:6px}
.chat-card b{font-size:12.5px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:36px}
.chat-card .pr{color:#7a5208;font-weight:800;font-size:13px}
.chat-card .bt{display:flex;gap:5px;flex-wrap:wrap;margin-top:auto}
.chat-card button,.chat-card a{flex:1 1 100%;border:0;border-radius:9px;padding:6px 9px;font:inherit;font-size:12px;font-weight:800;cursor:pointer;text-decoration:none;text-align:center}
.chat-card .go{background:#0d1f38;color:#f2b84b}.chat-card .alt{background:#eef2f7;color:#16365a}
.chat-card button:disabled{opacity:.5}
@media (max-width:760px){
  .chat-fab{right:14px;bottom:calc(84px + env(safe-area-inset-bottom));height:48px;padding:0 14px;font-size:14px}
  .chat-panel{right:0;left:0;top:0;bottom:0;width:100%;height:100dvh;max-height:none;border-radius:0;border-width:0}
}

`+'</style>'
+'<button type="button" class="chat-fab" aria-label="اسأل مساعد منصور"><svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/></svg><span>اسأل المساعد</span></button>'
+'<div class="chat-panel" dir="rtl" role="dialog" aria-label="مساعد منصور" hidden><div class="chat-head"><div><b>مساعد منصور</b><small>مساعد آلي بالذكاء الاصطناعي</small></div><button type="button" class="chat-x" aria-label="إغلاق">✕</button></div><div class="chat-body"></div><div class="chat-foot"><a class="chat-wa" target="_blank" rel="noreferrer">عايز تشتري أو تسأل منصور؟ كلمه على واتساب</a><form><input maxlength="500" placeholder="اكتب سؤالك هنا…" aria-label="اكتب سؤالك"><button type="submit">إرسال</button></form><small class="chat-note">مساعد آلي وممكن يغلط. في الكهرباء والغاز استعين بفني.</small></div></div>';
var $=function(s){return root.querySelector(s)};
var fab=$('.chat-fab'),panel=$('.chat-panel'),body=$('.chat-body'),form=$('form'),inp=$('input'),sendBtn=$('form button');
$('.chat-wa').href=WA;
var msgs=[],busy=false;
function add(cls,text){var d=document.createElement('div');d.className='chat-msg '+cls;d.textContent=text;body.appendChild(d);body.scrollTop=body.scrollHeight;return d}
add('bot',GREET);
var q=document.createElement('div');q.className='chat-quick';QUICK.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=function(){send(t)};q.appendChild(b)});body.appendChild(q);
var pushed=false,pend=null;
function open(o){panel.hidden=!o;var wf=document.querySelector('.ms-wa-float');if(wf&&innerWidth<=760)wf.style.display=o?'none':'';fab.style.display=o?'none':'';if(o)setTimeout(function(){body.scrollTop=body.scrollHeight},0)}
function openChat(){if(!pushed){history.pushState({msChat:1},'');pushed=true}open(true)}
function closeChat(cb){if(pushed){pend=cb||null;history.back()}else{open(false);if(cb)cb()}}
window.addEventListener('popstate',function(){if(!pushed)return;pushed=false;open(false);var f=pend;pend=null;if(f)f()});
fab.onclick=openChat;$('.chat-x').onclick=function(){closeChat()};
form.onsubmit=function(e){e.preventDefault();send(inp.value)};
function egp(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})}
function guest(){try{var g=JSON.parse(localStorage.getItem('guest-id')||'{}').state||{};return g}catch(e){return {}}}
function addToCart(p){var g=guest();if(!p.id||!g.guestId)return Promise.reject();
return fetch('https://api.easy-orders.net/api/v1/cart-items/guest',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json, text/plain, */*','Currency-Id':g.currencyId||'',currencyId:g.currencyId||''},body:JSON.stringify({product_id:p.id,quantity:1,guest_id:g.guestId,metadata:{}})}).then(function(r){if(!r.ok)throw 0;
try{window.dispatchEvent(new Event('focus'));document.dispatchEvent(new Event('visibilitychange'))}catch(e){}})}
function openCart(){closeChat(function(){var b=document.querySelector('.ab-icon-btn.cart-btn')||document.querySelector('.ab-mobile-bottom-link-btn');if(b)b.click();else location.href='/cart'})}
function prodUrl(p){return p.slug?'/products/'+p.slug:'/products'}
function mkCard(p){var c=document.createElement('div');c.className='chat-card';
c.innerHTML='<b></b><span class="pr"></span><div class="bt"></div>';c.querySelector('b').textContent=p.name;c.querySelector('.pr').textContent=egp(p.price)+' جنيه';return c}
function cartBtnIn(c){var bt=c.querySelector('.bt');bt.innerHTML='';var b=document.createElement('button');b.type='button';b.className='go';b.textContent='افتح السلة';b.onclick=openCart;bt.appendChild(b)}
function cardsRow(list){var row=document.createElement('div');row.className='chat-cards';
list.forEach(function(p){var c=mkCard(p);var bt=c.querySelector('.bt');
var ab=document.createElement('button');ab.type='button';ab.className='go';ab.textContent='أضف للسلة';ab.onclick=function(){ab.disabled=true;doAdd(p,c,ab)};bt.appendChild(ab);
var a=document.createElement('a');a.className='alt';a.textContent='افتح المنتج';a.href=prodUrl(p);bt.appendChild(a);
row.appendChild(c)});
body.appendChild(row);body.scrollTop=body.scrollHeight;return row}
function doAdd(p,c,ab){addToCart(p).then(function(){if(c)cartBtnIn(c);else{var row=document.createElement('div');row.className='chat-cards';var cc=mkCard(p);cartBtnIn(cc);row.appendChild(cc);body.appendChild(row)}add('bot','اتضاف "'+p.name+'" للسلة ✅');body.scrollTop=body.scrollHeight}).catch(function(){if(ab)ab.disabled=false;add('bot','مقدرتش أضيفه لوحدي، افتح صفحة المنتج وأضفه من هناك.');var a=document.createElement('a');a.className='chat-card';a.style.cssText='align-self:flex-start;text-decoration:none;color:#0d1f38;font-weight:800;padding:8px 12px';a.href=prodUrl(p);a.textContent='افتح صفحة المنتج';body.appendChild(a);body.scrollTop=body.scrollHeight})}
function send(t){t=String(t||'').trim().slice(0,500);if(!t||busy)return;busy=true;sendBtn.disabled=true;inp.value='';if(q.parentNode)q.remove();
msgs.push({role:'user',text:t});add('me',t);
var typing=add('bot chat-typing','');typing.innerHTML='<i></i><i></i><i></i>';
fetch(API+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:msgs.slice(-10)})})
.then(function(r){return r.json().then(function(j){if(!r.ok)throw{status:r.status};return j})})
.then(function(j){typing.remove();var r=String(j.reply||'');msgs.push({role:'assistant',text:r});add('bot',r);
var plist=(j.products&&j.products.length?j.products:(j.product?[j.product]:[]));
if(plist.length){if(j.action==='add'){doAdd(plist[0],null,null)}else{cardsRow(plist)}}})
.catch(function(e){typing.remove();add('bot',e&&e.status===429?'الشات مشغول دلوقتي، جرّب كمان شوية أو كلم منصور على واتساب.':'مش قادر أرد دلوقتي. ممكن تكلم منصور على واتساب وهيساعدك.')})
.then(function(){busy=false;sendBtn.disabled=false});}
// سحب أفقي على الموبايل يقفل الشات
var tx=0,ty=0,tt=0,tOk=false;
panel.addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY;tt=Date.now();tOk=e.touches.length===1&&innerWidth<=760&&!(e.target&&e.target.closest&&e.target.closest('input,.chat-cards'))},{passive:true});
panel.addEventListener('touchend',function(e){if(!tOk)return;tOk=false;var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;if(Math.abs(dx)>=70&&Math.abs(dx)>2*Math.abs(dy)&&Date.now()-tt<700)closeChat()},{passive:true});
})();
