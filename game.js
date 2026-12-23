
const $=s=>document.querySelector(s),c=$('canvas').getContext('2d'),R=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)},ink='#251e32',cream='#fff1cf',gold='#ffcb58',red='#db3942',snow='#d9f3ff'
function label(s,x,y,k=cream){c.font='bold 8px sans-serif';c.textAlign='center';c.fillStyle=k;c.fillText(s,x,y)}
function glow(x,y,r,k){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,'transparent');R(x-r,y-r,r*2,r*2,g)}
function star(x,y){for(let j=-5;j<=5;j++){let w=Math.floor(5/(Math.abs(j)+1));R(x-w,y+j,w*2+1,1,gold)}R(x-1,y-1,3,3,cream)}
let stage=0,t=0,x,targets,people,state,keys={},mute=false,ac,walk=false,hidden=false,clock=0
function tone(f){if(mute||!window.AudioContext)return;ac??=new AudioContext();let o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.value=.09;g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.35);o.start();o.stop(ac.currentTime+.36)}
function gift(x,y,k=red){R(x-10,y-15,20,15,ink);R(x-9,y-14,18,13,k);R(x-11,y-16,22,4,k);R(x-2,y-16,4,15,gold);R(x-6,y-20,5,4,gold);R(x+1,y-20,5,4,gold)}
function actor(a,s,d,m,i=0){
let y=216-(m?Math.round(Math.abs(Math.sin(t*13))*2):0),k=s?red:['#6aabed','#c384db','#f49d43'][i]
R(a-12,214,24,4,'#37193188')
if(s&&hidden){gift(a,216);label('伪装中',a,189);return}
if(s){c.save();c.translate(-d*12,y-12);c.fillStyle="#733e29";c.beginPath();c.arc(0,0,10,0,7);c.fill();c.fillStyle="#c27a39";c.beginPath();c.arc(0,-1,8,0,7);c.fill();R(-4,-12,8,4,gold);c.restore()}
for(let j of [-1,1])R(a+j*5-4,y-6,8,6+(m?Math.round(j*Math.sin(t*13)*2):0),ink)
R(a-10,y-21,20,16,k);R(a-12,y-18,24,8,k);R(a-10,y-10,20,3,s?ink:cream);R(a-2,y-10,4,3,gold)
R(a-10,y-32,20,14,'#ffbd88');R(a-11,y-35,22,7,s?cream:'#512f38')
for(let j of [-1,1])R(a+4*j+d*2,y-27,2,3,ink)
if(s){R(a-11,y-23,22,6,cream);R(a-7,y-17,14,3,cream);R(a-3,y-24,6,4,'#f18b69');R(a-9,y-40,18,6,red);R(a-12,y-43,15,5,red);R(a-15,y-42,6,6,cream)}
else{R(a-10,y-31,4,8,'#512f38');R(a-9,y-38,18,4,k)}
}

