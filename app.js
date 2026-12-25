const $=s=>document.querySelector(s), main=$('main'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const icon=(path,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`
const lotus='<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M30 35Q13 23 30 2Q47 23 30 35ZM30 35Q9 35 9 10Q26 13 30 35Q34 13 51 10Q51 35 30 35ZM30 35Q8 42 1 21Q12 20 20 29M30 35Q52 42 59 21Q48 20 40 29"/><circle cx="30" cy="21" r="2"/></svg>'
const heart=icon('M12 21L3 12C-3 4 7 0 12 7C17 0 27 4 21 12Z','heart'), arrow=icon('M2 12H22M15 5L22 12L15 19')
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const wheel=`<svg viewBox="-202 -202 404 404" class="wheel" aria-hidden="true" style="stroke-width:.8">${repeat(32,i=>`<g transform="rotate(${i*11.25})"><path d="M0 0Q-15 72 0 91Q15 72 0 0M0 88Q-29 120 0 153Q29 120 0 88M0 99Q-16 120 0 140Q16 120 0 99M0 151Q-34 169 0 198Q34 169 0 151M0 158Q-22 172 0 189Q22 172 0 158"/><circle cy="121" r="4"/><circle cy="174" r="6"/><path d="M0 40V80M0 144V156"/></g>`)}${[28,53,83,87,91,145,149,153,191,196,200].map(r=>'<circle r="'+r+'"/>').join('')}</svg>`
$('#brand').insertAdjacentHTML('afterbegin',lotus)
$('#saved').insertAdjacentHTML('afterbegin',heart)
let likes=new Set(),filter='All',saved=false,clock,notice
try{likes=new Set(JSON.parse(localStorage.vows||'[]'))}catch{}
function flash(msg){$('aside').textContent=msg;clearTimeout(notice);notice=setTimeout(()=>$('aside').textContent='',2500)}
function gallery(){
 main.className=''
 main.innerHTML=`<section class="intro">${wheel+wheel}<div class="line">The Indian Collection</div><h1>Wedding <em>Invitations</em></h1><nav>${['All',...weddings.map(w=>w[1])].map(f=>`<button class="${filter===f?'active':''}">${f}</button>`).join('')}</nav></section><section class="grid"></section><footer>Vows &nbsp; ✧ &nbsp; by hollowboat</footer>`
 $('nav').onclick=e=>{
 if(e.target.tagName!=='BUTTON')return
 $('.active').className='';filter=e.target.textContent;e.target.className='active';cards()}
 cards()
}
function cards(){
 $('#saved').setAttribute('aria-pressed',saved)
 $('.grid').innerHTML=weddings.filter(([id,t])=>(filter==='All'||filter===t)&&(!saved||likes.has(id))).map(([id,t,a,b,c,,,,,,,tone,pic],j)=>`
 <article style="--tone:${tone};animation-delay:${j*.07}s">
 <a class="tile" href="#${id}">${pic?'<img alt="" src="photos/'+pic+'.webp">':wheel}<span class="shade"></span>
 <span class="label">${lotus}<small>${t} · ${c}</small><strong>${a} <i>&amp;</i> ${b}</strong><span class="open">Open invitation ${arrow}</span></span></a>
 <button class="like" aria-label="Save ${t} design" aria-pressed="${likes.has(id)}" data-id="${id}">${heart}</button></article>`).join('')||'<p class="empty">No saved invitations here yet. Tap a heart to save one.</p>'
 $('.grid').onclick=e=>{
 let btn=e.target.closest('button');if(!btn)return
 let id=btn.dataset.id
 if(likes.has(id))likes.delete(id);else likes.add(id)
 btn.setAttribute('aria-pressed',likes.has(id))
 try{localStorage.vows=JSON.stringify([...likes])}catch{flash('Saved for this visit')}
 if(saved)cards()}
}
$('#saved').onclick=()=>{saved=location.hash?true:!saved;filter='All';if(location.hash)location.hash='';else {gallery();scrollTo(0,0)}}
$('#brand').onclick=()=>{filter='All';saved=false;if(!location.hash)gallery()}
function detail([id,t,a,b,c,date,start,later,venue,city,party,tone,pic,message]){
 const when=new Date(date+'T'+start+':00+05:30'),day=when.toLocaleDateString('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'})
 const time=s=> (+s.slice(0,2)%12||12)+s.slice(2)+(+s.slice(0,2)>=12?' PM':' AM')
 document.title=a+' & '+b+' · '+day
 main.className='detail';main.style.setProperty('--tone',tone)
 $('#saved').setAttribute('aria-pressed',false)
 main.innerHTML=`<a class="back" href="#">← All invitations</a>
 <section class="track"><div class="stage">
 ${repeat(22,i=>`<span class="petal" style="left:${i*4.6}%;animation-delay:-${i*1.73}s;animation-duration:${8+i%7}s"></span>`)}
 <div class="book" role="button" tabindex="0" aria-label="Open or close invitation">
 <div class="inside">${lotus}<small>${c}</small><h2>${a}<i>&amp;</i>${b}</h2><p>${message}</p><small>${day}<br><br>${city}</small></div>
 ${['left','right'].map(side=>`<div class="leaf ${side}"><div class="face">${wheel+wheel}</div><div class="face reverse">${wheel+wheel}</div></div>`).join('')}
 <div class="seal">${a[0]}&amp;${b[0]}</div></div>
 <button class="hint"><span>Scroll or tap to open</span>${icon('M12 2V22M5 15L12 22L19 15')}</button></div></section>
 <section class="schedule"><div class="photo">${pic?'<img src="photos/'+pic+'.webp" alt="">':wheel}</div>
 <div><div class="line">The celebration</div><h3>${day}</h3>
 <div class="event"><small>${time(start)} IST</small>${c}</div><div class="event"><small>${time(later)} IST</small>${party}</div>
 <p>${venue}<br>${city}, India</p>
 <div class="actions"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue+', '+city)}">View ceremony map ↗</a><button class="primary" id="calendar">Add to calendar</button><button id="share">Share invitation</button></div></div></section>
 <section class="end"><small id="timer"></small><h3>${a} &amp; ${b}</h3><button id="again">Replay invitation</button></section>`
 const track=$('.track'),stage=$('.stage'),left=$('.left'),right=$('.right'),seal=$('.seal'),hint=$('.hint'),book=$('.book')
 let p=0
 function paint(){
 const x=Math.max(0,Math.min(1,-track.getBoundingClientRect().top/(track.offsetHeight-stage.offsetHeight)*1.35))
 p=reduced?Number(x>.5):x
 let angle=(innerWidth<700?126:128)*p*p*(3-2*p)
 left.style.transform='rotateY('+(-angle)+'deg)'
 right.style.transform='rotateY('+angle+'deg)'
 seal.style.opacity=Math.max(0,1-p*6)
 hint.firstElementChild.textContent=p>.8?'Celebration details':'Scroll or tap to open'
 book.classList.toggle("unfolded",p>=.99)
 book.setAttribute('aria-expanded',p>.8)
 }
 window.onscroll=paint;window.onresize=paint;paint()
 const go=top=>scrollTo({top,behavior:reduced?'instant':'smooth'})
 const open=()=>go(track.offsetTop+(track.offsetHeight-stage.offsetHeight)*.83)
 book.onclick=()=>p>.8?go(0):open()
 book.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();book.click()}}
 hint.onclick=()=>p>.8?go($('.schedule').offsetTop-20):open()
 $('#again').onclick=()=>go(0)
 function tick(){
 let d=Math.floor((when-Date.now())/1000)
 $('#timer').textContent=d>0?Math.floor(d/86400)+' days · '+Math.floor(d/3600)%24+' hrs · '+Math.floor(d/60)%60+' min · '+d%60+' sec':'With love and gratitude'}
 tick();clock=setInterval(tick,1000)
 $('#share').onclick=async()=>{
 try{if(navigator.share)await navigator.share({title:document.title,url:location.href})
 else{await navigator.clipboard.writeText(location.href);flash('Invitation link copied')}}catch(e){if(e.name!=='AbortError')prompt('Copy invitation link',location.href)}}
 $('#calendar').onclick=()=>{
 const utc=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z'
 const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Hollowboat//Vows//EN','BEGIN:VEVENT','UID:'+date+id+'@vows.local','DTSTAMP:'+utc(new Date()),'DTSTART:'+utc(when),'DTEND:'+utc(new Date(+when+3600000)),'SUMMARY:'+a+' & '+b+' - '+c,'LOCATION:'+venue.replaceAll(',','\\,')+'\\, '+city,'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type:'text/calendar'}));link.download=id+'.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)}
}
function route(){
 clearInterval(clock);window.onscroll=window.onresize=null
 document.title='Vows · Indian Wedding Invitations'
 let w=weddings.find(w=>w[0]===location.hash.slice(1))
 if(w)detail(w);else gallery()
 scrollTo(0,0)
}
history.scrollRestoration='manual';window.onhashchange=route;route()
let audio,beat=0,loop
const music=$('#music')
function sound(on){music.innerHTML=icon('M3 10V14M7 6V18M12 3V21M17 7V17M21 10V14')+(on?'Sound on':'Sound off');music.setAttribute('aria-pressed',on)}
sound(false)
music.onclick=()=>{
 if(audio){clearInterval(loop);audio.close();audio=null;sound(false);return}
 audio=new AudioContext();sound(true)
 function pluck(hz,v){
 let osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
 osc.frequency.value=hz;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(v,t+.05);gain.gain.exponentialRampToValueAtTime(.0001,t+3)
 osc.connect(gain).connect(audio.destination);osc.start();osc.stop(t+3)}
 function play(){
 if(beat%8===0)pluck([146.83,110,98,110][beat/8],.068)
 let note=[0,4,7,9,12,9,7,null,2,4,7,4,2,0,null,null,7,9,12,14,16,14,12,9,7,4,2,4,0,null,null,null][beat]
 if(note!==null)pluck(293.66*2**(note/12),.052)
 beat=(beat+1)%32}
 play();loop=setInterval(play,480)}
