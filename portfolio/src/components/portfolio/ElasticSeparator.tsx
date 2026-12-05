"use client";

import {useEffect,useRef} from "react";

/** Molla smorzata minimale: sostituisce motion (≈100 KB) e gira solo mentre c'è movimento. */
type Spring={value:number;velocity:number;target:number;stiffness:number;damping:number;mass:number};
const spring=(value:number,stiffness:number,damping:number,mass=1):Spring=>({value,velocity:0,target:value,stiffness,damping,mass});
const BASE=36;

export function ElasticSeparator({label="Separatore elastico"}:{label?:string}){
  const host=useRef<SVGSVGElement>(null),path=useRef<SVGPathElement>(null);
  const state=useRef({width:1,dragging:false,moved:false,startY:0,tapOnly:false,reduced:false,frame:0,last:0,
    x:spring(.5,250,16),y:spring(0,225,5.8,.58)});

  const draw=()=>{const s=state.current,w=s.width,cx=Math.max(0,Math.min(w,s.x.value)),cy=BASE+s.y.value;path.current?.setAttribute("d",`M0 ${BASE} Q${cx} ${cy} ${w} ${BASE}`)};
  const step=(now:number)=>{
    const s=state.current,dt=Math.min(.032,(now-(s.last||now))/1000)||1/60;s.last=now;
    let active=s.dragging;
    for(const sp of [s.x,s.y]){
      // Integrazione semi-implicita in sotto-passi: stabile anche con molle rigide.
      for(let i=0;i<4;i++){const h=dt/4,force=-sp.stiffness*(sp.value-sp.target)-sp.damping*sp.velocity;sp.velocity+=force/sp.mass*h;sp.value+=sp.velocity*h}
      if(Math.abs(sp.velocity)>.01||Math.abs(sp.value-sp.target)>.05)active=true;else{sp.value=sp.target;sp.velocity=0}
    }
    draw();
    s.frame=active?requestAnimationFrame(step):0;
  };
  const kick=()=>{const s=state.current;if(!s.frame){s.last=0;s.frame=requestAnimationFrame(step)}};
  const settle=()=>{const s=state.current;s.x.target=s.width/2;s.y.target=0;if(s.reduced){s.x.value=s.x.target;s.y.value=0;s.x.velocity=s.y.velocity=0;draw();return}kick()};
  const setDirect=(x:number,y:number)=>{const s=state.current;s.x.value=s.x.target=x;s.y.value=s.y.target=y;s.x.velocity=s.y.velocity=0;draw()};

  useEffect(()=>{
    const svg=host.current,s=state.current;if(!svg)return;
    const media=matchMedia("(max-width: 768px), (pointer: coarse)"),motion=matchMedia("(prefers-reduced-motion: reduce)");
    const updateMode=()=>{s.tapOnly=media.matches;s.reduced=motion.matches};
    const update=()=>{s.width=svg.getBoundingClientRect().width||1;if(!s.frame){s.x.value=s.x.target=s.width/2;draw()}};
    updateMode();update();
    media.addEventListener("change",updateMode);motion.addEventListener("change",updateMode);
    const observer=new ResizeObserver(update);observer.observe(svg);
    return()=>{media.removeEventListener("change",updateMode);motion.removeEventListener("change",updateMode);observer.disconnect();cancelAnimationFrame(s.frame);s.frame=0};
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[]);

  const release=(pointerId?:number)=>{
    const s=state.current;if(!s.dragging)return;s.dragging=false;
    const svg=host.current;if(pointerId!==undefined&&svg?.hasPointerCapture(pointerId))svg.releasePointerCapture(pointerId);
    if(!s.reduced&&!s.moved)s.y.value=s.startY<=BASE?16:-16;
    settle();
  };
  const pulse=(clientX?:number)=>{
    const s=state.current;if(s.reduced)return;const rect=host.current?.getBoundingClientRect();
    s.x.value=rect&&clientX!==undefined?clientX-rect.left:s.width/2;s.y.value=18;settle();
  };

  return <svg ref={host} className="elastic-separator" role="button" aria-label={label} tabIndex={0} preserveAspectRatio="none"
    onClick={event=>{if(state.current.tapOnly)pulse(event.clientX)}}
    onPointerDown={event=>{const s=state.current;if(s.tapOnly)return;const rect=event.currentTarget.getBoundingClientRect();s.dragging=true;s.moved=false;s.startY=event.clientY-rect.top;setDirect(event.clientX-rect.left,s.y.value);try{event.currentTarget.setPointerCapture(event.pointerId)}catch{}}}
    onPointerMove={event=>{const s=state.current;if(s.tapOnly||!s.dragging)return;const rect=event.currentTarget.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom){release(event.pointerId);return}const offset=event.clientY-rect.top-BASE;s.moved=s.moved||Math.abs(offset)>4;setDirect(event.clientX-rect.left,Math.max(-54,Math.min(54,offset*1.35)))}}
    onPointerLeave={event=>{if(!state.current.tapOnly)release(event.pointerId)}}
    onPointerUp={event=>{if(!state.current.tapOnly)release(event.pointerId)}}
    onPointerCancel={event=>{if(!state.current.tapOnly)release(event.pointerId)}}
    onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();pulse()}}}><path ref={path} d={`M0 ${BASE} L1 ${BASE}`} fill="none" vectorEffect="non-scaling-stroke"/></svg>;
}
