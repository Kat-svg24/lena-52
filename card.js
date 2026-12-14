const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),music=$('#music'),song=$('#song')
const reasons=["За твоё чувство юмора, которое спасает всегда.","За умение радоваться простым вещам.","За то, что с тобой никогда не скучно.","За лёгкость на подъём и смелые идеи.","За твою мудрость без занудства.","За умение всегда оставаться собой.","За твою внутреннюю силу и стойкость.","За искренность — с тобой не нужно притворяться.","За светлый оптимизм в любой день.","За твою женственность, вкус и шарм.","За понимание с полуслова.","За разговоры, после которых легко на душе.","За умение слушать и слышать.","За поддержку в самый нужный момент.","За наши шутки, понятные только нам.","За то, что можно и хохотать, и молчать.","За годы дружбы, сделавшие нас ближе.","За доверие без страха осуждения.","За искреннюю радость моим успехам.","За честность, сказанную мягко и вовремя.","За твой отменный вкус во всём.","За тепло и уют рядом с тобой.","За умение находить выход из тупика.","За твою улыбку и блеск в глазах.","За талант делать праздник из будней.","За твою заботу о близких.","За умение сказать: «Выдохни, всё решим».","За твою энергию в 52, как в двадцать.","За смелость пробовать новое.","За твоё большое и доброе сердце.","За наши встречи. Чай мы, конечно, не пьём, но традиции соблюдаем.","За моменты, которые вспоминаем со смехом.","За все наши будущие планы и дороги.","За случайные, но самые душевные посиделки.","За готовность поддержать любой хороший кипиш.","За нашу общую копилку смешных историй.","За то, что с тобой время летит незаметно.","За ощущение надёжного плеча рядом.","За то, что ты делаешь мою жизнь ярче.","За пройденные вместе огонь, воду и веселье.","За твою невероятную харизму.","За умение красиво жить и ценить момент.","За интуицию, которая почти не подводит.","За щедрость твоей души.","За то, как ты умеешь вдохновлять.","За твоё спокойствие в нужную минуту.","За твою огромную любовь к жизни.","За то, что с тобой легко дышится.","За неповторимость — такой больше нет.","За то, что цифра 52 тебе очень идёт!","За всё светлое, что ты приносишь в этот мир.","Просто за то, что ты есть в моей жизни, Ленка!"]
const titles='|Волшебный сад|Твои ценности|Театр на двоих|Книга воспоминаний|Праздник среди будней|Секрет твоей молодости|Наши встречи|Наши приключения|Ты моё солнце|Загадай желание|Просто потому, что ты есть'.split('|')
const hints='|Коснись пиона|Добавь блеска ✨|Раздвинь занавес|Открой книгу|Чокнемся?|Нажми на распылитель|Попьём чайку?|Сотри иней|Зажги солнце|Отпусти фонарики|Задуй свечи'.split('|')
let n=0,on=true,timer,done=false,chime
function status(playing){
 music.classList.toggle('off',!playing)
 music.setAttribute('aria-label',playing?'Выключить музыку':'Включить музыку')
 music.setAttribute('aria-pressed',String(playing))
}
status(false)
function play(){
 on=true
 if(song.error)song.load()
 if(song.ended)song.currentTime=0
 song.play().catch(e=>{if(e.name!=='AbortError'){on=false;status(false)}})
}
song.onplaying=()=>status(true)
song.onpause=()=>status(false)
song.onended=()=>{on=false;status(false)}
music.onclick=()=>{if(song.paused)play();else{on=false;song.pause()}}

