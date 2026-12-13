/* Optional GA4. Set a real measurement ID to activate the consent controls. No personal data or report content sent. */
(function(){'use strict';
 const ID=''; // e.g. G-XXXXXXXXXX; leave empty until consent/privacy configuration is approved.
 const valid=/^G-[A-Z0-9]+$/.test(ID), keys=['resource','desires','visibility'], programs=['resource-v1','return-v1','visibility-v1'];
 const events=['funnel_view','report_generated','trial_click','story_download','story_share','link_share','link_copy','signup_created','account_verified','program_start','free_lesson_completed'];
 let ready=false;const get=(k)=>{try{return localStorage.getItem(k)}catch(_){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
 function allowed(){return valid&&get('ts_analytics_consent')==='yes';}
 function init(){if(!allowed())return false;if(ready)return true;ready=true;window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:''});const sc=document.createElement('script');sc.async=true;sc.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(sc);return true;}
 function track(event,p={}){if(!events.includes(event)||!init())return;const params={page_location:location.origin+location.pathname,page_referrer:''};if(keys.includes(p.funnel))params.funnel=p.funnel;if(programs.includes(p.program))params.program=p.program;if([1,2,3].includes(p.day))params.lesson_day=p.day;const q=new URLSearchParams(location.search),src=q.get('utm_source');if(['instagram','threads','tiktok','youtube','share','telegram'].includes(src))params.campaign_source=src;window.gtag('event',event,params);}
 function bindConsent(id,container,funnel){const input=document.getElementById(id),box=document.getElementById(container);if(!valid||!input||!box)return;box.hidden=false;input.checked=allowed();input.onchange=()=>{set('ts_analytics_consent',input.checked?'yes':'no');window['ga-disable-'+ID]=!input.checked;if(input.checked){init();if(funnel)track('funnel_view',{funnel});}};if(input.checked)init();}
 window.TSFunnel={track,bindConsent};
})();
