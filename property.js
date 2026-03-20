window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>60)
})

function toggleMobile(){
  document.getElementById('mobileMenu').classList.toggle('open')
}
function closeMobile(){
  document.getElementById('mobileMenu').classList.remove('open')
}

const revealEls=document.querySelectorAll('.reveal')
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting){
      e.target.classList.add('up')
      revealObs.unobserve(e.target)
    }
  })
},{threshold:0.1})
revealEls.forEach(el=>revealObs.observe(el))

function animateCounter(el){
  const target=parseInt(el.dataset.target)
  const prefix=el.dataset.prefix||''
  const suffix=el.dataset.suffix||''
  const duration=2000
  const step=target/duration*16
  let current=0
  const timer=setInterval(()=>{
    current=Math.min(current+step,target)
    el.textContent=prefix+Math.floor(current).toLocaleString()+suffix
    if(current>=target)clearInterval(timer)
  },16)
}
const statNums=document.querySelectorAll('.stat-num[data-target]')
const statsObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){animateCounter(e.target);statsObs.unobserve(e.target)}
  })
},{threshold:.5})
statNums.forEach(el=>statsObs.observe(el))

function filterProp(type,btn){
  document.querySelectorAll('.pf-btn').forEach(b=>b.classList.remove('active'))
  btn.classList.add('active')
  document.querySelectorAll('.prop-card').forEach(card=>{
    card.style.display=(type==='all'||card.dataset.type===type)?'block':'none'
  })
}

function toggleFaq(item){
  const wasOpen=item.classList.contains('open')
  document.querySelectorAll('.faq-item').forEach(f=>f.classList.remove('open'))
  if(!wasOpen)item.classList.add('open')
}

function handleCtaSubmit(){
  const email=document.getElementById('ctaEmail').value
  const btn=document.querySelector('.finalcta-form .btn')
  if(!email||!email.includes('@')){
    btn.textContent='Enter valid email'
    btn.style.background='#c0392b'
    setTimeout(()=>{btn.textContent='Book Free Call →';btn.style.background=''},2000)
    return
  }
  btn.textContent='Booked! ✓'
  btn.style.background='#1B5E20'
  document.getElementById('ctaEmail').value=''
  setTimeout(()=>{btn.textContent='Book Free Call →';btn.style.background=''},3000)
}

document.querySelector('.nl-btn').addEventListener('click',function(){
  const inp=this.previousElementSibling
  if(inp.value&&inp.value.includes('@')){
    this.textContent='✓ Joined'
    this.style.background='#1B5E20'
    inp.value=''
    setTimeout(()=>{this.textContent='Join →';this.style.background=''},3000)
  }
})

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'))
    if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'})}
  })
})