function clink(){
 const glasses=document.querySelectorAll('.flute')
 if(!glasses.length||glasses[0].getAnimations().length)return
 glasses.forEach((g,i)=>g.animate([0,-6,4.45,0.5,0].map((deg,j)=>({transform:'translateY('+[0,-17,-34,-15,0][j]+'px) rotate('+deg*(i?-1:1)+'deg)',offset:[0,.2,.43,.59,1][j]})),{duration:970,easing:'linear'}))
 setTimeout(()=>{if(glasses[0].isConnected)burst($('#photo'),'bubbles',.49,.15)},417)
 if(!on)return
 try{
 chime=chime||new AudioContext();chime.resume()
 ;[1290,1980,2910,4050].forEach((freq,i)=>{
 const osc=chime.createOscillator(),gain=chime.createGain(),t=chime.currentTime+.417
 osc.frequency.value=freq;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.05/(i+1),t+.004);gain.gain.exponentialRampToValueAtTime(.0001,t+1.5)
 osc.connect(gain).connect(chime.destination);osc.start(t);osc.stop(t+1.55)
 })
 }catch{}
}
function flutes(pic){
 const outline='M174 99 Q218 91 266 99 C285 238 273 267 234 326 Q223 341 225 462 Q226 485 252 489 Q294 494 287 512 Q217 535 150 512 Q144 495 181 490 Q210 485 211 464 L211 357 C211 302 149 291 174 99Z'
 pic.insertAdjacentHTML('beforeend','<svg viewBox="0 0 600 1066" style="width:100%;display:block"><defs><clipPath id="cut"><path d="'+outline+'"/><path transform="translate(152)" d="'+outline+'"/></clipPath><clipPath id="leftG"><path d="'+outline+'"/></clipPath><clipPath id="rightG"><path transform="translate(152)" d="'+outline+'"/></clipPath></defs><g clip-path="url(#cut)"><image href="5.webp" x="-4900" y="0" width="10600" height="1066" preserveAspectRatio="none"/></g>'+['leftG','rightG'].map((id,i)=>'<g class="flute" style="transform-origin:'+(218+i*152)+'px 504px" clip-path="url(#'+id+')"><image href="5.webp" width="600" height="1066" preserveAspectRatio="none"/></g>').join('')+'</svg>')
}
function lanterns(){
 if(document.querySelectorAll('.lantern').length>20)return
 for(let i=0;i<15;i++){
 let el=document.createElement('button');el.className='lantern';el.setAttribute('aria-label','Взорвать фонарик');el.style.left=7+((i*37+R()*6)%76)+'vw';document.body.append(el)
 const pop=()=>{if(!el.isConnected)return;let r=el.getBoundingClientRect();el.remove();fireworks(r.left+r.width/2,r.top+r.height/2,Math.min(innerWidth*.4,185),0,i%6)}
 el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();pop()};el.onclick=pop
 el.animate([{transform:'translateY(0)',opacity:0},{opacity:1,offset:.12},{transform:'translate('+((Math.random()-.5)*95)+'px,-120dvh) scale(.88)',opacity:.84}],{fill:'both',duration:8000+Math.random()*2100,delay:i*310}).onfinish=()=>el.remove()
 }
}
let snowTile
function makeSnow(){
 if(snowTile)return snowTile
 snowTile=document.createElement('canvas');snowTile.width=snowTile.height=400
 let ctx=snowTile.getContext('2d')
 ctx.fillStyle='#cee7ffe0';ctx.fillRect(0,0,400,400);ctx.fillStyle='#fff'
 for(let i=0;i<600;i++){
 ctx.globalAlpha=.12+Math.random()*.5
 ctx.beginPath();ctx.arc(Math.random()*400,Math.random()*400,.4+Math.random()*1.7,0,Math.PI*2);ctx.fill()
 }
 for(let sz of [11,18,26,34]){
 ctx.font=sz+'px serif'
 for(let j=0;j<14;j++){ctx.globalAlpha=.18+Math.random()*.4;ctx.fillText('❄',Math.random()*(400-sz),sz+Math.random()*(400-sz))}
 }
 return snowTile
}
function frost(art,hint){
 const c=document.createElement('canvas');c.className='frost';art.append(c)
 let w=c.width=800,h=c.height=Math.round(w*art.clientHeight/art.clientWidth),g=c.getContext('2d',{willReadFrequently:true}),last=null,drag=false
 g.fillStyle=g.createPattern(makeSnow(),'repeat');g.fillRect(0,0,w,h)
  g.globalCompositeOperation='destination-out'
 function wipe(e){
 let r=c.getBoundingClientRect(),x=(e.clientX-r.left)*w/r.width,y=(e.clientY-r.top)*h/r.height
 g.beginPath();g.lineWidth=140;g.lineCap='round';g.moveTo(...(last||[x,y]));g.lineTo(x+.1,y);g.stroke();last=[x,y]
 }
 c.onpointerdown=e=>{drag=true;c.setPointerCapture(e.pointerId);wipe(e)}
 c.onpointermove=e=>{if(drag)wipe(e)}
 c.onpointerup=c.onpointercancel=()=>{drag=false;last=null;const data=g.getImageData(0,0,w,h).data;let count=0;for(let i=3;i<data.length;i+=124)if(data[i]<20)count++;if(count*124>data.length*.55&&!done)hint.click()}
 c.onclick=e=>e.stopPropagation()
}
$('#close').onclick=()=>dlg.close()
dlg.onclose=clearSky
function champagne(){
 const glass='<path d="M-59 32 Q-54 95 -8 102 Q-3 105 -3 122 L-3 191 Q-3 207 -34 209 Q-49 215 0 217 Q49 215 34 209 Q3 207 3 191 L3 122 Q3 105 8 102 Q54 95 59 32Z" fill="url(#crystal)" stroke="#fff4d9"/><path d="M-55 49 Q-43 99 0 99 Q43 99 55 49 Q0 44 -55 49" fill="url(#brut)"/><ellipse cy="49" rx="55" ry="3" fill="#ffefb6"/><ellipse cy="32" rx="59" ry="4" fill="none" stroke="#ffe2a3" stroke-width="2"/><path d="M-49 39 Q-41 77 -20 89 M48 40 Q46 59 39 66 M-22 212 H14" fill="none" stroke="white" opacity=".8" stroke-width="3"/>'+Array.from({length:34},()=>'<circle cx="'+(R()-.5)*68+'" cy="75" r="'+(.6+R()*1.35)+'" fill="#fffde7"><animate attributeName="cy" values="79;50" dur="'+(.8+R())+'s" begin="-'+R()*2+'s" repeatCount="indefinite"/></circle>').join('')
 const pair='<svg class="pair" viewBox="0 0 340 234" aria-hidden="true"><defs><linearGradient id="crystal">'+['#fff9','#bcdeff33','#fefeffaa','#91c1e622','#fff9'].map((c,i)=>'<stop offset="'+i/4+'" stop-color="'+c+'"/>').join('')+'</linearGradient><linearGradient id="brut"><stop stop-color="#b35c17"/><stop offset=".27" stop-color="#ffe394"/><stop offset=".63" stop-color="#efac3d"/><stop offset="1" stop-color="#fff5aa"/></linearGradient></defs>'+[92,248].map((x,i)=>'<g transform="translate('+x+' 0)"><g style="transform-origin:0px 210px;--angle:'+(i?-6:6)+'deg">'+glass+'</g></g>').join('')+'</svg>'
 popup('','<span>Люблю, когда пробка от чая летит в потолок!</span><span>Чай мы, конечно, не пьём, но традиции соблюдаем.</span><strong>За нас!</strong>',false,true)
 const box=$('.toast')
 box.innerHTML=pair+'<div class="neck"></div><i class="cork"></i>'
 $('section').scrollTop=0
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 for(let i=0;i<104;i++){
 const bubble=i<44,el=document.createElement('i'),size=bubble?4+R()*17:2+R()*5,v=(R()-.5)*360,h=50+R()*157
 el.className=bubble?'fizz':'drop'
 el.style.width=size+'px';el.style.height=size*(bubble?1:1.75)+'px'
 box.append(el)
 const keys=Array.from({length:17},(_,j)=>{
 let t=j/16
 return {opacity:Math.min(1,5*(1-t)),transform:'translate('+(v*t+(bubble?Math.sin(9*t+i)*11:0))+'px,'+ (bubble?-t*(h+60):(-4*h*t*(1-t)+80*t*t))+'px) rotate('+Math.atan2(v,4*h*(1-2*t))*57+'deg)'}
 })
 el.animate(keys,{duration:bubble?1200+R()*1500:700+R()*650,delay:345+R()*(bubble?700:180),fill:'forwards'}).onfinish=()=>el.remove()
 }
}
function popup(title,body,book=false,tea=false){
 clearSky()
 $('section').innerHTML=(tea?'<div class="toast"></div>':'')+'<p class="'+(tea?'message cheers':'message')+'">'+body+'</p>'+(book?'<button id="letter" aria-label="Открыть письмо"><b>♥</b></button><p id="note">Леночка, это тебе…</p><button class="gold" id="listen">Открой письмо</button><br><button style="margin-top:20px" onclick="dlg.close()">Вернуться к книге</button>':'<button class="gold" onclick="dlg.close()">Вернуться</button>')
 dlg.showModal()
 if(book){
 const btn=$('#listen'),letter=$('#letter')
 btn.onclick=letter.onclick=()=>{
 letter.classList.add('open');clearSky();btn.textContent='Ещё раз'
 $('#note').textContent='Как же мне повезло, что однажды мы встретились…'
 clearTimeout(timer);timer=setTimeout(()=>{if(dlg.open&&letter.isConnected)hearts(letter)},530)
 }
 }}
