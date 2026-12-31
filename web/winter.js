// Site decoration only. Embedded components keep their host's background.
;(() => {
  if (new URLSearchParams(location.search).has('embed')) return
  const body=document.body
  const fade=document.createElement('div')
  fade.id='pageVeil'
  fade.setAttribute('aria-hidden','true')
  body.append(fade)
  let frame
  function checkEdge(){
    if(frame)return
    frame=requestAnimationFrame(()=>{
      frame=0
      const room=document.documentElement.scrollHeight-window.innerHeight-window.scrollY
      fade.style.opacity=Math.max(0,Math.min(1,room/96))
    })
  }
  addEventListener('scroll',checkEdge,{passive:true})
  new ResizeObserver(checkEdge).observe(body)
  addEventListener('resize',checkEdge)
  checkEdge()
})()
