(function(d,w){
var U=['あなたの会社コード','あなたの個人コード','あなたのパスワード'];
var S='https://raw.githubusercontent.com/gomoraw/CYBERXEED-Auto-Login-Script/main/cyberxeed-mobile-form.js',P='MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEo4WfYde7iaE0ODpqwdwiLd3hAbZkibAnBkGKqIo+Ks3l3dLs4U4xCVflkzIbdmmrY5kFeqLY1GV15mdotecLbg==',K='cx-mobile-form',R=0,L=0,A=0,c='',q;
function al(){var e=[d.querySelector('input[name=company],input[placeholder*="Company Code"]'),d.querySelector('input[name=employee],input[placeholder*="Employee Code"]'),d.querySelector('input[name=password],input[placeholder*="Password"]'),d.querySelector('.btn-login')],s,i;if(L||e.some(function(x){return!x}))return;L=1;s=Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype,'value').set;for(i=0;i<3;i++){s.call(e[i],U[i]);e[i].dispatchEvent(new Event('input',{bubbles:1}))}e[3].click();return 1}
function aw(){if(A||U.some(function(x){return/^あなたの/.test(x)}))return;A=1;if(!al()){var m=new MutationObserver(function(){if(al())m.disconnect()});m.observe(d.documentElement,{childList:1,subtree:1});setTimeout(function(){m.disconnect()},1e4)}}
function by(x){return Uint8Array.from(atob(x),function(y){return y.charCodeAt(0)})}
function ck(t){var m=/^\/\/sig:([A-Za-z0-9+\/=]+)\n/.exec(t||''),b;if(!m)return Promise.resolve('');b=t.slice(m[0].length);return Promise.resolve().then(function(){return w.crypto.subtle.importKey('spki',by(P),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])}).then(function(k){return w.crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,by(m[1]),new TextEncoder().encode(b))}).then(function(o){return o?b:''}).catch(function(){return''})}
function rn(b){if(R||!b)return;R=1;var s=d.createElement('script');s.textContent=b;(d.head||d.documentElement).appendChild(s);s.remove();aw()}
try{c=w.localStorage.getItem(K)||''}catch(e){}
q=ck(c).then(rn);
fetch(S,{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(t){return Promise.all([ck(t),q]).then(function(a){if(a[0]&&t!==c)try{w.localStorage.setItem(K,t)}catch(e){}rn(a[0])})}).catch(function(){}).then(function(){return q}).then(aw);
setTimeout(aw,4e3)
}(document,window));