const R=Math.random, tau=2*Math.PI
let painters=[],frame=0,scene=0
const layer=document.createElement('canvas'),pen=layer.getContext('2d')
layer.className='air';layer.setAttribute('aria-hidden','true')
function fit(){
 let d=Math.min(devicePixelRatio||1,2)
 layer.width=innerWidth*d;layer.height=innerHeight*d;pen.setTransform(d,0,0,d,0,0)
}
fit();window.addEventListener('resize',fit)
function clearSky(){painters=[];cancelAnimationFrame(frame);frame=0;layer.remove();pen.clearRect(0,0,innerWidth,innerHeight)}
function tick(now){
 pen.clearRect(0,0,innerWidth,innerHeight)
 painters=painters.filter(o=>{let u=(now-o.start)/o.life;if(u<0)return true;if(u>=1)return false;pen.save();o.draw(pen,u);pen.restore();return true})
 frame=painters.length?requestAnimationFrame(tick):0
 if(!frame)layer.remove()
}
function run(life,delay,draw){
 if(!layer.isConnected)(dlg.open?dlg:document.body).append(layer)
 painters.push({life,start:performance.now()+delay,draw})
 if(!frame)frame=requestAnimationFrame(tick)
}
const palette=['#ffc455','#f68ab8','#83d9ff','#ff9973','#d5a5ff','#fff1bb']
function halo(g,x,y,r,color){
 const grad=g.createRadialGradient(x,y,0,x,y,r);grad.addColorStop(0,color);grad.addColorStop(1,color.slice(0,7)+'00');g.fillStyle=grad;g.fillRect(x-r,y-r,2*r,2*r)
}
const wingPath=new Path2D('M0 0 C8 -10 23 -21 19 -8 Q18 0 9 2 C20 7 11 20 5 12 Q2 9 0 0Z')
const heartPath=new Path2D('M0 8 C-18 -4 -6 -13 0 -6 C6 -13 18 -4 0 8Z')
function butterflies(x,y,count,delay=0){
 for(let i=0;i<count;i++){
 let a=tau*(i+R())/count,s=.5+R()*.8,dx=Math.cos(a)*Math.min(290,innerWidth*.62),dy=Math.sin(a)*160-140,color=palette[i%6],phase=R()*6
 run(2200+R()*1300,delay+i*40,(g,u)=>{
 let t=1-(1-u)**1.7;g.globalAlpha=Math.min(1,u*10,(1-u)*4);g.translate(x+dx*t+Math.sin(10*u+phase)*26*t,y+dy*t+Math.sin(9*u)*16-85*u*u)
 g.rotate(.45*Math.sin(9*u+phase)+dx/420);g.scale(s,s)
 g.strokeStyle='#ffedb9';g.lineWidth=.85;g.beginPath();g.moveTo(-4,-9);g.quadraticCurveTo(0,-8,0,8);g.quadraticCurveTo(0,-8,4,-9);g.stroke()
 for(let dir of [-1,1]){
 g.save();g.scale(dir*(.16+.84*Math.abs(Math.sin(u*29+phase))),1)
 let grad=g.createLinearGradient(0,0,18,0);grad.addColorStop(0,'#ffecb6');grad.addColorStop(.65,color);grad.addColorStop(1,'#563065');g.fillStyle=grad;g.fill(wingPath);g.stroke(wingPath)
 g.fillStyle='#fffaed';for(let j=0;j<4;j++){g.beginPath();g.arc(16-j,-9+j*2,1,0,tau);g.fill()}
 g.restore()}
 })
 }}
