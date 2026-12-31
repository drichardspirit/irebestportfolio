import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import './style.css'
import {createIcons, Moon, Sun, Grid2x2, X, House, User, FileText, Briefcase, Image, Send, Mouse, ArrowDown, Download, PenTool, Palette, Monitor, ChevronUp, GraduationCap, Calendar, Box, ArrowRight, ChevronLeft, ChevronRight, Phone, Mail, MapPin, ArrowUp, CheckCircle, Star} from 'lucide'
import {profile as p, skills, timeline, services, projects, reviews} from './content.js'

const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const icon = name => `<i data-lucide="${name}"></i>`
const icons = () => createIcons({icons:{Moon,Sun,Grid2x2,X,House,User,FileText,Briefcase,Image,Send,Mouse,ArrowDown,Download,PenTool,Palette,Monitor,ChevronUp,GraduationCap,Calendar,Box,ArrowRight,ChevronLeft,ChevronRight,Phone,Mail,MapPin,ArrowUp,CheckCircle,Star}})
const heading = (title,subtitle) => `<h2>${title}</h2><small>${subtitle}</small>`
const links = ['Home','About','Skills','Services','Portfolio','Contact']
const social = p.socials.map(([label,url],i)=>`<a href="${url}" aria-label="${label}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24">${[
'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v.2M11 17v-7m0 3a3 3 0 0 1 6 0v4"/>',
'<circle cx="12" cy="12" r="10"/><path d="M7 3q8 9 9 18M2 10q11 1 17-5M5 19q6-9 17-6"/>',
'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.1"/>'
][i]}</svg></a>`).join('')
const contact = `<a class="btn" href="#contact">Contact Me ${icon('send')}</a>`
const dots = list => list.map(([label],i)=>`<button aria-label="Show ${label}" data-index="${i}"></button>`).join('')
$('#app').innerHTML = `
<header><nav><a href="#home">${p.name}</a><div id="menu">${links.map((l,i)=>`<a href="#${l.toLowerCase()}">${icon(['house','user','file-text','briefcase','image','send'][i])}${i===5?'Contactme':l}</a>`).join('')}<button aria-label="Close menu">${icon('x')}</button></div>
<button id="theme" aria-label="Toggle dark mode">${icon('moon')}${icon('sun')}</button><button id="toggle" aria-label="Open menu" aria-controls="menu">${icon('grid-2x2')}</button></nav></header>
<main>
<section id="home"><div class="hero"><aside>${social}</aside>
<svg class="blob" viewBox="0 0 200 187"><clipPath id="shape"><path d="M190 36C207 66 201 108 179 139C157 170 118 192 86 185C54 178 30 142 15 105C0 69 -5 42 19 22C43 2 96 -5 132 3C159 8 180 18 190 36Z"/></clipPath><g clip-path="url(#shape)"><rect width="200" height="187"/><image href="/perfil.png" x="12" y="18" width="170"/></g></svg>
<div class="intro"><h1>Hi, I’am ${p.name}</h1><h3>${p.title}</h3><p>${p.intro}</p>${contact}</div></div>
<a class="scroll" href="#about">${icon('mouse')} Scroll down ${icon('arrow-down')}</a></section>
<section id="about">${heading('About Me','My introduction')}<div class="two"><img src="/about.jpg" alt="Portrait of ${p.name}"><div><p>${p.about}</p><div class="stats">${p.stats.map(([n,a,b])=>`<div><strong>${n}</strong>${a}<br>${b}</div>`).join('')}</div><a id="cv" class="btn" download="${p.name}-CV.txt">Download CV ${icon('download')}</a></div></div></section>
<section id="skills">${heading('Skills','My technical level')}<div class="two skill">${skills.map(([name,y,items],i)=>`<details name="skill" ${i===0?'open':''}><summary>${icon(['pen-tool','palette','monitor'][i])}<div><h3>${name}</h3>More than ${y} years</div>${icon('chevron-up')}</summary>${Object.entries(items).map(([label,v])=>`<div class="bar">${label}<span>${v}%</span><div style="--v:${v}%"></div></div>`).join('')}</details>`).join('')}</div></section>
<section id="qualification">${heading('Qualification','My personal journey')}<div class="tabs">${Object.keys(timeline).map((key,i)=>`<button>${icon(i?'briefcase':'graduation-cap')}${key}</button>`).join('')}</div><div class="timeline"></div></section>
<section id="services">${heading('Services','What I offer')}<div class="cards">${services.map(([name],i)=>`<article>${icon(['pen-tool','monitor','box'][i])}<h3>${name.replace(' ',' <br>')}</h3><button data-service="${i}">View More ${icon('arrow-right')}</button></article>`).join('')}</div></section>
<section id="portfolio">${heading('Portfolio','Most recent work')}<div class="slider"><button aria-label="Previous project">${icon('chevron-left')}</button><div class="slides" aria-live="polite">${projects.map(([name,desc],i)=>`<article class="slide"><div class="art art${i}">${name.split(' ')[0]}</div><div><h3>${name}</h3><p>${desc}</p><button class="btn" data-project="${i}">View Project ${icon('arrow-right')}</button></div></article>`).join('')}</div><button aria-label="Next project">${icon('chevron-right')}</button></div><div class="dots">${dots(projects)}</div></section>
<section class="banner"><div><h3>You have a new project?</h3><p>Let’s create a visual identity for your brand.</p>${contact}</div><img src="/project.png" alt=""></section>
<section id="testimonial">${heading('Testimonial','My clients saying')}<div class="reviews">${reviews.map(([name,quote],i)=>`<article><img src="/testimonial${i+1}.jpg" alt=""><div><h3>${name}</h3>Client</div><span>${icon('star').repeat(5)}</span><p>${quote}</p></article>`).join('')}</div><div class="dots">${dots(reviews)}</div></section>
<section id="contact">${heading('Contact Me','Get in touch')}<div class="reach"><div>${[['phone','Call Me',p.phone,'tel:'],['mail','Email',p.email,'mailto:'],['map-pin','Location',p.location,'']].map(([ic,label,value,url])=>`<div>${icon(ic)}<h3>${label}</h3>${url?`<a href="${url+value}">${value}</a>`:value}</div>`).join('')}</div>
<form><label>Name<input name="name" required></label><label>Email<input name="email" type="email" required></label><label>Project<input name="project" required></label><label>Message<textarea rows="6" name="message" required></textarea></label><button class="btn">Send Message ${icon('send')}</button><output></output></form></div></section>
</main><footer><div><div><h2>${p.name}</h2>${p.title}</div><a href="#services">Services</a><a href="#portfolio">Portfolio</a><a href="#contact">Contactme</a><aside>${social}</aside></div><small>© ${p.name}. All rights reserved</small></footer>
<a id="top" aria-label="Back to top" href="#home">${icon('arrow-up')}</a>
<dialog><button aria-label="Close">${icon('x')}</button><div></div></dialog>`

