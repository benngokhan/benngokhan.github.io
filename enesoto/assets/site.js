
const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('#navlinks');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'KAPAT ✕':'MENÜ ☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
const form=document.querySelector('#wa-form');if(form)form.addEventListener('submit',function(e){e.preventDefault();const data=new FormData(this);let text='Merhaba, Enes Oto Mekanik ile iletişime geçmek istiyorum.';for(const [key,label] of [['ad','Adım'],['arac','Araç'],['hizmet','İhtiyaç'],['mesaj','Mesaj']]){let v=String(data.get(key)||'').trim();if(v)text+='\n'+label+': '+v}window.open('https://wa.me/905417672554?text='+encodeURIComponent(text),'_blank','noopener')});
const slides=[...document.querySelectorAll('.gallery-slide')],dots=[...document.querySelectorAll('.gallery-dot')];if(slides.length){let current=0;const show=n=>{current=(n+slides.length)%slides.length;slides.forEach((s,i)=>s.hidden=i!==current);dots.forEach((d,i)=>{if(i===current)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});document.querySelector('#gallery-counter').textContent=(current+1)+' / '+slides.length};document.querySelector('#gallery-prev').addEventListener('click',()=>show(current-1));document.querySelector('#gallery-next').addEventListener('click',()=>show(current+1));dots.forEach(d=>d.addEventListener('click',()=>show(Number(d.dataset.index))))}
if(location.pathname==='/enesoto/'&&location.hash){const old={'#hizmetler':'hizmetler/','#hakkimizda':'hakkimizda/','#markalar':'hakkimizda/#markalar','#instagram-kareleri':'galeri/','#yorumlar':'yorumlar/','#iletisim':'iletisim/'};if(old[location.hash])location.replace('/enesoto/'+old[location.hash]);}

// Model seçimi: formu doldurduktan sonra kişiselleştirilmiş WhatsApp mesajı.
const modelDialog=document.querySelector('#model-dialog'), modelForm=document.querySelector('#model-form');
if(modelDialog&&modelForm&&typeof modelDialog.showModal==='function'){
  document.querySelectorAll('.sy-models a[data-model]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault(); modelForm.reset();modelForm.elements.model.value='SsangYong '+link.dataset.model;
    document.querySelector('#model-dialog-title').textContent=link.dataset.model+' araç bilgileri';
    modelDialog.showModal();document.querySelector('#model-year').focus();
  }));
  modelDialog.querySelector('.model-close').addEventListener('click',()=>modelDialog.close());
  modelDialog.addEventListener('click',event=>{if(event.target===modelDialog)modelDialog.close()});
  modelForm.addEventListener('submit',event=>{
    event.preventDefault();if(!modelForm.reportValidity())return;
    const d=new FormData(modelForm);let lines=['Merhaba, aracım hakkında bilgi almak istiyorum.','Araç: '+String(d.get('model')).trim(),'Model yılı: '+String(d.get('yil')).trim()];
    for(const [name,label] of [['km','Kilometre'],['motor','Motor / yakıt'],['sorun','Bakım ihtiyacı / sorun']]){const value=String(d.get(name)||'').trim();if(value)lines.push(label+': '+value)}
    window.open('https://wa.me/905417672554?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener');
    modelDialog.close();
  });
}

// JavaScript yüklendiğinde ayrı form sayfası da aynı mesajı oluşturur.
const fallbackForm=document.querySelector('#fallback-model-form');
if(fallbackForm){const selected=new URLSearchParams(location.search).get('model');if(selected&&[...fallbackForm.elements.model.options].some(o=>o.value===selected))fallbackForm.elements.model.value=selected;fallbackForm.addEventListener('submit',event=>{event.preventDefault();if(!fallbackForm.reportValidity())return;const d=new FormData(fallbackForm);let lines=['Merhaba, aracım hakkında bilgi almak istiyorum.','Araç: SsangYong '+String(d.get('model')).trim(),'Model yılı: '+String(d.get('yil')).trim()];for(const [name,label] of [['km','Kilometre'],['motor','Motor / yakıt'],['sorun','Bakım ihtiyacı / sorun']]){const value=String(d.get(name)||'').trim();if(value)lines.push(label+': '+value)}window.open('https://wa.me/905417672554?text='+encodeURIComponent(lines.join('\n')),'_blank','noopener')});}
