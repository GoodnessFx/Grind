import { useEffect, useRef, useState } from 'react'

const screens = [
  {label:'Market', title:'Find it nearby.', detail:'From people on your campus.', cards:[['Knotless braids','₦8,500'],['Jollof and chicken','₦3,500']]},
  {label:'Nearby', title:'Find your people.', detail:'Your campus, a little closer.', cards:[['Campus map','Find familiar spots'],['Your avatar','Choose your look']]},
  {label:'Lock in', title:'Make it count.', detail:'Small steps. Real momentum.', cards:[['Build a portfolio','10 min · Start small'],['Find your focus','Go at your pace']]},
]
function LightField(){
  const canvas=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const el=canvas.current
    if(!el||!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches||navigator.hardwareConcurrency<=4)return
    const gl=el.getContext('webgl',{alpha:true,antialias:false})
    if(!gl)return
    const program=gl.createProgram(), buffer=gl.createBuffer()
    if(!program||!buffer)return
    const shaders:WebGLShader[]=[]
    function shader(type:number,source:string){
      const s=gl!.createShader(type)
      if(!s)return null
      shaders.push(s);gl!.shaderSource(s,source);gl!.compileShader(s)
      return gl!.getShaderParameter(s,gl!.COMPILE_STATUS)?s:null
    }
    const clean=()=>{shaders.forEach(s=>gl.deleteShader(s));gl.deleteBuffer(buffer);gl.deleteProgram(program)}
    const vertex=shader(gl.VERTEX_SHADER,'attribute vec2 p; varying vec2 uv; void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}')
    const fragment=shader(gl.FRAGMENT_SHADER,`precision mediump float;
      varying vec2 uv; uniform vec2 light;
      void main(){
        vec2 q=uv-vec2(.5,.46);
        float ripple=abs(length(q*vec2(1.,1.23)+vec2(q.y*q.y*.7,0.))-.39);
        float rim=exp(-ripple*44.)*.18;
        float gloss=exp(-distance(uv,light)*5.)*.78;
        gl_FragColor=vec4(mix(vec3(.68,.77,.69),vec3(1.),gloss),rim+gloss*.35);
      }`)
    if(!vertex||!fragment){clean();return}
    gl.attachShader(program,vertex);gl.attachShader(program,fragment);gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){clean();return}
    gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    const p=gl.getAttribLocation(program,'p'),light=gl.getUniformLocation(program,'light')
    gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0)
    const host=el.parentElement!
    let frame=0
    function draw(x:number,y:number){
      cancelAnimationFrame(frame)
      frame=requestAnimationFrame(()=>{gl!.uniform2f(light,x,y);gl!.drawArrays(gl!.TRIANGLES,0,3)})
    }
    const move=(event:PointerEvent)=>{const rect=host.getBoundingClientRect();draw((event.clientX-rect.left)/rect.width,1-(event.clientY-rect.top)/rect.height)}
    const reset=()=>draw(.34,.74)
    host.addEventListener('pointermove',move);host.addEventListener('pointerleave',reset);reset()
    return ()=>{cancelAnimationFrame(frame);host.removeEventListener('pointermove',move);host.removeEventListener('pointerleave',reset);clean()}
  },[])
  return <canvas ref={canvas} aria-hidden="true" width={384} height={336} className="pointer-events-none absolute inset-0 size-full"/>
}

export default function PhonePreview(){
  const [active,setActive]=useState(1)
  const ordered=[(active+2)%3,active,(active+1)%3]
  return <figure aria-label="Grind on mobile" className="phone-stage glass-surface relative isolate flex min-h-[435px] flex-col items-center justify-center overflow-hidden rounded-[32px] sm:min-h-[510px]">
    <LightField/>
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-[12%] bottom-[13%] h-[24%] rounded-full bg-[#b8c9ba]/40 blur-3xl"/>
    <div className="relative flex w-full flex-1 items-center justify-center">
      {ordered.map((screen,i)=>{const s=screens[screen];return <div key={s.label} aria-hidden={i!==1||undefined} className={`device device-${i} relative h-[328px] w-[162px] shrink-0 rounded-[28px] border-[5px] border-[#181b19] bg-white p-2.5 ring-1 ring-[#666e68] sm:h-[385px] sm:w-[184px] sm:p-3`}>
        <div className="flex items-center justify-between text-xs font-semibold"><span>9:41</span><span className="absolute left-1/2 top-2 h-3 w-12 -translate-x-1/2 rounded-full bg-[#141815]"/><span>▰</span></div>
        <p className="mt-5 text-xs font-bold text-[#0071e3]">{s.label}</p><p className="mt-2 text-[22px] leading-tight font-bold tracking-tight">{s.title}</p><p className="mt-1 text-xs text-[#465647]">{s.detail}</p>
        <div className="mt-3 grid gap-2">{s.cards.map(([title,info],j)=><div key={title} className={`rounded-xl p-2.5 ${j===0?'bg-[#e4efe1]':'bg-[#f1f3ef]'}`}><div className="mb-1.5 flex size-6 items-center justify-center rounded-lg bg-white text-[#0071e3]"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={j?'M4 19h16M7 15l4-5 3 3 4-7':'M4 7h16v11H4zM4 11h16'}/></svg></div><p className="text-xs font-bold">{title}</p><p className="mt-1 text-xs text-[#405641]">{info}</p></div>)}</div>
        <span className="absolute bottom-1.5 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-[#181b19]"/>
      </div>})}
    </div>
    <figcaption className="glass-surface relative z-10 mx-auto mb-4 flex max-w-[calc(100%-24px)] gap-1 rounded-full p-1" aria-label="Explore phone screens">{screens.map((screen,i)=><button key={screen.label} type="button" className="min-h-11 whitespace-nowrap rounded-full px-3 text-sm font-semibold text-[#36483a] hover:bg-white aria-pressed:bg-[#23382a] aria-pressed:text-white" aria-pressed={active===i} onClick={()=>setActive(i)}>{screen.label}</button>)}</figcaption>
  </figure>
}