let vx=0,vy=0,hold=false,pid=null,hy=0
const pad=$('#pad'),knob=$('#knob')
function stick(e){if(e.pointerId!==pid)return;let r=pad.getBoundingClientRect(),a=e.clientX-r.left-r.width/2,b=e.clientY-r.top-r.height/2,k=Math.max(r.width*.29,Math.hypot(a,b));vx=a/k;vy=b/k;knob.style.transform='translate('+vx*60+'%,'+vy*60+'%)'}
pad.onpointerdown=e=>{if(pid!==null)return;pid=e.pointerId;pad.setPointerCapture(pid);stick(e)}
pad.onpointermove=stick
pad.onlostpointercapture=()=>{vx=vy=0;pid=null;knob.style.transform=''}
$('#box').onpointerdown=e=>{hold=true;e.target.setPointerCapture(e.pointerId)}
$('#box').onlostpointercapture=()=>hold=false
oncontextmenu=()=>false
onkeydown=e=>{if(state==="hall"){keys[e.code]=true;if(e.code==="Enter"&&!e.repeat)enter();return}keys[e.code]=true;if(e.code==='Space')e.preventDefault();if(e.code==='Escape')$('#pa').click();if(e.code==='KeyR'&&$('#scores').hidden)reset()}
onkeyup=e=>keys[e.code]=false
$('#music').onclick=e=>{mute=!mute;e.target.textContent=mute?'静音':'♫';tone(660)}
const oldWalls=[[0,0,1672,116],[0,0,235,480],[1450,0,1672,480],[0,470,205,940],[1470,470,1672,940],[0,783,1672,940],[0,337,550,378],[613,337,774,378],[832,337,1035,378],[1098,337,1672,378],[675,100,696,346],[941,100,962,350],[0,471,411,523],[476,471,1070,523],[1138,471,1672,523],[992,470,1019,800]]
const oldFurniture=[[0,0,512,335],[525,110,658,225],[698,110,937,238],[698,231,746,320],[878,225,940,310],[958,110,1450,275],[1178,246,1450,331],[210,385,355,470],[1307,380,1470,470],[200,490,368,680],[502,490,680,602],[518,580,817,678],[566,686,702,724],[833,580,984,714],[1314,525,1462,690],[1355,710,1445,770],[1020,740,1110,780]]
function hit(a,b,r=0,list=walls){return list.some(([l,u,h,v])=>a>l-r&&a<h+r&&b>u-r&&b<v+r)}
function free(a,b){return !hit(a,b,13)&&!hit(a,b,12,furniture)}
function slide(a,b){if(free(x+a,hy))x+=a;if(free(x,hy+b))hy+=b;else if(Math.abs(b)>Math.abs(a)*2){for(let door of (third?[360,844,1315]:second?doors:hy<395||hy<465&&b<0?[581,802,1067]:[444,1104]))if(Math.abs(x-door)<56&&Math.abs(x-door)>12&&hy>295&&hy<560&&free(x+Math.sign(door-x)*Math.abs(b),hy))x+=Math.sign(door-x)*Math.abs(b)}}
let original=[[828,751],[1210,674],[1120,311],[598,280]],panel=$('#panel'),face=1
function clearInput(){keys={};hold=false;pad.onlostpointercapture()}
let walls,furniture,homes,pts
const doors=[503,1173,400,824,1270],bathDoor=824,kitchenDoor=1270,hall=432,dest=705
const hints=['靠近礼盒自动送礼，黄光扫来前按住伪装。','两人错峰起夜，等第二人走过再穿过走廊。','卧室也有礼物，等主人离开再进去。','小狗在走廊快跑，靠近时按住伪装，别让它叫。','小狗会跑进卧室，先看看它往哪儿走。','小狗也会跑进浴室，等它跑远再现身。','新家有三间卧室，留心小狗进出房门。','第三位住户醒了，过门前先看黄光。','小狗跑得最快，送完最后一份记得留时间回程。']
let pup,third=false
function dogStart(){
 pup=stage<3?null:{x:1350,y:432,path:[],sign:-1,rest:1,alert:0,cool:0,side:1}
}
function dogMove(dt){
 let d=pup;if(!d)return
 d.cool=Math.max(0,d.cool-dt)
 if(d.rest>0)d.rest-=dt
 else{
 if(!d.path.length){
 d.side*=-1
 let dest=d.side<0?285:1360
 let trips=third?thirdTrips:[[503,263],[1173,263],[824,680]]
 if(stage>3){
 let [a,b]=trips[Math.floor(Math.random()*(stage===4?2:trips.length))]
 d.path.push([a,432],[a,b],[a,432])}
 d.path.push([dest,432])
 }
 let [u,v]=d.path[0],a=u-d.x,b=v-d.y,n=Math.hypot(a,b),m=(250+(stage-3)*13)*dt
 if(a)d.sign=Math.sign(a)
 if(n<=m){d.x=u;d.y=v;d.path.shift();d.rest=d.path.length?.12:1.2}
 else{d.x+=a*m/n;d.y+=b*m/n}
 }
 if(!hidden&&!d.cool&&Math.hypot(x-d.x,hy-d.y)<90&&!hit((x+d.x)/2,(hy+d.y)/2)){
 d.alert+=dt
 if(d.alert>.38){d.cool=5;d.alert=0;base+=3;tone(235);if(tick())return true}
 }else d.alert=0
}
function dogDraw(){
 let d=pup;if(!d)return
 c.save();c.translate(d.x,d.y);upright();c.scale(d.sign*3,3)
 let f=Math.sin(t*23),k='#e39242'
 R(-10,-2,21,3,'#38193277');R(-9,-11,17,9,k);R(-12,-14+f,4,7,cream)
 for(let i of [-1,1])R(6*i-2,-5,4,5+i*Math.round(f*2),cream)
 R(2,-15,3,11,red);R(3,-18,10,11,k);R(2,-19,4,9,'#77351c');R(8,-12,7,5,cream);R(13,-13,3,3,ink);R(9,-16,2,3,ink)
 c.restore()
 if(d.cool>3.6)tag(d.x,d.y,'汪！−3 秒',74)
 else if(d.alert)tag(d.x,d.y,'！快伪装',74)
}
const thirdTrips=[[360,241],[844,238],[1315,240],[844,686],[1315,574]]
function manor(){
 exitX=279;exitY=771
 walls=[[0,0,1672,180],[0,0,116,941],[1560,0,1672,941],[0,826,1672,941],[576,0,610,310],[1065,0,1095,310]]
 for(let [a,b] of [[0,333],[387,818],[871,1290],[1343,1672]])walls.push([a,302,b,373],[a,480,b,562])
 furniture=[[0,100,269,270],[508,128,570,268],[615,100,755,270],[992,110,1060,267],[1095,100,1170,266],[1400,100,1550,270],[0,499,257,749],[150,510,306,650],[322,600,424,721],[503,553,680,630],[396,770,730,850],[947,760,1290,850],[1015,619,1216,709],[1090,544,1236,609],[1348,570,1590,747],[1291,611,1348,748]]
 homes=thirdTrips.slice(0,3)
 pts=[[470,698],[920,719],[1270,687],[424,235],[910,246],[1237,227],[190,439],[1500,432]]
}
function setup(){
third=stage>=6
$('main').classList.toggle('manor',third)
dogStart()

second=stage>=3
$('main').classList.toggle('lodge',second&&!third);if(third)return manor()
exitX=second?349:421;exitY=second?669:718
walls=second?[[0,0,1672,207],[0,0,123,941],[1544,0,1672,941],[0,782,1672,941],[763,0,907,365],[0,340,455,372],[550,340,1125,372],[1220,340,1672,372],[0,492,357,530],[445,492,776,530],[872,492,1226,530],[1312,492,1672,530],[620,502,642,800],[1025,502,1051,800]]:oldWalls
furniture=second?[[120,180,294,321],[1377,180,1545,322],[636,125,720,250],[948,125,1037,250],[105,523,303,714],[125,722,421,800],[640,600,706,754],[956,590,1026,702],[1050,520,1219,657],[1322,520,1416,657],[1428,612,1555,761]]:oldFurniture
homes=second?[[503,263],[1173,263]]:[[581,265],[1104,602]]
pts=second?[[394,589],[1134,723],[374,290],[1302,289],[895,687],[1475,440],[175,435]]:original
}