function hearts(el){
 let r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,k=Math.min(9,innerWidth/42,innerHeight/80)
 butterflies(x,y,24)
 for(let i=0;i<94;i++){
 let a=tau*i/94,dx=k*16*Math.sin(a)**3,dy=-k*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)),bend=(R()-.5)*250,sz=.48+R()*.46
 run(4900,1100+R()*750,(g,u)=>{
 let t=1-(1-Math.min(1,u*2.15))**3
 g.globalAlpha=Math.min(1,u*12,(1-u)*5);g.translate(x+dx*t+bend*Math.sin(t*Math.PI),y+dy*t-115*Math.sin(t*Math.PI)-Math.max(0,u-.8)*370)
 g.scale(sz,sz);g.fillStyle=['#ff5984','#ffd681','#ff9daa','#f83864'][i%4];g.shadowBlur=6;g.shadowColor='#ff527f';g.fill(heartPath)
 })
 }}
function fireworks(x,y,r,delay=0,shade=0){
 run(510,delay,(g,u)=>{g.globalAlpha=(1-u)**3;halo(g,x,y,r*.85,'#fff5cd')})
 for(let i=0;i<115;i++){
 let a=tau*i/115+R()*.035,v=r*(i%3===0?.48:.93)*(.72+R()*.34),dx=Math.cos(a)*v,dy=Math.sin(a)*v,col=i%5?palette[(shade+(i%3===0?2:0))%6]:'#fffcea'
 run(1550+R()*1150,delay+R()*85,(g,u)=>{
 let f=t=>1-Math.exp(-4.3*t),px=x+dx*f(u),py=y+dy*f(u)+r*u*u*.53
 g.globalCompositeOperation='lighter';g.globalAlpha=(1-u**1.5)*(.76+.24*Math.cos(46*u+i));g.strokeStyle=col;g.lineWidth=1.65-u
 g.beginPath();g.moveTo(px,py)
 let t=Math.max(0,u-.036);g.lineTo(x+dx*f(t),y+dy*f(t)+r*t*t*.53);g.stroke()
 g.fillStyle='#fff9e6';g.fillRect(px-1,py-1,2,2)
 if(i%4===0)halo(g,px,py,6,col)
 })
 }}
