const $=q=>document.querySelector(q),main=$('main'),dlg=$('dialog'),music=$('#music'),song=$('#song'),voice=$('#voice')
const reasons=["За твоё чувство юмора, которое спасает всегда.","За умение радоваться простым вещам.","За то, что с тобой никогда не скучно.","За лёгкость на подъём и смелые идеи.","За твою мудрость без занудства.","За умение всегда оставаться собой.","За твою внутреннюю силу и стойкость.","За искренность — с тобой не нужно притворяться.","За светлый оптимизм в любой день.","За твою женственность, вкус и шарм.","За понимание с полуслова.","За разговоры, после которых легко на душе.","За умение слушать и слышать.","За поддержку в самый нужный момент.","За наши шутки, понятные только нам.","За то, что можно и хохотать, и молчать.","За годы дружбы, сделавшие нас ближе.","За доверие без страха осуждения.","За искреннюю радость моим успехам.","За честность, сказанную мягко и вовремя.","За твой отменный вкус во всём.","За тепло и уют рядом с тобой.","За умение находить выход из тупика.","За твою улыбку и блеск в глазах.","За талант делать праздник из будней.","За твою заботу о близких.","За умение сказать: «Выдохни, всё решим».","За твою энергию в 52, как в двадцать.","За смелость пробовать новое.","За твоё большое и доброе сердце.","За наши встречи за «чашкой чая».","За моменты, которые вспоминаем со смехом.","За все наши будущие планы и дороги.","За случайные, но самые душевные посиделки.","За готовность поддержать любой хороший кипиш.","За нашу общую копилку смешных историй.","За то, что с тобой время летит незаметно.","За ощущение надёжного плеча рядом.","За то, что ты делаешь мою жизнь ярче.","За пройденные вместе огонь, воду и веселье.","За твою невероятную харизму.","За умение красиво жить и ценить момент.","За интуицию, которая почти не подводит.","За щедрость твоей души.","За то, как ты умеешь вдохновлять.","За твоё спокойствие в нужную минуту.","За твою огромную любовь к жизни.","За то, что с тобой легко дышится.","За неповторимость — такой больше нет.","За то, что цифра 52 тебе очень идёт!","За всё светлое, что ты приносишь в этот мир.","Просто за то, что ты есть в моей жизни, Ленка!"]
const titles='|Волшебный сад|Твои драгоценности|Театр на двоих|Книга воспоминаний|Праздник среди будней|Секрет твоей молодости|Та самая чашка чая|Наши приключения|Ты моё солнце|Загадай желание|Просто потому, что ты есть'.split('|')
const hints='|Коснись пиона|Зажги камни|Подними занавес|Открой книгу с письмом|Чокнемся?|Нажми на распылитель|Коснись чашки|Сотри иней|Зажги солнце|Отпусти фонарики|Задуй свечи'.split('|')
let n=0,on=true,ctx,gain,timer,done=false,duck=1
const ready=Promise.all(Array.from({length:8},async(_,i)=>{let response=await fetch('part'+i+'.bin');if(!response.ok)throw Error();return response.arrayBuffer()})).then(parts=>{song.src=URL.createObjectURL(new Blob(parts,{type:'audio/mpeg'}))})
function play(){
 try{if(!ctx){ctx=new AudioContext();gain=ctx.createGain();gain.gain.value=0;ctx.createMediaElementSource(song).connect(gain).connect(ctx.destination)}ctx.resume()}catch{}
 ready.then(()=>on&&song.play()).catch(()=>{on=false;music.className='off'})
}
setInterval(()=>{duck+=(Number(voice.paused?1:.08)-duck)*.16
 const level=.78*duck*Math.min(1,song.currentTime/7,Math.max(0,((song.duration||999)-song.currentTime)/9))
 if(gain)gain.gain.setTargetAtTime(level,ctx.currentTime,.07);else song.volume=level
},80)
music.onclick=()=>{on=!on;music.className=on?'':'off';if(on)play();else song.pause()}
song.onended=()=>{music.className='off';on=false}
$('#close').onclick=()=>dlg.close()
dlg.onclose=()=>{voice.pause();voice.currentTime=0}
function popup(title,body,book=false){
 $('section').innerHTML='<h2>'+title+'</h2><p>'+body+'</p>'+(book?'<button id="letter" aria-label="Открыть письмо"><b>♥</b></button><p id="note">Леночка, кое-что я хочу сказать тебе лично…</p><button class="gold" id="listen">Открой письмо</button><br><button style="margin-top:20px" onclick="dlg.close()">Вернуться к книге</button>':'<button class="gold" onclick="dlg.close()">Вернуться</button>')
 dlg.showModal()
 if(book){
 const btn=$('#listen'),letter=$('#letter')
 btn.onclick=letter.onclick=()=>{if(!voice.paused){voice.pause();btn.textContent='Продолжить';return}
 letter.classList.add('open');burst(letter,'fly');voice.play().then(()=>btn.textContent='Пауза').catch(()=>btn.textContent='Попробовать ещё раз')}
 voice.onended=()=>{btn.textContent='Послушать ещё раз';$('#note').textContent='Как же мне повезло, что однажды мы встретились…'}
 }}