function reset(){
 $('main').classList.remove('inHall');$('#pa').hidden=$('#box').hidden=false;$('#enterDoor').hidden=true
 
setup()
clearInput();x=exitX;hy=exitY;t=0;state='ready';hidden=walk=false;panel.hidden=true
targets=pts.slice(0,[2,3,4,4,5,5,6,7,8][stage]).map(([a,b])=>({a,b,done:false}))
people=homes.slice(0,stage>=7?3:stage?2:1).map(([a,b],i)=>({a,b,i,home:[a,b],wait:3+i*4,route:[],angle:0}))
$('#lvl').textContent='0'+(stage+1)+' / 09　'+(third?'极光庄园':second?'雪松山庄':'松果小屋')
task()
}
function finish(s){if(state==='hall')return;
if(s==='pause'&&tick())return
if(s==='win')save()
state=s;clearInput();panel.hidden=false
let [title,sub,btn]=s==='timeout'?['时间到！','120 秒已用完，重新规划路线吧','重新挑战']:s==='pause'?['暂停中','黄光靠近前，按住伪装躲起来','继续']:s==='lost'?['被发现啦！','等住户走远再松开伪装','再试一次']:[stage===8?'圣诞快乐！':'礼物送达！',t.toFixed(1)+' 秒 · 安全返回壁炉',stage===8?'再玩一轮':'下一关']
$('h2').textContent=title;$('p').textContent=sub;$('#go').textContent=btn;$('#again').hidden=s!=='pause';tone(s==='lost'?155:784)}
const families=['小满','可可','安安','小鹿','冬冬','小雪','星星','阿松','铃铛']
let started=0,base=0,records=[],local=true,second=false,exitX,exitY
let api,online=false,cache,shipping=Promise.resolve(),allowed=false
const key='xmasNineV1'
function disable(e){if(Number(e?.errCode)===1005){online=false;$('#net').hidden=true;cache=null}}
async function init(){
 local=false
 api=window.xhs?.miniTool
 let opt=window.xhs?.launchOptions
 try{if(!opt?.miniToolEnv?.buildVersion&&typeof api?.getLaunchOptions==='function')opt=await api.getLaunchOptions({})}catch{}
 const ver=Math.floor(Number(opt?.miniToolEnv?.buildVersion)/1000)
 online=ver>=9510&&['submitScore','getRankList','getMyRank'].every(k=>typeof api?.[k]==='function')
 $('#net').hidden=!online
 if(ver>=9460&&typeof api?.getStorage==='function'&&typeof api?.setStorage==='function'){
 try{let {data}=await api.getStorage({key});let v=JSON.parse(data||'[]')
 if(!Array.isArray(v)||!v.every(r=>Number.isInteger(r.level)&&r.level>=1&&r.level<=9&&r.time>=0&&r.time<=120000))throw Error()
 records=v;allowed=local=true
 }catch{$('#notice').textContent='读取失败 · 本次成绩仅在本局保留'}}
}
function commit(){
 if(allowed)api.setStorage({key,data:JSON.stringify(records)}).catch(()=>{local=false;$('#notice').textContent='保存失败 · 请勿关闭游戏'})
 if(online){
 const score=new Set(records.map(r=>r.level)).size
 shipping=shipping.then(()=>api.submitScore({board:1,score})).then(()=>cache=null).catch(e=>{disable(e);$('#notice').textContent='未同步公开榜'})
 }
}
async function ranks(retry=0){
 try{return await Promise.all([api.getRankList({board:1,period:'all'}),api.getMyRank({board:1,period:'all'})])}
 catch(e){if(+e.errCode!==2002||retry>=3)throw e;await new Promise(r=>setTimeout(r,500*2**retry));return ranks(retry+1)}
}
$('#net').onclick=async()=>{
 let btn=$('#net');btn.disabled=true
 $('#scores').hidden=false;$('#scores h2').textContent='累计通关榜';$('#summary').textContent='正在加载…';$('#rows').replaceChildren()
 try{
 await shipping
 if(!online)throw Error()
 if(!cache||Date.now()-cache.when>45000)cache={val:await ranks(),when:Date.now()}
 if($('#scores h2').textContent!=='累计通关榜')return
 let [{data},me]=cache.val
 $('#summary').textContent=me.status==='EXACT'?'我排第 '+me.rank+' 名 · '+(me.score??'—')+' 关':me.status==='OVER_LIMIT'?'我的排名 500+':'暂无个人排名'
 if(!data.length)$('#rows').textContent='暂时还没有人上榜'
 data.forEach(r=>{let row=document.createElement('div');row.textContent=r.rank+'　'+(r.nickname||'匿名玩家')+'　'+r.score+' 关';$('#rows').append(row)})
 }catch(e){disable(e);if($('#scores h2').textContent==='累计通关榜')$('#summary').textContent='公开榜暂不可用'}
 finally{btn.disabled=false}
}