function burst(el,type,x=.5,y=.52){
 let r=el.getBoundingClientRect(),a=r.left+r.width*x,b=r.top+r.height*y
 if(type==='fly')return butterflies(a,b,10)
 if(type==='petal'||type==='spark'){butterflies(a,b,17);fireworks(a,b,Math.min(innerWidth*.4,170),0,type==='petal'?1:0)}
 if(type==='mist')butterflies(a,b,9,260)
 if(type==='party'){
 let radius=Math.min(innerWidth*.48,innerHeight*.32)
 for(let i=0;i<8;i++)fireworks(innerWidth*[.5,.18,.81,.35,.68,.18,.82,.5][i],innerHeight*[.26,.36,.25,.16,.41,.19,.35,.23][i],radius*(i===7?1.32:.84),i*430,i%6)
 return
 }
 const mist=type==='mist',soap=type==='bubbles',smoke=type==='smoke'
 for(let i=0;i<(mist?170:soap?105:smoke?14:50);i++){
 let angle=R()*tau,dx=(R()-.5)*Math.min(510,innerWidth),dy=90+R()*410,s=R(),color=palette[i%6]
 if(mist){dx=-(30+R()*Math.min(260,innerWidth*.5));dy=dx*(R()-.48)*.8}
 if(smoke){dx*=.15;dy=60+R()*120}
 run(mist?1150:smoke?2300:1800+R()*1800,R()*(mist?430:850),(g,u)=>{
 let t=1-(1-u)**2;g.globalAlpha=Math.min(1,10*u,(1-u)*3)
 if(soap){
 let rad=(4+23*s)*Math.min(1,5*u)
 g.translate(a+dx*t+14*Math.sin(angle+8*u),b-dy*u+Math.sin(Math.PI*u)*100)
 let grad=g.createRadialGradient(0,0,0,0,0,rad);grad.addColorStop(0,'#b7eeff08');grad.addColorStop(.72,'#b7eeff24');grad.addColorStop(.95,color+'99');grad.addColorStop(1,'#ffffffdd');g.fillStyle=grad;g.beginPath();g.arc(0,0,rad,0,tau);g.fill();g.strokeStyle='white';g.lineWidth=1.5;g.beginPath();g.arc(0,0,rad*.77,3.55,4.52);g.stroke();return
 }
 if(mist||smoke){
 let X=a+dx*t+(smoke?Math.sin(11*u+angle)*u*24:0),Y=b-dy*t
 if(smoke||i%6===0)halo(g,X,Y,8+u*40,smoke?'#fbf8ef40':'#ffdfb833')
 else{g.fillStyle=i%3?'#fff5dc':'#ffe0ae';g.beginPath();g.arc(X,Y,.6+s*1.6,0,tau);g.fill()}return
 }
 g.translate(a+dx*t,b-Math.sin(t*2.4)*dy*.46+u*u*380);g.rotate(angle+7*u);g.fillStyle=color
 if(type==='petal'){g.scale(.4+s,.45+Math.abs(Math.cos(u*8)));g.fillStyle=['#f3889b','#ffdae3','#ffbd97','#fce0b1'][i%4];g.beginPath();g.moveTo(0,9);g.bezierCurveTo(-24,-4,-1,-18,8,-11);g.quadraticCurveTo(12,5,0,9);g.fill()}
 else{g.font='19px Georgia';g.fillText('✦',0,0)}
 })
 }}
