#!/usr/bin/env python3
"""Genera il CV in italiano e in inglese (A4, bianco e nero) con WeasyPrint.

Uso:  python3 cv/build.py      (dalla cartella portfolio)
Esce: public/assets/cv-paolo-pirruccio.pdf     (italiano, stesso indirizzo di prima)
      public/assets/cv-paolo-pirruccio-en.pdf  (inglese)

Per aggiornare il CV basta cambiare i testi in CONTENT: impaginazione e stile sono sotto.
"""
from html import escape
from pathlib import Path
import argparse
import json
import subprocess

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "public" / "fonts"
OUT = ROOT / "public" / "assets"

CONTACTS = [
    ("pirruccio.01@gmail.com", "mailto:pirruccio.01@gmail.com", "mail"),
    ("pirruccio.dev", "https://pirruccio.dev", "globe"),
    ("linkedin.com/in/paolopirruccio", "https://www.linkedin.com/in/paolopirruccio/", "user-plus"),
]

# Icone kubai per sezione (SVG in cv/icons.json, rigenerabili con: node cv/export-icons.mjs).
SECTION_ICONS = {"profile": "user-round", "experience": "briefcase", "projects": "layout-grid", "education": "graduation-cap",
                 "skills": "pen-tool", "dev": "code", "tools": "wrench", "languages": "languages", "certs": "award"}
ICONS = json.loads((Path(__file__).resolve().parent / "icons.json").read_text(encoding="utf-8"))
# Stile scelto: icone kubai e nome in grassetto (--plain le toglie, per una versione essenziale).
STYLE = {"icons": True, "bold": True}

CONTENT = {
    "it": {
        "file": "cv-paolo-pirruccio.pdf",
        "title": "Paolo Pirruccio · Curriculum vitae",
        "role": "UX Designer",
        "labels": {"profile": "Profilo", "experience": "Esperienza", "projects": "Progetti", "education": "Formazione",
                   "skills": "Competenze", "dev": "Sviluppo", "tools": "Strumenti", "languages": "Lingue", "certs": "Certificazioni"},
        "projects_note": "Casi studio completi su pirruccio.dev",
        "profile": "UX designer con una formazione in Informatica Umanistica. Mi interessa capire come le persone cercano, "
                   "leggono e interpretano le informazioni, e tradurlo in interfacce chiare e accessibili. Conosco abbastanza "
                   "il codice da prototipare e da lavorare bene con chi sviluppa.",
        "experience": [
            {"title": "Tirocinio in UX e comunicazione", "org": "CityComm S.r.l., Livorno", "date": "2025",
             "points": [
                 "Ho ridisegnato il logo e l’identità visiva di Laprendoconsport, progetto non profit dell’azienda su sport e inclusione.",
                 "Ho progettato e sviluppato la piattaforma WordPress: struttura delle pagine, interfaccia e contenuti.",
                 "Ho impostato il piano di comunicazione. Il progetto è diventato la mia tesi triennale.",
             ]},
            {"title": "Volontario", "org": "FAI, Fondo Ambiente Italiano, Siracusa", "date": "", "points": []},
        ],
        "projects": [
            ("La Bussola di Infouma", "Progetto personale",
             "Web app per gli studenti di Informatica Umanistica a Pisa: aule libere, orari delle lezioni e link utili. Ideazione, progettazione e sviluppo."),
            ("Text Encoding Project", "Università di Pisa · 2025",
             "Interfaccia di lettura per articoli codificati in XML/TEI: una sola pagina che si sfoglia come un piccolo sito."),
            ("Il Sarcofago Tebanianus", "Università di Pisa",
             "Sito su un reperto del Camposanto di Pisa: il modello 3D (3DHOP) segue il racconto mentre si scorre."),
            ("CINeo", "Università di Pisa",
             "Biblioteca digitale di trenta film: organizzazione della collezione, metadati e grafica dell’interfaccia."),
        ],
        "education": [
            {"title": "Laurea magistrale in Informatica Umanistica", "org": "Università di Pisa", "date": "In corso", "note": ""},
            {"title": "Laurea triennale in Informatica Umanistica", "org": "Università di Pisa", "date": "2021 – 2025",
             "note": "Tesi sul progetto Laprendoconsport. Web design, comunicazione online, archivi digitali, linguistica computazionale e visualizzazione dei dati."},
            {"title": "Diploma di liceo scientifico", "org": "IIS Luigi Einaudi, Siracusa", "date": "100 e lode", "note": ""},
        ],
        "skills": ["Ricerca e test con utenti", "Architettura dell’informazione", "Prototipazione", "Accessibilità", "Identità visiva"],
        "dev": ["HTML e CSS", "JavaScript (base)", "XML/TEI", "PHP e MySQL (base)", "WordPress ed Elementor"],
        "tools": ["Figma", "Photoshop, Illustrator, InDesign, Lightroom", "Notion", "Google Workspace e Microsoft Office", "Montaggio video"],
        "languages": [("Italiano", "Madrelingua"), ("Inglese", "B1 Preliminary, Cambridge")],
        "certs": ["ICDL (ex ECDL)"],
        "footer": "Autorizzo il trattamento dei dati personali contenuti nel curriculum ai sensi del Regolamento UE 2016/679 (GDPR).",
    },
    "en": {
        "file": "cv-paolo-pirruccio-en.pdf",
        "title": "Paolo Pirruccio · Curriculum vitae",
        "role": "UX Designer",
        "labels": {"profile": "Profile", "experience": "Experience", "projects": "Projects", "education": "Education",
                   "skills": "Skills", "dev": "Development", "tools": "Tools", "languages": "Languages", "certs": "Certifications"},
        "projects_note": "Full case studies at pirruccio.dev",
        "profile": "UX designer with a background in Digital Humanities. I’m interested in how people search for, read and "
                   "interpret information, and in turning that into clear, accessible interfaces. I know enough code to "
                   "prototype and to work well with developers.",
        "experience": [
            {"title": "UX and Communication Intern", "org": "CityComm S.r.l., Livorno, Italy", "date": "2025",
             "points": [
                 "Redesigned the logo and visual identity of Laprendoconsport, the company’s non-profit project on sport and inclusion.",
                 "Designed and built its WordPress platform: page structure, interface and content.",
                 "Set up the communication plan. The project became my bachelor’s thesis.",
             ]},
            {"title": "Volunteer", "org": "FAI, Italian National Trust, Syracuse", "date": "", "points": []},
        ],
        "projects": [
            ("La Bussola di Infouma", "Personal project",
             "Web app for Digital Humanities students in Pisa: free rooms, lecture timetables and useful links. Concept, design and development."),
            ("Text Encoding Project", "University of Pisa · 2025",
             "Reading interface for articles encoded in XML/TEI: a single page you browse like a small website."),
            ("The Tebanianus Sarcophagus", "University of Pisa",
             "Website about an artifact in Pisa’s Camposanto: the 3D model (3DHOP) follows the story as you scroll."),
            ("CINeo", "University of Pisa",
             "Digital library of thirty films: collection structure, metadata and interface design."),
        ],
        "education": [
            {"title": "Master’s Degree in Digital Humanities", "org": "University of Pisa", "date": "Ongoing", "note": ""},
            {"title": "Bachelor’s Degree in Digital Humanities", "org": "University of Pisa", "date": "2021 – 2025",
             "note": "Thesis on the Laprendoconsport project. Web design, online communication, digital archives, computational linguistics and data visualization."},
            {"title": "Scientific High School Diploma", "org": "IIS Luigi Einaudi, Syracuse", "date": "100/100 cum laude", "note": ""},
        ],
        "skills": ["User research and testing", "Information architecture", "Prototyping", "Accessibility", "Visual identity"],
        "dev": ["HTML and CSS", "JavaScript (basic)", "XML/TEI", "PHP and MySQL (basic)", "WordPress and Elementor"],
        "tools": ["Figma", "Photoshop, Illustrator, InDesign, Lightroom", "Notion", "Google Workspace and Microsoft Office", "Video editing"],
        "languages": [("Italian", "Native"), ("English", "B1 Preliminary, Cambridge")],
        "certs": ["ICDL (formerly ECDL)"],
        "footer": "",
    },
}