function save(){
 records.push({level:stage+1,time:Math.round(t*1000)})
 records.sort((a,b)=>b.level-a.level||a.time-b.time)
 records=records.filter((r,i,l)=>l.filter(q=>q.level===r.level).indexOf(r)<5)
 commit()
}
function board(){$('#scores h2').textContent='个人最快前三次';
 $('#scores').hidden=false
 $('#summary').textContent=(local?'本机':'本次会话')+' · 已通过 '+new Set(records.map(q=>q.level)).size+' / 9 关'
 $('#rows').innerHTML=families.map((f,i)=>'<div>第 '+(i+1)+' 关　'+f+'的家　'+(records.filter(r=>r.level===i+1).slice(0,3).map(r=>(r.time/1000).toFixed(2)+' 秒').join('　')||'等待通关')+'</div>').join('')
}
$('#rank').onclick=board
$('#back').onclick=()=>$('#scores').hidden=true
function timer(){
 let n=Math.max(0,Math.ceil(120-t))
 $('#timer').textContent='◷ '+n+' 秒'
 $('#timer').style.color=n<=20?'#ff736a':'#ffd984'
}
function task(){
 state='task';panel.hidden=false;timer()
 $('h2').textContent='第 '+(stage+1)+' 关 · 今晚来到'+families[stage]+'的家'
 $('p').innerHTML='🎁 送出 '+targets.length+' 份礼物　 ·　 家中有 '+people.length+' 位住户'+(pup?'　🐶 1 只':'')+'<br>120 秒内送完礼物并返回壁炉<br><small>'+hints[stage]+'</small>'
 $('#go').textContent='接受任务';$('#again').hidden=true
}
function resume(){clearInput();base=t;started=performance.now();panel.hidden=true;state='play';tone(523)}
function tick(){t=base+(performance.now()-started)/1000;timer();if(t>=120){finish('timeout');return true}}
$('#go').onclick=()=>{if(['pause','task'].includes(state))return resume();if(state==='win')stage=(stage+1)%9;reset()}
document.onvisibilitychange=()=>{if(document.hidden&&state==='play')finish('pause')}
$('#again').onclick=reset
$('#pa').onclick=()=>panel.hidden?finish('pause'):state==='pause'&&$('#go').click()
onblur=()=>{if(state==='hall'){clearInput();goal=null;return}if(state==='play')finish('pause')}
function ray(p,z){let a=Math.cos(z),b=Math.sin(z),d=0;while(d<228+stage*12&&!hit(p.a+d*a,p.b+d*b))d+=4;return d}
function sees(p){let a=x-p.a,b=hy-p.b,d=Math.hypot(a,b),z=Math.atan2(b,a);return d<22||Math.cos(z-p.angle)>.90&&d<ray(p,z)}
function update(dt){
if(!panel.hidden)return
let a=vx+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft),b=vy+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp),n=Math.hypot(a,b)
hidden=hold||!!keys.Space;walk=n>.08&&!hidden
if(tick()||dogMove(dt))return
if(walk){let m=dt*234/Math.max(n,1);if(portraitMode.matches)slide(-b*m,a*m);else slide(a*m,b*m);if(a)face=Math.sign(a)}
for(let p of people){
if(p.wait>0){p.wait-=dt
if(p.wait<1.4&&!p.route.length){let bath=Math.random()<.5,d=third?(bath?844:1315):second?(bath?bathDoor:kitchenDoor):bath?802:1067;p.msg=third?(bath?'去客厅…':'去喝水…'):bath?'去厕所…':'去喝水…';tone(410);p.route=second?[[p.a,hall],[d,hall],[d,third?(bath?679:574):dest],[d,hall],[p.a,hall],p.home]:[[p.a,427],[d,427],[d,302],[d,427],[p.a,427],p.home]}
continue}
let [u,v]=p.route[0],dx=u-p.a,dy=v-p.b,len=Math.hypot(dx,dy),speed=(91+stage*7)*dt
p.angle=Math.atan2(dy,dx)
if(len<=speed){p.a=u;p.b=v;p.route.shift();if(!p.route.length){p.wait=3+Math.random()*3;continue}if(p.route.length===3){p.wait=1.6;p.msg='要回去了'}}
else{p.a+=speed*dx/len;p.b+=speed*dy/len}
if(p.wait<=0&&!hidden&&sees(p))return finish('lost')
}
if(!hidden){for(let q of targets)if(!q.done&&Math.hypot(q.a-x,q.b-hy)<46){q.done=true;tone(988)}
if(targets.every(q=>q.done)&&Math.hypot(x-exitX,hy-exitY)<52)finish('win')}
}
function upright(){if(portraitMode.matches&&state!=='hall')c.rotate(Math.PI/2)}
function sprite(a,b,k,fn){c.save();c.translate(a,b);upright();c.scale(k,k);c.translate(0,-216);fn();c.restore()}
function tag(a,b,s,rise=0){c.save();c.translate(a,b);upright();a=0;b=-rise;c.fillStyle='#121631ed';c.font='bold 26px sans-serif';let w=c.measureText(s).width+24;c.fillRect(a-w/2,b-31,w,42);c.textAlign='center';c.fillStyle=cream;c.fillText(s,a,b);c.restore()}
let zoom=1,ox=0,oy=0
const clamp=(v,u)=>Math.min(u,Math.max(v,0))
const canvas=$('canvas')
const portraitMode=matchMedia('(orientation: portrait)')
let viewWidth=1672,viewHeight=941
const maps=['cabin.png','assets/lodge.png','assets/manor.png'].map(src=>{
 const image=new Image()
 image.src=src
 return image
})
function viewport(){
 const w=canvas.clientWidth,h=canvas.clientHeight
 viewWidth=portraitMode.matches?820:1672
 viewHeight=portraitMode.matches?viewWidth*h/Math.max(w,1):941
 const pixelsPerUnit=Math.min(2,devicePixelRatio)*w/viewWidth
 const width=portraitMode.matches?Math.round(viewWidth*pixelsPerUnit):1600
 const height=portraitMode.matches?Math.round(viewHeight*pixelsPerUnit):900
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
 c.setTransform(canvas.width/viewWidth,0,0,canvas.height/viewHeight,0,0)
}
function camera(){
 if(portraitMode.matches){
  const scale=Math.min((viewWidth-36)/941,(viewHeight-36)/1672)
  const left=(viewWidth-941*scale)/2
  const top=(viewHeight-1672*scale)/2
  c.save()
  c.translate(left,top+1672*scale)
  c.scale(scale,scale)
  c.rotate(-Math.PI/2)
  const map=maps[third?2:second?1:0]
  if(map.naturalWidth)c.drawImage(map,0,0,1672,941)
  return
 }
 let z=panel.hidden?(third?1.65:second?1.32:1):1
 let a=clamp(x*z-836,1672*(z-1)),b=clamp(hy*z-520,941*(z-1))
 let k=z!==zoom?1:.18
 zoom=z;ox+=(a-ox)*k;oy+=(b-oy)*k
 let style=$('main').style
 style.backgroundSize=(100*z)+'% '+(100*z)+'%'
 style.backgroundPosition=(z===1?'0% 0%':ox/(1672*(z-1))*100+'% '+oy/(941*(z-1))*100+'%')
 c.save();c.translate(-ox,-oy);c.scale(z,z)
}
function guide(){
 c.restore()
 if(!panel.hidden||portraitMode.matches||zoom===1)return
 let remaining=targets.filter(q=>!q.done)
 let dest=remaining.length?remaining:[{a:exitX,b:exitY}]
 let edges=[]
 for(let q of dest){
 let a=q.a*zoom-ox,b=q.b*zoom-oy
 if(a>45&&a<viewWidth-45&&b>55&&b<viewHeight-55)continue
 let ang=Math.atan2(b-viewHeight/2,a-viewWidth/2),u=Math.cos(ang),v=Math.sin(ang)
 let f=Math.min((viewWidth/2-61)/Math.abs(u),(viewHeight/2-60)/Math.abs(v))
 let l=viewWidth/2+f*u,h=viewHeight/2+f*v
 if(!portraitMode.matches&&h>650&&(l<310||l>1362))h=650
 if(edges.some(e=>Math.hypot(l-e[0],h-e[1])<60))continue
 edges.push([l,h])
 c.save();c.translate(l,h);c.rotate(ang)
 c.fillStyle='#0d183aec';c.beginPath();c.arc(0,0,32,0,7);c.fill()
 c.fillStyle=gold;c.beginPath();c.moveTo(47,0);c.lineTo(28,-13);c.lineTo(28,13);c.fill()
 c.rotate(-ang);if(remaining.length){c.scale(1.8,1.8);gift(0,10)}else{c.font='bold 30px sans-serif';c.fillStyle=cream;c.fillText('家',0,10)}c.restore()
 }
}

