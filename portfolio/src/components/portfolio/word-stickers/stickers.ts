export type StickerLang="it"|"en";
export interface StickerDef{word:string;en:string;font:string;weight:number;fill:string;outline:string;x:number;y:number;rot:number}
export const STICKERS:StickerDef[]=[
  {word:"DESIGN",en:"DESIGN",font:"Inter, system-ui, sans-serif",weight:600,outline:"#ffd84a",fill:"#171717",x:.16,y:.22,rot:0},
  {word:"MUSICA",en:"MUSIC",font:"Inter, system-ui, sans-serif",weight:600,outline:"#ff84b7",fill:"#18352d",x:.66,y:.2,rot:0},
  {word:"CINEMA",en:"MOVIES",font:"Inter, system-ui, sans-serif",weight:600,outline:"#6d58ff",fill:"#f5efe3",x:.8,y:.63,rot:0},
  {word:"LIBRI",en:"BOOKS",font:"Inter, system-ui, sans-serif",weight:600,outline:"#ef5b3f",fill:"#ffd84a",x:.31,y:.69,rot:0},
  {word:"VIAGGI",en:"TRAVEL",font:"Inter, system-ui, sans-serif",weight:600,outline:"#7ed9ad",fill:"#15322c",x:.17,y:.49,rot:0},
  {word:"TECH",en:"TECH",font:"Inter, system-ui, sans-serif",weight:600,outline:"#b8c6ff",fill:"#ef5b3f",x:.54,y:.47,rot:0},
];
