(function(d,w){
var U=['あなたの会社コード','あなたの個人コード','あなたのパスワード'];
var T='OK';
var S='https://raw.githubusercontent.com/gomoraw/CYBERXEED-Auto-Login-Script/main/eclocking-mobile.js',P='MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEo4WfYde7iaE0ODpqwdwiLd3hAbZkibAnBkGKqIo+Ks3l3dLs4U4xCVflkzIbdmmrY5kFeqLY1GV15mdotecLbg==',K='cx-eclocking',R=0,L=0,A=0,c='',q;
function al(){var g=function(x){return d.querySelector(x)},e=[g('input[name="company"]')||g('input[ng-reflect-name="companyCode"]')||g('input[placeholder*="会社コード"],input[placeholder*="Company"]'),g('input[name="employee"]')||g('input[ng-reflect-name="employeeCode"]')||g('input[placeholder*="個人コード"],input[placeholder*="Employee"]'),g('input[name="password"]')||g('input[type="password"]'),g('button.btn-login')||Array.from(d.querySelectorAll('button')).find(function(b){return/LOGIN|ログイン/i.test(b.textContent||'')})],s,i;if(L||e.some(function(x){return!x}))return;L=1;s=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set;for(i=0;i<3;i++){s.call(e[i],U[i]);['input','change','blur'].forEach(function(t){e[i].dispatchEvent(new Event(t,{bubbles:true,composed:true}))})}e[3].click();return 1}
function aw(){if(A||U.some(function(x){return/^あなたの/.test(x)}))return;A=1;if(!al()){var m=new MutationObserver(function(){if(al())m.disconnect()});m.observe(d.documentElement,{childList:1,subtree:1});setTimeout(function(){m.disconnect()},1e4)}}
function by(x){return Uint8Array.from(atob(x),function(y){return y.charCodeAt(0)})}
function ck(t){var m=/^\/\/sig:([A-Za-z0-9+\/=]+)\n/.exec(t||''),b;if(!m)return Promise.resolve('');b=t.slice(m[0].length);return Promise.resolve().then(function(){return w.crypto.subtle.importKey('spki',by(P),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])}).then(function(k){return w.crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,by(m[1]),new TextEncoder().encode(b))}).then(function(o){return o?b:''}).catch(function(){return''})}
function rn(b){if(R||!b)return;R=1;var s=d.createElement('script');s.textContent=b;(d.head||d.documentElement).appendChild(s);s.remove();aw()}
d.documentElement.dataset.cxTarget=T;
try{c=w.localStorage.getItem(K)||''}catch(e){}
q=ck(c).then(rn);
fetch(S,{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(t){return Promise.all([ck(t),q]).then(function(a){if(a[0]&&t!==c)try{w.localStorage.setItem(K,t)}catch(e){}rn(a[0])})}).catch(function(){}).then(function(){return q}).then(aw);
setTimeout(aw,4e3)
}(document,window));