const menu = open => {
 $('#menu').classList.toggle('open',open)
 $('#toggle').setAttribute('aria-expanded',open)
}
$('#toggle').onclick=()=>menu(true)
$('#menu').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.body.classList.toggle('dark',localStorage.theme==='dark')
let themeTimer
$('#theme').onclick=()=>{
 document.body.classList.add('theme-changing')
 localStorage.theme=document.body.classList.toggle('dark')?'dark':'light'
 clearTimeout(themeTimer)
 themeTimer=setTimeout(()=>document.body.classList.remove('theme-changing'),320)
}
function track(){
 $('header').classList.toggle('raised',scrollY>50)
 $('#top').classList.toggle('show',scrollY>500)
 const active=all('#menu a').filter(a=>$(a.hash).getBoundingClientRect().top<150).pop()
 all('#menu a').forEach(a=>a.classList.toggle('active',a===active))
}
addEventListener('scroll',track,{passive:true})
track()
$('#cv').href='data:text/plain;charset=utf-8,'+encodeURIComponent(['Sample CV',p.name,p.title,p.email,p.about,...timeline.Work.map(row=>row.join(' | '))].join('\n\n'))
all('.tabs button').forEach(b=>b.onclick=()=>{
 all('.tabs button').forEach(tab=>tab.setAttribute('aria-pressed',tab===b))
 $('.timeline').innerHTML=timeline[b.textContent.trim()].map(([title,place,date])=>`<article><h4>${title}</h4>${place}<small>${icon('calendar')} ${date}</small></article>`).join('')
 icons()
})
$('.tabs button').click()
const modal=$('dialog')
$('dialog button').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
all('[data-service],[data-project]').forEach(b=>b.onclick=()=>{
 const service=services[b.dataset.service], project=projects[b.dataset.project]
 $('dialog div').innerHTML=service?`<h3>${service[0]}</h3>${service[1].map(item=>`<p>${icon('check-circle')} ${item}</p>`).join('')}`:
 `<h3>${project[0]}</h3>${b.closest('article').firstElementChild.outerHTML}<p>${project[2]}</p>`
 icons()
 modal.showModal()
})
function carousel(selector){
 const root=$(selector), items=[...root.querySelectorAll('article')], buttons=[...root.querySelectorAll('.dots button')]
 let current=0,start
 function render(n){
  current=(n+items.length)%items.length
  items.forEach((item,i)=>{
   const offset=(i-current+items.length)%items.length
   item.hidden=offset>=(selector==='#testimonial' && innerWidth>=768?2:1)
   item.style.order=offset
  })
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===current))
 }
 buttons.forEach((b,i)=>b.onclick=()=>render(i))
 root.querySelectorAll('.slider > button').forEach((b,i)=>b.onclick=()=>render(current+(i?1:-1)))
 root.ontouchstart=e=>start=e.touches[0].clientX
 root.ontouchend=e=>{const dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>50)render(current+Math.sign(dx))}
 addEventListener('resize',()=>render(current))
 render(0)
}
carousel('#portfolio')
carousel('#testimonial')
initMotion()

