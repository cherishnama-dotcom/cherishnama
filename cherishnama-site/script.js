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

// inquiry form -> whatsapp (opens WhatsApp with the details pre-filled)
const inq=document.getElementById('inquiry');
if(inq){
  const WA='919815734131';
  const dateInput=inq.querySelector('input[name="Event date"]');
  const todayStr=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  if(dateInput) dateInput.min=todayStr();
  inq.addEventListener('submit',e=>{
    e.preventDefault();
    const msg=inq.querySelector('.formmsg');
    const get=n=>{const el=inq.querySelector('[name="'+n+'"]');return el?el.value.trim():''};
    if(dateInput&&dateInput.value&&dateInput.value<todayStr()){
      msg.hidden=false;msg.className='formmsg err';
      msg.textContent='Please pick an event date in the future.';
      return;
    }
    const lines=['Hi Cherishnama, I would like to plan an event.'];
    const add=(label,val)=>{if(val)lines.push(label+': '+val)};
    add('Name',get('Name'));
    add('Contact',get('Email or phone'));
    add('Event',get('Event type'));
    add('Date',get('Event date'));
    add('Guests',get('Guest count'));
    add('Details',get('Message'));
    const url='https://wa.me/'+WA+'?text='+encodeURIComponent(lines.join('\n'));
    window.open(url,'_blank');
    msg.hidden=false;msg.className='formmsg ok';
    msg.innerHTML='Opening WhatsApp with your details - just tap Send. If it does not open, <a href="'+url+'" target="_blank">click here</a> or message us at +91 98157 34131.';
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