function burst(el,type,x=.5,y=.52){
 let r=el.getBoundingClientRect(),a=r.left+r.width*x,b=r.top+r.height*y,R=Math.random
 for(let i=0;i<(type==='fly'?7:34);i++){
 let p=document.createElement('span'),ang=R()*6.28,dist=55+R()*185,dx=Math.cos(ang)*dist,dy=Math.sin(ang)*dist,col=['#fff0bb','#f8bf68','#ffa4a0','#fff'][i%4]
 p.className='fx';p.style.cssText='left:'+a+'px;top:'+b+'px;color:'+col+';font-size:'+(10+R()*19)+'px;text-shadow:0 0 10px currentColor'
 p.textContent=type==='party'?['♥','✧','♦','✦'][i%4]:type==='tea'?'♡':type==='bubbles'?'◦':'✦'
 if(type==='fly'){p.innerHTML='<i class="wing"></i><i class="wing"></i>';dy=-90-R()*310}
 if(type==='petal'){p.textContent='';p.style.cssText+=';width:14px;height:20px;border-radius:90% 15%;background:'+col;dy=220+R()*150}
 if(type==='mist'||type==='smoke'){p.textContent='';p.style.cssText+=';width:45px;height:42px;border-radius:50%;background:#ffefd856;filter:blur(10px)';if(type==='mist')dx=-R()*190;dy=-R()*135}
 if(['tea','bubbles','sky'].includes(type))dy=-R()*350-90
 if(type==='sky'){if(i>10)break;p.textContent='';p.style.cssText+=';width:24px;height:32px;background:radial-gradient(at bottom,#fff7aa,#ffa025,#a33923);border-radius:40% 40% 30% 30%;box-shadow:0 0 18px orange'}
 ;if(dlg.open){let box=dlg.getBoundingClientRect();p.style.left=a-box.left+'px';p.style.top=b-box.top+'px'};(dlg.open?dlg:document.body).append(p)
 let T=(x,y,s,t)=>'translate('+x+'px,'+y+'px) scale('+s+') rotate('+t+'deg)'
 p.animate([{transform:T(0,0,.1,0),opacity:0},{transform:T(dx*.4,dy*.28,1,0),opacity:1,offset:.24},{transform:T(dx,dy,type==='smoke'?2:1,type==='petal'?300:15),opacity:0}],{duration:1500+R()*1600,delay:R()*500,fill:'both'}).onfinish=()=>p.remove()
 }}