function initMotion(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 if(reduced.matches || !('IntersectionObserver' in window)) return

 // Keep the page visible by default. Only animate elements as they enter.
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting) continue
   observer.unobserve(target)
   if(reduced.matches) continue
   if(target.matches('.stats')) countUp(target)
   else target.classList.add('entered')
  }
 })
 all('main section:not(#home) > h2, #about .two, .skill, .tabs, .timeline, .cards article, .slider, .banner, .reviews, .reach, .stats, .bar div')
  .forEach(el=>observer.observe(el))
 all('.intro > *, .cards article').forEach(el=>{
  const index=[...el.parentElement.children].indexOf(el)
  el.style.setProperty('--delay',index*65+'ms')
 })

 function countUp(stats){
  const numbers=[...stats.querySelectorAll('strong')].map(el=>{
   const label=el.textContent
   return {el,label,digits:label.match(/^\d+/)?.[0]}
  }).filter(item=>item.digits)
  const start=performance.now()
  function tick(now){
   const t=reduced.matches?1:Math.min(1,Math.max(0,(now-start)/1400))
   for(const {el,label,digits} of numbers){
    const value=Math.floor(Number(digits)*(1-(1-t)**3))
    const text=t===1?label:String(value).padStart(digits.length,'0')+label.slice(digits.length)
    if(el.textContent!==text) el.textContent=text
   }
   if(t<1) requestAnimationFrame(tick)
  }
  tick(start)
 }
}
$('form').onsubmit=e=>{
 e.preventDefault()
 const f=Object.fromEntries(new FormData(e.target))
 $('output').textContent='Send the draft in your email app to finish. Preview address: '+p.email
 location.href='mailto:'+p.email+'?subject='+encodeURIComponent(f.project)+'&body='+encodeURIComponent(f.message+'\n\n'+f.name+'\n'+f.email)
}
