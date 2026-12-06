(() => {
  'use strict';
  const id = 'G-2M9HDRJHTX', key = 'gg_analytics_consent_v1';
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const start = () => {
    if (loaded || choice !== 'yes') return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', {analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config', id, {allow_google_signals:false,allow_ad_personalization_signals:false});
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  };
  const event = name => { if (choice === 'yes' && loaded) window.gtag('event', name); };
  const clearCookies = () => {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', location.hostname, '.gravelandgritevents.com']) {
        document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '');
      }
    }
  };
  const init = () => {
    const panel = document.createElement('section');
    panel.setAttribute('aria-label','Analytics cookie preferences');
    panel.style.cssText = 'position:fixed;bottom:12px;left:12px;right:12px;max-width:520px;margin:auto;z-index:2000;background:#fff;color:#09493c;border:1px solid #09493c;border-radius:12px;padding:16px;box-shadow:0 4px 24px #0003;font:inherit;';
    panel.innerHTML = '<p style="margin:0 0 12px">We use optional analytics cookies to understand how our website is used. You can accept or decline. <a href="/privacy.html">Privacy &amp; cookies</a>.</p><div style="display:flex;gap:10px;flex-wrap:wrap"></div>';
    const controls = panel.lastElementChild;
    const button = (label, action) => { const b = document.createElement('button'); b.type='button'; b.textContent=label; b.style.cssText='font:inherit;padding:8px 14px;background:white;color:#09493c;border:1px solid #09493c;border-radius:6px;cursor:pointer'; b.addEventListener('click',action); return b; };
    const set = value => {
      choice = value;
      try { localStorage.setItem(key,value); } catch (_) {}
      if (value === 'yes') { if (loaded) { window['ga-disable-'+id]=false; window.gtag('consent','update',{analytics_storage:'granted'}); } else start(); }
      else { window['ga-disable-'+id]=true; if (loaded) window.gtag('consent','update',{analytics_storage:'denied'}); clearCookies(); }
      panel.hidden=true;
    };
    controls.append(button('Accept analytics',()=>set('yes')),button('Decline analytics',()=>set('no')));
    panel.hidden = choice === 'yes' || choice === 'no';
    document.body.append(panel);
    const settings = button('Cookie settings',()=>{panel.hidden=false;controls.firstElementChild.focus();});
    (document.querySelector('footer') || document.body).append(settings);
    document.addEventListener('submit', e => { if (e.target.matches('form.signup-form[action*="list-manage.com"]')) event('race_hq_signup_attempt'); });
    document.addEventListener('click', e => { const a=e.target.closest('a[href]'); if (!a) return; try { const u=new URL(a.href); if (/(^|\.)race-nation\.co\.uk$/.test(u.hostname)) event('ticket_booking_click'); } catch (_) {} });
    start();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