const stones=[
 [97,376,'#ff1541','#910018','#ff8a9e'],
 [194,336,'#e4f6ff','#789cc7','#ffffff'],
 [304,318,'#13ee9e','#00764c','#9cffe0'],
 [408,334,'#ff78bb','#c62372','#ffcee1'],
 [506,378,'#ffcb43','#b96a00','#fff2ab']
]
function shine(pic,event){
 const rect=pic.getBoundingClientRect(),size=rect.width/600
 let pick=-1,nearest=75
 if(event.currentTarget.id==='art'&&event.detail){
 const X=(event.clientX-rect.left)/size,Y=(event.clientY-rect.top)/size
 stones.forEach(([x,y],i)=>{let d=Math.hypot(X-x,Y-y);if(d<nearest){nearest=d;pick=i}})
 }
 stones.forEach(([x,y,color,dark,light],i)=>{
 if(pick!==-1&&pick!==i)return
 let a=rect.left+x*size,b=rect.top+y*size,delay=pick===-1?i*95:0
 run(650,delay,(g,u)=>{g.globalCompositeOperation='lighter';g.globalAlpha=(1-u)*.85;halo(g,a,b,(48+55*u)*size,color)})
 for(let j=0;j<(pick===-1?27:74);j++){
 let angle=R()*tau,dist=(.25+R()*.75)*Math.min(190,rect.width*.47),dx=Math.cos(angle)*dist,dy=Math.sin(angle)*dist*.77-100,spin=R()*7,rad=2+R()*5
 run(950+R()*950,delay+R()*200,(g,u)=>{
 const t=1-(1-u)**3
 g.translate(a+t*dx,b+t*dy+u*u*174)
 g.globalAlpha=Math.min(1,u*19,(1-u)*3)
 g.rotate(spin+u*(j%2?5:-5));g.scale(rad,rad)
 if(j%3){
 g.fillStyle=color;g.beginPath();g.moveTo(-1,-.28);g.lineTo(-.52,-.88);g.lineTo(.52,-.88);g.lineTo(1,-.28);g.lineTo(0,1.05);g.closePath();g.fill()
 g.fillStyle=dark;g.beginPath();g.moveTo(-1,-.28);g.lineTo(-.37,-.28);g.lineTo(0,1.05);g.fill()
 g.fillStyle=light;g.beginPath();g.moveTo(-.37,-.28);g.lineTo(.42,-.28);g.lineTo(0,1.05);g.fill()
 g.fillStyle='white';g.beginPath();g.moveTo(-.52,-.88);g.lineTo(.14,-.88);g.lineTo(-.37,-.28);g.fill()
 g.strokeStyle=light;g.lineWidth=.09;g.beginPath();g.moveTo(-1,-.28);g.lineTo(1,-.28);g.stroke()
 }else{
 g.globalCompositeOperation='lighter';halo(g,0,0,2.1,color+'9a');g.fillStyle=light;g.beginPath()
 for(let p=0;p<8;p++){let r=p%2?.18:1.55;g.lineTo(Math.cos(p*tau/8)*r,Math.sin(p*tau/8)*r)}g.closePath();g.fill()
 }
 })
 }
 })
}
function render(k){
 clearSky();clearTimeout(timer);n=k;done=false;scrollTo(0,0);document.querySelectorAll('.lantern,.fx').forEach(e=>e.remove())
 if(!n){main.innerHTML='<button id="cover" aria-label="С Днём рождения, дорогая моя Леночка! 52 года — 52 причины, почему я тебя люблю и почему ты мой самый лучший друг! Открыть"><span class="coverFrame"><span class="nameLine" aria-hidden="true">дорогая моя Леночка!</span></span></button><small>14 декабря</small>';$('#cover').onclick=()=>{if(on)play();render(1)};return}
 if(n===11){const portrait=new Image();portrait.src='friends.webp';portrait.decode().catch(()=>{})}
 if(n===12){main.innerHTML='<div id="final"><img src="friends.webp" width="1254" height="1254" alt=""><h1>С твоим днём, Леночка!</h1><p>В мире столько разных имён… А мне повезло встретить ещё одну Лену. И как же здорово, что это оказалась именно ты!</p>Будь счастлива!<i>С любовью, твоя Ёнечка</i><button class="gold" id="again">Сначала</button></div>';$('#again').onclick=()=>{song.pause();song.currentTime=0;render(0)};burst($('#final'),'fly');return}
 let start=(n-1)*5,bg=n===3?'repeating-linear-gradient(90deg,#010718,#163051 6%,#061023 10%)':'url(s'+n+'.webp)'
 main.innerHTML='<button id="art" aria-label="'+hints[n]+'"><span class="side" style="background-image:'+bg+'"></span><span class="side right" style="background-image:'+bg+'"></span><span id="photo" style="background-image:url('+n+'.webp)">'+(n===9?'<i class="sun"></i>':n===11?[34,50.5,67].map(x=>'<i class="fire" style="left:'+x+'%"></i>').join(''):'')+'</span>'+(n===3?'<span class="curtain"><i></i><i></i></span>':n===8?'':'')+'</button><button id="hint">'+hints[n]+'</button><h1>'+titles[n]+'</h1><ol>'+reasons.slice(start,start+5).map((s,i)=>'<li style="animation-delay:'+i*.085+'s"><em>'+(start+i+1)+'</em>'+s+'</li>').join('')+'</ol><nav><button id="prev" class="gold">‹ Назад</button><span>'+Math.min(52,start+5)+' из 52</span><button class="gold" id="next">'+(n===11?'Задуй свечи':'Дальше ›')+'</button></nav>'
 const art=$('#art'),pic=$('#photo'),hint=$('#hint')
 if(n===3){
 const slot=document.createElement('div');slot.className='stageSlot';hint.before(slot);slot.append(hint)
 slot.insertAdjacentHTML('beforeend','<p class="stageText" hidden>Главное, что мы снова рядом. А что показывают — уже не так важно.</p>')
 }
 if(n===7){const winter=new Image();winter.src='8.webp';winter.decode().catch(()=>{});requestAnimationFrame(()=>{if(art.isConnected)makeSnow()})}
 function act(event){
 if(n===2)return shine(pic,event)
 if(n===3){
 if(done)return
 done=true;clearTimeout(timer);$('.curtain').classList.add('up')
 hint.hidden=true;$('.stageText').hidden=false;art.disabled=true
 setTimeout(()=>{if(art.isConnected){butterflies(innerWidth/2,art.clientHeight*.8,14);fireworks(innerWidth*.2,art.clientHeight*.23,85,0,1);fireworks(innerWidth*.8,art.clientHeight*.25,84,310,2)}},940)
 return
 }
 if(n===4)return popup('','Благодарю за годы дружбы, сделавшей нас ближе.',true)
 if(n===5)return clink()
 if(n===6){
 if(done)return
 done=true;burst(pic,'mist',.49,.082)
 timer=setTimeout(()=>{done=false;popup('','Ты всегда прекрасна, молода и полна идей. С тобой даже обычный вторник может стать приключением!')},1550);return
 }
 if(n===7){champagne();return}
 if(n===8){
 if(done)return
 done=true;$('.frost').remove();hint.hidden=true
 hint.insertAdjacentHTML('afterend','<p class="say">Нашу дружбу не стереть никогда!</p>')
 butterflies(innerWidth/2,art.clientHeight*.8,17);return
 }
 if(n===9){
 if(done)return popup('','Теперь понятно, в честь кого назвали эту площадь!')
 done=true;art.classList.add('lit');hint.textContent='Площадь Солнца';butterflies(innerWidth*.7,art.clientHeight*.5,12);return
 }
 if(n===10)return lanterns()
 if(n===11){
 if(!done){document.querySelectorAll('.fire').forEach(e=>e.remove());for(let x of [.34,.505,.67])burst(pic,'smoke',x,.115)}
 if(!done){const btn=$('#next');btn.disabled=true;setTimeout(()=>{btn.disabled=false},1250)}done=true;hint.textContent='Ещё салют';$('#next').textContent='Открыть фото';burst(pic,'party');return
 }
 burst(pic,n===1?'petal':'spark',.5,.24)
 }
 if(n===7){
 pic.insertAdjacentHTML('beforeend','<i class="teaFire"></i>'+[[27,19],[67,31]].map(([x,y])=>'<svg class="vapour" style="left:'+x+'%;top:'+y+'%" viewBox="0 0 100 180"><path d="M37 163 Q15 137 44 112 T32 49"/><path d="M51 165 Q72 139 45 100 T66 40"/><path d="M60 162 Q38 137 64 115 T54 67"/></svg>').join(''))
 }
 if(n!==2&&n!==3&&n!==8)butterflies(innerWidth*.5,art.clientHeight*.82,6)
 art.onclick=hint.onclick=act

 if(n===8)frost(art,hint)
 if(n===5)flutes(pic)
 $('#prev').onclick=()=>render(n-1);$('#next').onclick=()=>n===11&&!done?act():render(n+1)
}
render(0)