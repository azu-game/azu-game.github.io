(()=>{
 const $=id=>document.getElementById(id),hai=!!$('fountain'),main=!!$('travel')
 const icons={
 sound:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 map:'M3 3h18v18H3z M3 9h7v12m4-18v11h7 M5 6h2 M17 17h1',
 center:'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 1v5m0 12v5M1 12h5m12 0h5M12 11v2'
 }
 function icon(b,key,label){
  b.innerHTML='<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+icons[key]+'"/></svg>'
  b.title=label;b.setAttribute('aria-label',label)
 }
 function button(p,label,fn,key){
  let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn
  if(key)icon(b,key,label);p.append(b);return b
 }
 let shared
 try{shared=parent!==window&&parent.gardenMusic}catch{}
 if(!shared){
  const track=new Audio();track.loop=true;track.preload='none';track.src='garden.m4a'
  let enabled=true,starting=false,started=false
  try{enabled=localStorage.getItem('ymy.music')!=='off'}catch{}
  const views=new Set(),refresh=()=>views.forEach(f=>f(enabled&&(starting||!track.paused)))
  function play(){
   if(!enabled||starting||!track.paused||document.hidden)return
   starting=true;refresh()
   track.play().then(()=>{started=true}).catch(()=>{}).finally(()=>{starting=false;refresh()})
  }
  function toggle(){
   enabled=!(enabled&&(starting||!track.paused))
   try{localStorage.setItem('ymy.music',enabled?'on':'off')}catch{}
   if(enabled)play();else track.pause()
   refresh()
  }
  track.addEventListener('pause',refresh);track.addEventListener('playing',refresh)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)track.pause();else if(started)play()})
  shared=window.gardenMusic={play,toggle,add(f){views.add(f);refresh()},remove(f){views.delete(f)}}
 }
 let buttons=[]
 function music(p){
  const b=button(p,'音乐',shared.toggle);b.className='musicKey';buttons.push(b)
 }
 if(!hai)music(document.querySelector('header .tools'))
 if(main||hai){
  const bar=document.createElement('div');bar.className='walkMenu'
  ;(hai?$('game'):$('travel')).append(bar)
  const left=document.createElement('div'),right=document.createElement('div');bar.append(left,right)
  button(left,'看地图',()=>$(hai?'wide':'fromWalk').click())
  button(left,'选景点',()=>{if(main)$('changeWalk').click();else if(parent!==window)parent.postMessage({openRoutes:true},location.origin);else $('atlasBtn').click()})
  if(hai)button(right,'海晏堂图册',()=>$('atlasBtn').click(),'map')
  button(right,'考据',()=>$(hai?'infoView':'notes').click(),'book')
  // Holding the joystick makes a second finger a non-primary pointer.
  // Browsers may omit its click. Handle the release once, inside the icon.
  let secondFinger=null
  const who=button(right,'切换人物',e=>{
   if(secondFinger===null||!e.detail)$('costume').click()
  })
  who.className='roleKey';who.textContent=''
  const costume=$('costume')
  for(const el of [who,costume])el.setAttribute('role','switch')
  who.onpointerdown=e=>{secondFinger=e.pointerType==='touch'&&!e.isPrimary?e.pointerId:null}
  who.onpointercancel=()=>{secondFinger=null}
  who.onpointerup=e=>{
   if(e.pointerId===secondFinger&&who.contains(document.elementFromPoint(e.clientX,e.clientY)))$('costume').click()
  }
  const sync=()=>{
   for(const el of [who,costume]){
    el.title=costume.textContent
    el.setAttribute('aria-label',el.title)
    el.setAttribute('aria-checked',String(el.title==='换仕女'))
   }
  }
  new MutationObserver(sync).observe($('costume'),{childList:true});sync()
  music(right)
  if(hai){icon($('follow'),'center','镜头回正');music(document.querySelector('.head-actions'))}
  else music(document.querySelector('#travel .bar.left'))
 }
 function update(on){for(let b of buttons){icon(b,on?'sound':'mute',on?'关闭音乐':'播放音乐');b.setAttribute('aria-pressed',String(on))}}
 shared.add(update)
 addEventListener('pagehide',()=>shared.remove(update))
 addEventListener('pageshow',()=>shared.add(update))
 function unlock(e){if(!e.target.closest?.('.musicKey'))shared.play()}
 for(const event of ['pointerdown','pointerup','touchend','keydown','click'])document.addEventListener(event,unlock,true)
})()