function draw(){
c.clearRect(0,0,viewWidth,viewHeight);camera()
if(second&&!third){
R(1221,515,100,147,'#783629')
for(let i=0;i<10;i++)R(1222,515+i*15,98,14,i%2?'#ad5b32':'#b76636')
R(1230,521,82,152,'#62182a');R(1234,525,74,144,gold);R(1236,527,70,140,'#932536')
for(let j=0;j<6;j++)star(1271,538+23*j)
}
for(let p of people)if(p.wait<=0){c.beginPath();c.moveTo(p.a,p.b);for(let j=-32;j<=32;j++){let z=p.angle+j*Math.acos(.9)/32,d=ray(p,z);c.lineTo(p.a+Math.cos(z)*d,p.b+Math.sin(z)*d)}c.closePath();c.fillStyle='#ffcf3190';c.fill();c.strokeStyle=gold;c.lineWidth=2;c.stroke()}
let left=targets.filter(q=>!q.done).length
$('#num').textContent='🎁 '+(targets.length-left)+' / '+targets.length
$('#tip').textContent=hidden?'已伪装 · 松开恢复':!left?'返回壁炉':state==='ready'?'拖动摇杆出发 · 靠近发光礼盒自动送礼':pup?'狗叫扣 3 秒 · 按住伪装可躲开':'避开黄光 · 按住伪装躲过住户'
glow(exitX,exitY,75,left?'#8fd6ff90':'#83ffbb');tag(exitX,exitY,left?'壁炉':'返回壁炉',36)
for(let q of targets){let h=q.b+Math.sin(clock*4)*5;if(!q.done)glow(q.a,h-22,76,'#ffec67');sprite(q.a,h,q.done?1.6:2.7,()=>{gift(0,216,q.done?'#39785a':red);if(!q.done){star(-12,198);star(12,207)}})}
for(let p of people){
if(p.wait>0&&!p.route.length){tag(second?p.a:p.i?1380:420,second?p.b:p.i?590:225,'Z z');continue}
if(p.wait>0&&p.route.length===6){tag(p.a,p.b,'！'+p.msg,20);continue}
sprite(p.a,p.b,2,()=>actor(0,false,Math.sign(Math.cos(p.angle)),p.wait<=0,p.i))
if(p.wait>0)tag(p.a,p.b,p.msg,98)}
dogDraw();sprite(x,hy,portraitMode.matches?2.7:2.45,()=>actor(0,true,face,walk))
c.save();c.translate(x,hy);upright();c.font='bold 38px sans-serif';c.textAlign='center';c.strokeStyle=ink;c.lineWidth=5;c.strokeText('▼',0,-119);c.fillStyle=cream;c.fillText('▼',0,-119);c.restore()
}

