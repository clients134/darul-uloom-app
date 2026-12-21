/* ---------- start ---------- */
function monitor(){if(!S.get('in')||document.hidden)return;locate(false)}
setTheme(S.get('theme','sunrise'));
if(!S.get('in'))stack=[['login']];
applyFonts();applyUiFont();render();atLoad(lang()).then(()=>{render(true);atPrefetch()});readPerms();startLive();monitor();getQuran();loadFeed();loadBookFeed();
addEventListener('online',()=>{getQuran();loadFeed()});
setInterval(tickClock,1000);
document.addEventListener('visibilitychange',monitor);
navigator.permissions?.query({name:'geolocation'}).then(p=>p.onchange=()=>{lastTry=0;monitor()}).catch(()=>{});
setInterval(monitor,6e5);
setInterval(()=>{const c=$('#cd');if(c)c.textContent=next().left;tickAlerts()},1000);

/* Android (Capacitor): hardware back button follows in-app navigation */
if(window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App){Capacitor.Plugins.App.addListener('backButton',()=>{if(!window.appBack())Capacitor.Plugins.App.exitApp()})}
