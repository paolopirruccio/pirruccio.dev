export type Lang = "it" | "en";

export type PortfolioProject = {
  title:string;
  color:string;
  logo:string;
  /** Versione ridotta del logo per le card (mostrato a ~43 px). */
  cardLogo?:string;
  images:string[];
  href:string;
  liveHref?:string;
  desc:Record<Lang,string>;
  /** Ruolo e contesto, mostrati sopra il titolo della card. */
  meta:Record<Lang,string>;
  /** featured: card grande in home; secondary: in home; archive: solo nella galleria. */
  tier:"featured"|"secondary"|"archive";
};

export const portfolioProjects:PortfolioProject[]=[
  {title:"Laprendoconsport",color:"#c14a22",logo:"/case-studies/laprendoconsport/pittogramma.svg",images:["/assets/opt/laprendoconsport.webp"],href:"/case-study/laprendoconsport",liveHref:"/laprendoconsport.html",desc:{it:"Identità e piattaforma web per un progetto su sport e inclusione.",en:"Identity and web platform for a project on sport and inclusion."},meta:{it:"Tirocinio CityComm · 2025",en:"Internship at CityComm · 2025"},tier:"featured"},
  {title:"La Bussola di Infouma",color:"#6d5210",logo:"/assets/opt/compass-logo.webp",cardLogo:"/assets/opt/logo/bussola.webp",images:["/assets/opt/bussola.webp","/assets/opt/bussola-2.webp","/assets/opt/bussola-3.webp"],href:"/case-study/bussola-infouma",liveHref:"/bussola/index.html",desc:{it:"Aule libere, orari e risorse per chi studia a Pisa.",en:"Free rooms, timetables and resources for students in Pisa."},meta:{it:"Progetto personale",en:"Personal project"},tier:"featured"},
  {title:"CINeo",color:"#879414",logo:"/cineo/assets/cineo-icon.png",cardLogo:"/assets/opt/logo/cineo.webp",images:["/assets/opt/cineo.webp","/assets/opt/cineo-2.webp","/assets/opt/cineo-3.webp"],href:"/case-study/cineo",liveHref:"/cineo/index.html",desc:{it:"Una biblioteca digitale di film.",en:"A digital film library."},meta:{it:"Biblioteche digitali",en:"Digital libraries"},tier:"secondary"},
  {title:"Il Sarcofago Tebanianus",color:"#4a3526",logo:"/3D/resources/svg decorativi/incappucciati.svg",cardLogo:"/assets/opt/logo/sarcofago.webp",images:["/assets/opt/3d.webp","/assets/opt/3d-2.webp","/assets/opt/3d-3.webp"],href:"/case-study/sarcofago-tebanianus",liveHref:"/3D/index.html",desc:{it:"Un reperto da esplorare in 3D.",en:"Explore an ancient artifact in 3D."},meta:{it:"Beni culturali · 3D",en:"Cultural heritage · 3D"},tier:"secondary"},
  {title:"Text Encoding Project",color:"#186a5e",logo:"/codifica/immagini/logo.webp",cardLogo:"/assets/opt/logo/codifica.webp",images:["/assets/opt/codifica.webp","/assets/opt/codifica-2.webp","/assets/opt/codifica-3.webp"],href:"/case-study/text-encoding",liveHref:"/codifica/codifica.html",desc:{it:"Testi da codificare e confrontare.",en:"Encode and compare texts."},meta:{it:"Codifica di testi · 2025",en:"Text encoding · 2025"},tier:"secondary"},
  {title:"AsterGift",color:"#7d2fb0",logo:"/case-studies/astergift/marchio.svg",images:["/assets/opt/astergift.webp"],href:"/case-study/astergift",desc:{it:"Un’identità per regalare stelle.",en:"A brand for gifting stars."},meta:{it:"Identità visiva",en:"Visual identity"},tier:"archive"},
  {title:"BlogOwl",color:"#5b37c4",logo:"/bdd/illustrazioni/logo-navbar.svg",images:["/assets/opt/blogowl.webp"],href:"/case-study/blogowl",liveHref:"/bdd/login.html",desc:{it:"Una community di blog.",en:"A community of blogs."},meta:{it:"Esercizio PHP",en:"PHP exercise"},tier:"archive"},
  {title:"NASA Project",color:"#1f4bad",logo:"/ppw/favicon.webp",images:["/assets/opt/ppw.webp","/assets/opt/ppw-2.webp","/assets/opt/ppw-3.webp"],href:"/case-study/nasa",liveHref:"/ppw/index.html",desc:{it:"Un sito alla scoperta di Marte.",en:"A website exploring Mars."},meta:{it:"Primo sito",en:"First website"},tier:"archive"},
];

/** Miniatura 300×200 generata in /assets/opt/thumb per le immagini ottimizzate (le card le mostrano a 142×94). */
export const cardThumb=(src:string)=>src.startsWith("/assets/opt/")?src.replace("/assets/opt/","/assets/opt/thumb/"):src;

export const homeProjects=portfolioProjects.filter(project=>project.tier!=="archive");
