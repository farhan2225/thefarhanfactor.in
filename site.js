/* Fill these in to switch things on. Leave '' to keep them off. */
const CONFIG={web3formsKey:'2e4f13f4-d5e5-4b39-99f2-df54c7916643',goatcounter:'thefarhanfactor',googleAnalytics:''};
(function(){
 const on=CONFIG.goatcounter||CONFIG.googleAnalytics;
 if(CONFIG.goatcounter){const s=document.createElement('script');s.async=1;s.src='https://gc.zgo.at/count.js';s.dataset.goatcounter='https://'+CONFIG.goatcounter+'.goatcounter.com/count';document.head.appendChild(s);
  const v=document.getElementById('visits');if(v)fetch('https://'+CONFIG.goatcounter+'.goatcounter.com/counter/TOTAL.json').then(r=>r.json()).then(d=>{v.textContent='Visitors: '+d.count}).catch(()=>{});}
 if(CONFIG.googleAnalytics){const s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+CONFIG.googleAnalytics;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CONFIG.googleAnalytics);}
 const p=document.getElementById('privacy');if(p&&on)p.textContent='This site counts visits to understand what people read. No personal details are collected.';
 const f=document.getElementById('cf');if(f)f.addEventListener('submit',async e=>{e.preventDefault();const s=document.getElementById('fs');
  if(!CONFIG.web3formsKey){const d=new FormData(f);if(d.get('company'))return;const subject=encodeURIComponent((d.get('topic')||'Hello')+' — message from thefarhanfactor.in');const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('message'));s.textContent='Opening your email app with the message ready to send.';location.href='mailto:rtrppfarhan3206@gmail.com?subject='+subject+'&body='+body;return}
  s.textContent='Sending...';const d=new FormData(f);d.append('access_key',CONFIG.web3formsKey);d.append('subject','Message from thefarhanfactor.in');
  try{const r=await fetch('https://api.web3forms.com/submit',{method:'POST',body:d});const j=await r.json();s.textContent=j.success?'Thank you. Your message was sent.':'Could not send. Please email rtrppfarhan3206@gmail.com.';if(j.success)f.reset()}catch(x){s.textContent='Could not send. Please email rtrppfarhan3206@gmail.com.'}});
})();
