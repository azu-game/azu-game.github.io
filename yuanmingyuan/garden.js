// Stream the original compressed data without inlining or decoding base64.
async function gardenAsset(path,as='arrayBuffer'){
 const r=await fetch(path)
 if(!r.ok)throw Error(path+' '+r.status)
 return new Response(r.body.pipeThrough(new DecompressionStream('gzip')))[as]()
}
async function gardenEngine(){
 // Each frame needs its own Three instance for typed-array checks.
 let code
 try{code=parent.gardenSource}catch{}
 if(!code)code=await gardenAsset('model/three.bin','text')
 window.gardenSource=code
 const engine=document.createElement('script')
 engine.textContent='window.YMEngine={};((exports)=>{'+code+'})(window.YMEngine);'
 document.head.append(engine);engine.remove()
 return window.YMEngine
}
// In portrait, horizontal drags adjust the rear view and walking heading together.
function rearView(surface,available,rotate){
 let swipe=null
 const cancel=()=>{swipe=null}
 surface.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button||!available()){cancel();return}
  swipe={id:e.pointerId,x:e.clientX,y:e.clientY,active:false}
  surface.setPointerCapture(e.pointerId)
 },true)
 surface.addEventListener('pointermove',e=>{
  if(!swipe||swipe.id!==e.pointerId)return
  if(!available()){cancel();return}
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
  if(!swipe.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return
   if(Math.abs(dy)>Math.abs(dx)){cancel();return}
   swipe.active=true
  }
  swipe.x=e.clientX
  rotate(dx*2.6/Math.max(320,surface.clientWidth))
 },true)
 for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,cancel,true)
 window.addEventListener('blur',cancel)
 return cancel
}