function render(k){
 clearTimeout(timer);n=k;done=false;scrollTo(0,0)
 if(!n){main.innerHTML='<button id="cover" aria-label="С Днём рождения, дорогая моя! 52 года — 52 причины, почему я тебя люблю и почему ты мой самый лучший друг! Открыть"></button><small>14 декабря</small>';$('#cover').onclick=()=>{if(on)play();render(1);burst($('#art'),'fly')};return}
 if(n===12){main.innerHTML='<div id="final"><img src="friends.webp" alt="Две Ленки"><h1>С твоим днём, Леночка!</h1><p>В мире столько разных имён… А мне повезло встретить ещё одну Лену. И как же здорово, что это оказалась именно ты!</p>Будь счастлива!<i>С любовью, твоя Ёнечка</i><button class="gold" id="again">Сначала</button></div>';$('#again').onclick=()=>{song.pause();song.currentTime=0;render(0)};burst($('#final'),'fly');return}
 let start=(n-1)*5,bg=n===3?'repeating-linear-gradient(90deg,#010718,#163051 6%,#061023 10%)':'url(s'+n+'.webp)'
 main.innerHTML='<button id="art" aria-label="'+hints[n]+'"><span class="side" style="background-image:'+bg+'"></span><span class="side right" style="background-image:'+bg+'"></span><span id="photo" style="background-image:url('+n+'.webp)">'+(n===9?'<i class="sun"></i>':n===11?[34,50.5,67].map(x=>'<i class="fire" style="left:'+x+'%"></i>').join(''):'')+'</span>'+(n===3?'<span class="curtain"></span>':n===8?'<span class="ice"></span>':'')+'</button><button id="hint">'+hints[n]+'</button><h1>'+titles[n]+'</h1><ol>'+reasons.slice(start,start+5).map((s,i)=>'<li style="animation-delay:'+i*.085+'s"><em>'+(start+i+1)+'</em>'+s+'</li>').join('')+'</ol><nav><button id="prev">‹ Назад</button><span>'+Math.min(52,start+5)+' из 52</span><button class="gold" id="next">'+(n===11?'Задуй свечи':'Дальше ›')+'</button></nav>'
 const art=$('#art'),pic=$('#photo'),hint=$('#hint')
 function act(){
 if(done){
 if(n===3)return popup('Наш маленький секрет','Главное, что мы снова рядом. А что показывают — уже не так важно.')
 if(n===7)return popup('За «чашкой чая»','За наши шутки, понятные только нам.')
 if(n===8)return popup('Наши приключения','За все наши будущие планы и дороги.')
 if(n===9)return popup('Площадь Солнца','Теперь понятно, в честь кого назвали эту площадь!')
 }
 done=true
 if(n===3){$('.curtain').classList.add('up');hint.textContent='Наш маленький секрет';clearTimeout(timer)}
 if(n===4)return popup('Две Ленки','За годы дружбы, сделавшие нас ближе.',true)
 if(n===8){$('.ice').style.opacity=0;hint.textContent='Наши дороги'}
 if(n===9){art.classList.add('lit');hint.textContent='Площадь Солнца'}
 if(n===7)hint.textContent='За чашкой чая'
 if(n===11){$('#mic')?.remove();document.querySelectorAll('.fire').forEach(e=>e.remove());for(let x of [.34,.505,.67])burst(pic,'smoke',x,.115);hint.textContent='Ещё салют';$('#next').textContent='Открыть фото'}
 if(n===5)pic.animate([{rotate:'0deg'},{rotate:'2deg'},{rotate:'-2deg'},{rotate:'0deg'}],450)
 burst(pic,['','petal','spark','fly','','bubbles','mist','tea','spark','fly','sky','party'][n],n===9?.68:.5,n===6?.082:.25)
 if([1,2,5,7].includes(n))burst(art,'fly')
 }
 if(n===11 && navigator.mediaDevices?.getUserMedia){
 let mic=document.createElement('button');mic.id='mic';mic.textContent='Задуть дыханием';hint.after(mic)
 mic.onclick=async()=>{
 let stream,ac
 try{mic.disabled=true;ac=new AudioContext();await ac.resume();stream=await navigator.mediaDevices.getUserMedia({audio:true})
 const analyser=ac.createAnalyser();ac.createMediaStreamSource(stream).connect(analyser);let data=new Uint8Array(1024)
 mic.textContent='Подуй на микрофон…'
 let count=0
 for(let i=0;i<140 && mic.isConnected;i++){
 await new Promise(resolve=>setTimeout(resolve,55));analyser.getByteTimeDomainData(data)
 count=data.reduce((sum,v)=>sum+(v-128)**2,0)/data.length>65?count+1:0
 if(count>=3&&mic.isConnected){act();break}
 }
 mic.textContent='Попробовать ещё раз'
 }catch{mic.textContent='Коснись торта, чтобы задуть';mic.onclick=act}
 finally{stream?.getTracks().forEach(t=>t.stop());ac?.close();mic.disabled=false}
 }}
 art.onclick=hint.onclick=act
 if(n===3)timer=setTimeout(act,3600)
 if(n===8)art.onpointermove=e=>{if(e.buttons&&!done)act()}
 $('#prev').onclick=()=>render(n-1);$('#next').onclick=()=>n===11&&!done?act():render(n+1)
}
render(0)