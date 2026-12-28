const ID = 'G-MKPXEJT87B';
export const KEY = 'regline-design-analytics-consent';
const ORIGIN = 'https://design.regline.io';
const PAGE = ORIGIN + '/';
const allowedHashes = new Set(['', '#', '#main', '#assets', '#guidelines', '#foundations']);
export function eligible(location) {
  return location.origin === ORIGIN && location.pathname === '/' &&
    location.search === '' && allowedHashes.has(location.hash);
}
export function choice(browser) {
  try { const v = browser.localStorage.getItem(KEY); return v === 'accepted' || v === 'denied' ? v : null; }
  catch { return null; }
}
export function controller(browser) {
  const disable = 'ga-disable-' + ID;
  let started = false;
  function stop(withdraw=false) {
    browser[disable] = true;
    if (!withdraw) return;
    try {
      for (const entry of browser.document.cookie.split(';')) {
        const name = entry.split('=')[0].trim();
        if (name === '_ga' || name.startsWith('_ga_')) {
          browser.document.cookie = `${name}=; Max-Age=0; Path=/; Secure; SameSite=Lax`;
        }
      }
    } catch { /* Collection is disabled independently of cookie deletion. */ }
  }
  function reconcile() {
    if (!eligible(browser.location) || choice(browser) !== 'accepted') { stop(); return false; }
    browser[disable] = false;
    if (started) return true;
    started = true;
    browser.dataLayer ??= [];
    browser.gtag ??= function(){ browser.dataLayer.push(arguments); };
    const context = {page_location:PAGE,page_path:'/',page_referrer:'',page_title:'Regline — Brand resources'};
    browser.gtag('js',new Date());
    browser.gtag('set',context);
    browser.gtag('config',ID,{...context,send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_flags:'SameSite=Lax;Secure'});
    browser.gtag('event','page_view',context);
    if (!browser.document.getElementById('regline-design-ga')) {
      const s=browser.document.createElement('script'); s.id='regline-design-ga'; s.async=true;
      s.referrerPolicy='no-referrer'; s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
      browser.document.head.append(s);
    }
    return true;
  }
  function select(value) {
    if (!eligible(browser.location) || !['accepted','denied'].includes(value)) return false;
    try { browser.localStorage.setItem(KEY,value); }
    catch { stop(value==='denied'); return false; }
    if (value==='denied') { stop(true); return true; }
    return reconcile();
  }
  return {reconcile,select,stop};
}
if (typeof window !== 'undefined') {
  const area=document.querySelector('#analytics-settings');
  if (area && eligible(window.location)) {
    const consent=controller(window);
    const panel=area.querySelector('section'), settings=area.querySelector('[data-settings]');
    function render(edit=false) {
      const allowed=eligible(window.location);
      area.hidden=!allowed;
      panel.hidden=!allowed || (!edit && choice(window)!==null);
      settings.hidden=!allowed || !panel.hidden;
    }
    area.addEventListener('click',event=>{
      const value=event.target.closest('button')?.dataset.choice;
      if(value) { consent.select(value);render(); }
      if(event.target.closest('[data-settings]')) render(true);
    });
    const refresh=()=>{consent.reconcile();render();};
    for(const name of ['hashchange','popstate','storage']) window.addEventListener(name,refresh);
    refresh();
  }
}
