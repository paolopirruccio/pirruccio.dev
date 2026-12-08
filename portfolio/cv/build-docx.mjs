// Versione Word del CV, modificabile a mano. Usa gli stessi testi del PDF (cv/build.py).
// Uso (dalla cartella portfolio):  node cv/build-docx.mjs
// Esce: cv/CV Paolo Pirruccio.docx e cv/CV Paolo Pirruccio (EN).docx
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  AlignmentType, BorderStyle, Document, ExternalHyperlink, Footer, LevelFormat, Packer, Paragraph,
  Table, TableCell, TableLayoutType, TableRow, TabStopType, TextRun, WidthType,
} from "docx";

const here = new URL(".", import.meta.url);
const { contacts, content } = JSON.parse(execFileSync("python3", [fileURLToPath(new URL("build.py", here)), "--json"], { encoding: "utf8" }));

const FONT = "Helvetica Neue";
const INK = "111111", MUTED = "555555";
// A4 con margini di 0,75": 11906 - 2 × 1080 = 9746 DXA di larghezza utile.
const PAGE = { width: 11906, height: 16838 }, MARGIN = 1080, TEXT_W = PAGE.width - 2 * MARGIN;
const SIDE_W = 3060, GAP = 360, MAIN_W = TEXT_W - SIDE_W;
const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };

const run = (text, opts = {}) => new TextRun({ text, ...opts });
const p = (children, opts = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], ...opts });

/** Titolo di sezione: stile "Heading 1" del documento, così si cambia per tutte le sezioni in un colpo. */
const heading = text => new Paragraph({ heading: "Heading1", children: [run(text.toUpperCase())] });

/** Riga con titolo a sinistra e data a destra (tabulazione allineata al bordo della colonna). */
const titleRow = (title, date, width) => p([run(title, { bold: true, size: 21 }), ...(date ? [run("\t" + date, { color: MUTED, size: 18 })] : [])],
  { tabStops: [{ type: TabStopType.RIGHT, position: width }], spacing: { before: 110, after: 0 }, keepNext: true });
const muted = (text, after = 0) => p(run(text, { color: MUTED }), { spacing: { after }, keepNext: true });
const bullet = text => p(run(text), { numbering: { reference: "cv-bullets", level: 0 }, spacing: { after: 30 } });
const plainList = items => items.map(text => p(run(text), { spacing: { after: 30 } }));

function mainColumn(c) {
  const L = c.labels, w = MAIN_W - GAP;
  return [
    heading(L.profile), p(run(c.profile)),
    heading(L.experience),
    ...c.experience.flatMap(e => [titleRow(e.title, e.date, w), muted(e.org, e.points.length ? 40 : 0), ...e.points.map(bullet)]),
    heading(L.projects),
    muted(c.projects_note),
    ...c.projects.flatMap(([title, meta, desc]) => [titleRow(title, meta, w), p(run(desc), { spacing: { before: 20 } })]),
    heading(L.education),
    ...c.education.flatMap(e => [titleRow(e.title, e.date, w), muted(e.org), ...(e.note ? [p(run(e.note), { spacing: { before: 30 } })] : [])]),
  ];
}

function sideColumn(c) {
  const L = c.labels;
  return [
    heading(L.skills), ...plainList(c.skills),
    heading(L.dev), ...plainList(c.dev),
    heading(L.tools), ...plainList(c.tools),
    heading(L.languages), ...c.languages.map(([name, level]) => p([run(name), run(" · " + level, { color: MUTED })], { spacing: { after: 50 } })),
    heading(L.certs), ...plainList(c.certs),
  ];
}

function buildDoc(lang, c) {
  const contactRuns = contacts.flatMap(([text, href], i) => [
    ...(i ? [run("   ·   ", { color: MUTED })] : []),
    new ExternalHyperlink({ link: href, children: [run(text, { color: INK })] }),
  ]);
  const header = [
    p(run("Paolo Pirruccio", { bold: true, size: 52 }), { spacing: { after: 40 } }),
    p(run(c.role, { size: 22 }), { spacing: { after: 80 } }),
    p(contactRuns, { spacing: { after: 120 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: INK, space: 8 } } }),
  ];
  const body = new Table({
    width: { size: TEXT_W, type: WidthType.DXA },
    columnWidths: [MAIN_W, SIDE_W],
    layout: TableLayoutType.FIXED,
    borders: noBorders,
    rows: [new TableRow({ children: [
      new TableCell({ width: { size: MAIN_W, type: WidthType.DXA }, borders: noBorders, margins: { left: 0, right: GAP, top: 0, bottom: 0 }, children: mainColumn(c) }),
      new TableCell({ width: { size: SIDE_W, type: WidthType.DXA }, borders: noBorders, margins: { left: 0, right: 0, top: 0, bottom: 0 }, children: sideColumn(c) }),
    ] })],
  });
  const footers = c.footer ? { default: new Footer({ children: [p(run(c.footer, { size: 14, color: "666666" }))] }) } : undefined;

  return new Document({
    creator: "Paolo Pirruccio",
    title: c.title,
    styles: {
      default: { document: { run: { font: FONT, size: 20, color: INK }, paragraph: { spacing: { line: 252 } } } },
      paragraphStyles: [{
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { font: FONT, size: 16, bold: true, color: INK, characterSpacing: 40 },
        paragraph: { spacing: { before: 220, after: 100 }, keepNext: true, keepLines: true,
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: INK, space: 3 } } },
      }],
    },
    numbering: { config: [{ reference: "cv-bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
      style: { paragraph: { indent: { left: 240, hanging: 200 } } } }] }] },
    sections: [{
      properties: { page: { size: PAGE, margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, footer: 500 } } },
      footers,
      children: [...header, body],
    }],
  });
}

for (const [lang, c] of Object.entries(content)) {
  const name = lang === "it" ? "CV Paolo Pirruccio.docx" : "CV Paolo Pirruccio (EN).docx";
  writeFileSync(new URL(name, here), await Packer.toBuffer(buildDoc(lang, c)));
  console.log("cv/" + name);
}