let last=0
function frame(ms){let dt=Math.min(.04,(ms-last)/1000);last=ms;clock+=dt;viewport();if(state==="hall"){hallway(dt);requestAnimationFrame(frame);return}update(dt);draw();guide();requestAnimationFrame(frame)}
const corridor=new Image(),doorsX=families.map((_,i)=>[256,844,1420][i%3]+1672*Math.floor(i/3))
corridor.src='hall.png'
let pos=0,scrollXHall=0,goal=null,near=-1
function unlocked(i){return i===0||records.some(r=>r.level===i)}
function lobby(){
 clearInput();state='hall';panel.hidden=true;hidden=false;goal=null
 $('main').classList.add('inHall')
 pos=doorsX[stage];near=stage;face=1;scrollXHall=offset()
 $('#pa').hidden=$('#box').hidden=true
 $('#lvl').textContent='圣诞长廊'
 $('#timer').textContent=''
 $('#num').textContent='已送达 '+new Set(records.map(r=>r.level)).size+' / 9'
}
function offset(){if(portraitMode.matches)return pos-viewWidth/2;return Math.max(-220,Math.min(3564,pos-836))}
function enter(){
 if(near<0||!unlocked(near))return
 stage=near;clearInput();tone(659);reset()
}
$('#hallBtn').onclick=lobby
$('#enterDoor').onclick=enter
$('canvas').onclick=e=>{
 if(state!=='hall')return
 const r=e.currentTarget.getBoundingClientRect(),a=(e.clientX-r.left)*viewWidth/r.width+scrollXHall
 let i=doorsX.findIndex(v=>Math.abs(v-a)<181)
 if(i===near&&i>=0)enter()
 else goal=i<0?Math.max(256,Math.min(doorsX[8],a)):doorsX[i]
}
function hallway(dt){
 let v=vx+!!(keys.ArrowRight||keys.KeyD)-!!(keys.ArrowLeft||keys.KeyA)
 if(Math.abs(v)>.09)goal=null
 else v=0
 let prev=pos
 pos+=goal===null?Math.max(-1,Math.min(1,v))*830*dt:Math.sign(goal-pos)*Math.min(Math.abs(goal-pos),820*dt)
 pos=Math.max(256,Math.min(doorsX[8],pos))
 if(pos===goal)goal=null
 if(prev!==pos)face=Math.sign(pos-prev)
 scrollXHall+=(offset()-scrollXHall)*(1-Math.exp(-12*dt))
 near=doorsX.findIndex(a=>Math.abs(pos-a)<164)
 c.save();c.fillStyle='#12152c';c.fillRect(0,0,viewWidth,viewHeight)
 c.translate(-scrollXHall,(viewHeight-941)/2)
 if(corridor.naturalWidth){
 for(let i=0;i<3;i++)c.drawImage(corridor,1672*i,0,1672,941)
 for(let edge of [0,5016]){c.save();c.translate(edge,0);c.scale(-1,1);c.drawImage(corridor,edge?1572:0,0,100,941,edge?-222:0,0,222,941);c.restore()}
 }
 for(let [i,a] of doorsX.entries()){
 let open=unlocked(i),done=records.some(r=>r.level===i+1)
 if(!open){c.fillStyle='#06102691';c.beginPath();c.roundRect(a-102,228,204,399,[100,100,0,0]);c.fill()}
 if(i===near){glow(a,650,185,open?'#ffd664be':'#91bdff69');tag(a,164,open?'▼ 点击房门':'先通过第 '+i+' 关')}
 c.fillStyle=open?'#762331':'#1b263e';c.strokeStyle=open?gold:'#acb5cf';c.lineWidth=5;c.beginPath();c.roundRect(a-93,382,186,67,18);c.fill();c.stroke()
 c.font='bold 42px sans-serif';c.textAlign='center';c.fillStyle=cream;c.fillText((done?'✓ ':open?'★ ':'🔒 ')+'0'+(i+1),a,431)
 tag(a,502,families[i]+'的家')
 }
 t=clock;sprite(pos,808,5.6,()=>actor(0,true,face,prev!==pos));c.restore()
 let active=near>=0&&unlocked(near)
 $('#enterDoor').hidden=!active
 $('#tip').textContent=near<0?'左右移动 · 点击远处的门自动走近':families[near]+'的家　🎁 × '+[2,3,4,4,5,5,6,7,8][near]+'　'+(active?'点门进入':'尚未解锁')+'　|　左右移动选关'
}

function start(){stage=Math.min(8,records[0]?.level||0);reset();lobby();requestAnimationFrame(frame)}
init().finally(start)
