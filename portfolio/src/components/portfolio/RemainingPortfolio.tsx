"use client";

import { CSSProperties, useEffect, useId, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowRight, Camera, ChevronDown, ChevronLeft, ChevronRight, FileDown, Mail, Star, UserRound } from "kubai-icons-react/line";
import { BrandIcon } from "@/components/BrandIcon";
import type { ComponentType } from "react";
import { SquircleBox, SquircleButton, SquircleLink } from "@/components/squircle/SquircleControl";
import { FooterOverscrollGlow } from "@/components/portfolio/FooterOverscrollGlow";
import { ElasticSeparator } from "@/components/portfolio/ElasticSeparator";
import {cvHref} from "@/data/cv";
import {cardThumb,homeProjects as projects,type PortfolioProject} from "@/data/projects";

type Lang = "it" | "en";

const PassionStickers = dynamic(() => import("@/components/portfolio/PassionStickers").then(module => module.PassionStickers), { ssr: false });
const TravelGallery = dynamic(() => import("@/components/portfolio/TravelGallery").then(module => module.TravelGallery), { ssr: false, loading: () => <SectionSkeleton kind="photos" /> });

const text = {
  it:{projects:"In primo piano",all:"Vedi tutti",about:"Su di me",profile:"Profilo",experience:"Esperienza",education:"Istruzione",skills:"Competenze",download:"Scarica CV",contact:"Contattami",popular:"Più scelto",profileText:"Mi interessa capire come le persone cercano, leggono e interpretano le informazioni, e tradurlo in interfacce chiare. Conosco abbastanza il codice da prototipare e da lavorare bene con chi sviluppa."},
  en:{projects:"Featured",all:"View all",about:"About me",profile:"Profile",experience:"Experience",education:"Education",skills:"Skills",download:"Download CV",contact:"Contact me",popular:"Most popular",profileText:"I’m interested in how people search for, read and interpret information, and in turning that into clear interfaces. I know enough code to prototype and to work well with developers."},
};

export function RemainingPortfolio({lang}:{lang:Lang}){
  const t=text[lang]; const projectDeck=useRef<HTMLDivElement>(null); const [cvOpen,setCvOpen]=useState(false); const [travelOpen,setTravelOpen]=useState(false);
  return <div className="react-portfolio">
    <ElasticSeparator label={lang==="it"?"Separatore tra contatti e progetti":"Separator between contacts and projects"}/>
    <section className="react-section projects-section"><div className="projects-section-head" data-kubai-trigger><h2 className="section-title"><Star size={22} strokeWidth={1.5} trigger="parent"/>{t.projects}</h2><a className="projects-gallery-link" href="/gallery" data-kubai-trigger aria-label={lang==="it"?"Vedi tutti i progetti":"View all projects"}><ChevronRight size={22} strokeWidth={1.75} trigger="parent"/></a></div><div className="react-slider-wrap"><SquircleButton className="react-arrow prev" aria-label={lang==="it"?"Progetti precedenti":"Previous projects"} onClick={()=>projectDeck.current?.scrollBy({left:-384,behavior:"smooth"})}><i aria-hidden="true"><ChevronLeft size={20} strokeWidth={1.75}/></i></SquircleButton><div className="react-project-deck" ref={projectDeck}>{projects.map(p=><ProjectCard key={p.title} project={p} lang={lang}/>) }<SquircleLink className="view-all-card" href="/gallery" data-kubai-trigger><span className="view-all-label">{t.all}</span><small className="view-all-sub">{lang==="it"?"Tutti i casi studio":"All case studies"}</small><span className="view-all-icon"><ArrowRight size={20} strokeWidth={1.75} trigger="parent"/></span></SquircleLink></div><SquircleButton className="react-arrow next" aria-label={lang==="it"?"Progetti successivi":"Next projects"} onClick={()=>projectDeck.current?.scrollBy({left:384,behavior:"smooth"})}><i aria-hidden="true"><ChevronRight size={20} strokeWidth={1.75}/></i></SquircleButton></div></section>
    <ElasticSeparator/>
    <Accordion id="portfolio-about" icon={UserRound} title={t.about} open={cvOpen} setOpen={setCvOpen}><div className="react-cv"><aside><h3>Paolo Pirruccio</h3><span className="role">UX Designer</span><Info title={t.skills}><p>{lang==="it"?<>Ricerca e test con utenti<br/>Architettura dell’informazione<br/>Prototipazione in Figma<br/>Accessibilità<br/>HTML e CSS per prototipi</>:<>User research and testing<br/>Information architecture<br/>Prototyping in Figma<br/>Accessibility<br/>HTML and CSS for prototypes</>}</p></Info><SquircleLink className="cv-download" href={cvHref(lang)} data-kubai-trigger><FileDown size={20} strokeWidth={2} trigger="parent"/> {t.download}</SquircleLink></aside><div className="cv-content"><Info title={t.profile}><p>{t.profileText}</p></Info><Info title={t.experience}><Entry title="Digital Marketing & UX" meta="CityComm s.r.l · Laprendoconsport.it"/><Entry title={lang==="it"?"Volontario FAI":"FAI Volunteer"} meta="Fondo Ambiente Italiano · Siracusa"/></Info><Info title={t.education}><Entry title={lang==="it"?"Magistrale in Informatica Umanistica":"Master’s Degree in Digital Humanities"} meta={lang==="it"?"Università di Pisa · In corso":"University of Pisa · Ongoing"}/><Entry title={lang==="it"?"Laurea in Informatica Umanistica":"Bachelor’s Degree in Digital Humanities"} meta="Università di Pisa · 2025"/></Info></div></div></Accordion>
    <ElasticSeparator/>
    <Accordion className="miscellaneous-accordion" icon={Camera} title={lang==="it"?"Cose varie":"Odds and ends"} open={travelOpen} setOpen={setTravelOpen}>{travelOpen?<TravelGallery lang={lang}/>:null}</Accordion>
    <PortfolioFooter lang={lang}/>
  </div>;
}

