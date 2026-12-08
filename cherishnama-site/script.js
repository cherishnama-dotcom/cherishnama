// nav scroll state
const nav=document.getElementById('nav');
if(nav) addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>60));

// mobile menu
const toggle=document.getElementById('toggle'),navlinks=document.getElementById('navlinks');
if(toggle&&navlinks){
  toggle.onclick=()=>navlinks.classList.toggle('open');
  navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navlinks.classList.remove('open')));
}

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// parallax hero text (home only)
const hinner=document.querySelector('.hero .hero-inner'),heroEl=document.querySelector('.hero');
if(hinner&&heroEl){
  heroEl.addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);hinner.style.transform=`translate(${x*14}px,${y*10}px)`});
}

// floating petals (home hero only)
const homeHero=document.getElementById('home');
if(homeHero){
  const chars=['❀','❉','✿'];
  for(let i=0;i<9;i++){const p=document.createElement('div');p.className='petal';p.textContent=chars[i%3];
    p.style.left=Math.random()*100+'%';p.style.fontSize=(12+Math.random()*14)+'px';
    p.style.animationDuration=(10+Math.random()*10)+'s';p.style.animationDelay=(Math.random()*10)+'s';homeHero.appendChild(p)}
}

// faq
document.querySelectorAll('.faq-item').forEach(item=>{
  const q=item.querySelector('.faq-q');if(!q)return;
  q.onclick=()=>{
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i=>{i.classList.remove('open');const a=i.querySelector('.faq-a');if(a)a.style.maxHeight=null});
    if(!open){item.classList.add('open');const a=item.querySelector('.faq-a');a.style.maxHeight=a.scrollHeight+'px'}
  };
});

// inquiry form -> web3forms (ajax, stays on page)
const inq=document.getElementById('inquiry');
if(inq){
  const dateInput=inq.querySelector('input[name="Event date"]');
  const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  if(dateInput) dateInput.min=todayStr();
  inq.addEventListener('submit',e=>{
    e.preventDefault();
    const btn=inq.querySelector('button[type=submit]'),msg=inq.querySelector('.formmsg'),label=btn.textContent;
    if(dateInput&&dateInput.value&&dateInput.value<todayStr()){
      msg.hidden=false;msg.className='formmsg err';
      msg.textContent='Please pick an event date in the future.';
      return;
    }
    btn.disabled=true;btn.textContent='Sending...';
    const get=n=>{const el=inq.querySelector('[name="'+n+'"]');return el?el.value:''};
    const bc=inq.querySelector('[name="botcheck"]');
    const payload={
      name:get('Name'),
      contact:get('Email or phone'),
      eventType:get('Event type'),
      eventDate:get('Event date'),
      guests:get('Guest count'),
      message:get('Message'),
      botcheck:!!(bc&&bc.checked)
    };
    const ctrl=new AbortController(),to=setTimeout(()=>ctrl.abort(),15000);
    fetch('/api/inquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl.signal})
      .then(r=>r.json())
      .then(d=>{
        if(d.success){
          inq.reset();
          msg.hidden=false;msg.className='formmsg ok';
          msg.textContent='Thank you! We have received your inquiry and will reply within a day.';
        }else{throw new Error()}
      })
      .catch(()=>{
        msg.hidden=false;msg.className='formmsg err';
        msg.innerHTML='Could not send just now. Please WhatsApp us at <a href="https://wa.me/919815734131">+91 98157 34131</a>.';
      })
      .finally(()=>{clearTimeout(to);btn.disabled=false;btn.textContent=label});
  });
}

// fast page transitions
const pf=document.getElementById('pagefade');
document.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href');
  if(!href||href.startsWith('#')||href.startsWith('http')||href.startsWith('tel:')||href.startsWith('mailto:')||a.target==='_blank') return;
  a.addEventListener('click',e=>{e.preventDefault();if(pf)pf.classList.add('on');setTimeout(()=>{location.href=href},360)});
});
addEventListener('pageshow',()=>{if(pf)pf.classList.remove('on')});