CSS = """
@font-face{font-family:"Inter";font-weight:400 600;src:url("{fonts}/inter-latin-400-600.woff2")}
@font-face{font-family:"Inter Display";font-weight:300;src:url("{fonts}/inter-latin-300.woff2")}
@page{size:A4;margin:16mm 16mm 14mm}
*{box-sizing:border-box}
html{color:#111;font:400 8.6pt/1.45 Inter,"Helvetica Neue",Arial,sans-serif}
body{margin:0}
a{color:inherit;text-decoration:none}
header{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:5mm;border-bottom:1.2pt solid #111}
h1{margin:0;white-space:nowrap;font:300 30pt/0.95 "Inter Display",Inter,sans-serif;letter-spacing:-.03em}
.role{margin:2.2mm 0 0;font-size:10pt;font-weight:500;letter-spacing:.01em}
.contacts{margin:0;padding:0;list-style:none;text-align:right;font-size:8.2pt;line-height:1.6}
.grid{margin-top:6mm}
.grid:after{content:"";display:block;clear:both}
aside{float:right;width:52mm}
main{margin-right:61mm}
section{margin-bottom:5.5mm}
h2{margin:0 0 2.4mm;padding-bottom:1.2mm;border-bottom:.5pt solid #111;font-size:7.4pt;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
p{margin:0}
.item{margin-bottom:3.2mm;page-break-inside:avoid}
.item:last-child{margin-bottom:0}
.row{display:flex;justify-content:space-between;gap:4mm}
.row strong{font-weight:600;font-size:9pt}
.date{flex:none;color:#555;font-size:8pt}
.org{color:#555}
ul.points{margin:1.2mm 0 0;padding-left:3.6mm}
ul.points li{margin-bottom:.6mm}
.note{margin-top:1mm}
.projects-note{margin:-1mm 0 2.4mm;color:#555;font-size:7.8pt}
aside ul{margin:0;padding:0;list-style:none}
aside li{margin-bottom:1mm}
.lang{display:flex;justify-content:space-between;gap:2mm}
.lang span{color:#555}
.ico{display:inline-block;vertical-align:middle}
.ico svg{display:block;width:100%;height:100%}
.h2-ico{width:3.4mm;height:3.4mm;margin:-.6mm 1.6mm 0 0}
.c-ico{width:3.3mm;height:3.3mm;margin:-.5mm 0 0 1.6mm}
.bold h1{font:700 28pt/0.95 Inter,sans-serif;letter-spacing:-.035em}
footer{position:fixed;bottom:-6mm;left:0;right:0;color:#666;font-size:6.6pt}
"""