function projectMonogram(title:string){const ignored=new Set(["il","lo","la","i","gli","le","the","project"]);const words=title.trim().split(/\s+/).filter(word=>!ignored.has(word.toLowerCase()));return words.slice(0,2).map(word=>word[0]).join("").toUpperCase()||title.slice(0,2).toUpperCase()}
export function ProjectCard({project:p,lang}:{project:PortfolioProject;lang:Lang}){
  const [logoError,setLogoError]=useState(false);
  const hasLogo=Boolean(p.logo)&&!logoError;
  const studyLabel=`${p.title} — ${lang==="it"?"leggi il case study":"read the case study"}`;
  return <article className={`react-project-card is-${p.tier}`} style={{"--proj-color":p.color} as CSSProperties}>
    <span className="project-card-shadow" aria-hidden="true"><SquircleBox className="project-card-surface"/></span><div className="project-thumbs"><img className="back" src={cardThumb(p.images[1]||p.images[0])} alt="" width={300} height={200} loading="lazy" decoding="async"/><img className="front" src={cardThumb(p.images[0])} alt="" width={300} height={200} loading="lazy" decoding="async"/></div><div className="project-body"><SquircleBox className={`project-logo${hasLogo?"":" is-monogram"}`}>{hasLogo&&<img src={p.cardLogo||p.logo} alt="" width={48} height={48} loading="lazy" decoding="async" onError={()=>setLogoError(true)}/>}<i aria-hidden="true">{projectMonogram(p.title)}</i></SquircleBox><small className="project-meta">{p.meta[lang]}</small><strong>{p.title}</strong><p>{p.desc[lang]}</p></div>
    <a className="project-case-link" href={p.href} aria-label={studyLabel} title={studyLabel}></a>
  </article>;
}
export function PortfolioFooter({lang,showStickers=true}:{lang:Lang;showStickers?:boolean}){
  const now=new Date();
  return <><footer className={`react-footer${showStickers?"":" without-stickers"}`} id="portfolio-footer"><div className="react-footer-meta"><p>© {now.getFullYear()} Paolo Pirruccio. All rights reserved. · <a className="portfolio-privacy-link" href="/privacy">Privacy policy</a></p><div className="footer-socials-react"><a href="mailto:pirruccio.01@gmail.com" aria-label={lang==="it"?"Invia una email":"Send an email"}><Mail size={20} strokeWidth={1.75}/></a><a href="https://www.instagram.com/pirruccio_paolo/" aria-label="Instagram"><BrandIcon name="instagram"/></a><a href="https://www.linkedin.com/in/paolopirruccio/" aria-label="LinkedIn"><BrandIcon name="linkedin"/></a><a href="https://t.me/sunriseshy" aria-label="Telegram"><BrandIcon name="telegram"/></a><a href="https://www.paypal.me/PaoloPirruccio" aria-label="PayPal"><BrandIcon name="paypal"/></a></div></div>{showStickers?<LazyPassionStickers lang={lang}/>:null}</footer><FooterOverscrollGlow/></>;
}
function LazyPassionStickers({lang}:{lang:Lang}){const host=useRef<HTMLDivElement>(null);const[ready,setReady]=useState(false);useEffect(()=>{const node=host.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setReady(true);observer.disconnect()}},{rootMargin:"240px"});observer.observe(node);return()=>observer.disconnect()},[]);return <div ref={host}>{ready?<PassionStickers lang={lang}/>:null}</div>}
function SectionSkeleton({kind}:{kind:"photos"}){return <div className={`section-loading-skeleton is-${kind}`} role="status" aria-label="Caricamento contenuti"><span/><span/><span/><i/></div>}
type SectionIcon=ComponentType<{size?:number;strokeWidth?:number;trigger?:"hover"|"parent"|"none"}>;
function Accordion({title,icon:Icon,open,setOpen,children,id,className=""}:{title:string;icon?:SectionIcon;open:boolean;setOpen:(v:boolean)=>void;children:React.ReactNode;id?:string;className?:string}){const uid=useId(),bodyId=`accordion-${uid.replace(/:/g,"")}`,sectionRef=useRef<HTMLElement>(null);
  // All'apertura porta il titolo in cima allo schermo, così il contenuto si apre sotto.
  const toggle=()=>{const next=!open;setOpen(next);if(!next)return;requestAnimationFrame(()=>{const el=sectionRef.current;if(!el)return;const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY,behavior:reduce?"auto":"smooth"});});};
  return <section ref={sectionRef} className={`react-section accordion ${open?"is-open":""} ${className}`.trim()} id={id}><button type="button" className="accordion-head" data-kubai-trigger onClick={toggle} aria-expanded={open} aria-controls={bodyId}><h2 className="section-title">{Icon&&<Icon size={22} strokeWidth={1.5} trigger="parent"/>}{title}</h2><i className={`accordion-chevron ${open?"open":""}`} aria-hidden="true"><ChevronDown size={22} strokeWidth={1.5}/></i></button><div id={bodyId} className={`accordion-body ${open?"open":""}`} role="region" aria-hidden={!open}>{children}</div></section>}
function Info({title,children}:{title:string;children:React.ReactNode}){return <section className="cv-info"><h4>{title}</h4>{children}</section>}
function Entry({title,meta}:{title:string;meta:string}){return <div className="cv-entry"><strong>{title}</strong><span>{meta}</span></div>}