def esc(text: str) -> str:
    return escape(text, quote=True)


def icon(name: str, cls: str) -> str:
    return f'<span class="ico {cls}">{ICONS[name]}</span>' if STYLE["icons"] else ""


def section(labels: dict, key: str, body: str, extra: str = "") -> str:
    return f'<section><h2>{icon(SECTION_ICONS[key], "h2-ico")}{esc(labels[key])}</h2>{extra}{body}</section>'


def entry(title: str, org: str, date: str, inner: str = "") -> str:
    meta = f'<span class="date">{esc(date)}</span>' if date else ""
    return f'<div class="item"><div class="row"><strong>{esc(title)}</strong>{meta}</div><div class="org">{esc(org)}</div>{inner}</div>'


def render(lang: str, c: dict) -> str:
    L = c["labels"]
    experience = "".join(
        entry(e["title"], e["org"], e["date"],
              '<ul class="points">' + "".join(f"<li>{esc(p)}</li>" for p in e["points"]) + "</ul>" if e["points"] else "")
        for e in c["experience"])
    projects = "".join(
        f'<div class="item"><div class="row"><strong>{esc(t)}</strong><span class="date">{esc(m)}</span></div><p class="note">{esc(d)}</p></div>'
        for t, m, d in c["projects"])
    education = "".join(
        entry(e["title"], e["org"], e["date"], f'<p class="note">{esc(e["note"])}</p>' if e["note"] else "")
        for e in c["education"])
    bullets = lambda items: "<ul>" + "".join(f"<li>{esc(i)}</li>" for i in items) + "</ul>"
    languages = "<ul>" + "".join(f'<li class="lang">{esc(a)} <span>{esc(b)}</span></li>' for a, b in c["languages"]) + "</ul>"
    contacts = "".join(f'<li><a href="{esc(h)}">{esc(t)}{icon(i, "c-ico")}</a></li>' for t, h, i in CONTACTS)
    footer = f'<footer>{esc(c["footer"])}</footer>' if c["footer"] else ""
    return f"""<!doctype html><html lang="{lang}"><head><meta charset="utf-8">
<title>{esc(c["title"])}</title><meta name="author" content="Paolo Pirruccio">
<style>{CSS.replace("{fonts}", FONTS.as_uri())}</style></head><body class="{"bold" if STYLE["bold"] else ""}">
<header><div><h1>Paolo Pirruccio</h1><p class="role">{esc(c["role"])}</p></div><ul class="contacts">{contacts}</ul></header>
<div class="grid"><aside>
{section(L, "skills", bullets(c["skills"]))}
{section(L, "dev", bullets(c["dev"]))}
{section(L, "tools", bullets(c["tools"]))}
{section(L, "languages", languages)}
{section(L, "certs", bullets(c["certs"]))}
</aside><main>
{section(L, "profile", f'<p>{esc(c["profile"])}</p>')}
{section(L, "experience", experience)}
{section(L, "projects", projects, f'<p class="projects-note">{esc(c["projects_note"])}</p>')}
{section(L, "education", education)}
</main></div>{footer}</body></html>"""


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--plain", action="store_true", help="senza icone e con il nome in chiaro")
    parser.add_argument("--out", type=Path, default=OUT, help="cartella di uscita (default public/assets)")
    parser.add_argument("--json", action="store_true", help="stampa solo i testi in JSON (li usa cv/build-docx.mjs)")
    args = parser.parse_args()
    if args.json:
        print(json.dumps({"contacts": CONTACTS, "content": CONTENT}, ensure_ascii=False))
        return
    if args.plain:
        STYLE.update(icons=False, bold=False)
    args.out.mkdir(parents=True, exist_ok=True)
    for lang, c in CONTENT.items():
        html = ROOT / "cv" / f"cv-{lang}.html"
        html.write_text(render(lang, c), encoding="utf-8")
        pdf = args.out / c["file"]
        subprocess.run(["weasyprint", "--quiet", str(html), str(pdf)], check=True)
        html.unlink()
        print(pdf)


if __name__ == "__main__":
    main()
