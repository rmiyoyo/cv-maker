import { renderToBuffer } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { fileURLToPath } from "node:url";
import { expect, it, vi } from "vitest";
import { groupLines, parseLines, type TextItem } from "./parser/parse";
import { ResumePdf } from "./pdf/ResumePdf";
import { initialState, type Settings } from "./types";

vi.mock("./pdf/fonts", async () => {
  const { Font } = await import("@react-pdf/renderer");
  const file = (family: string, weight: number) =>
    fileURLToPath(
      new URL(`../node_modules/@fontsource/${family.toLowerCase()}/files/${family.toLowerCase()}-latin-${weight}-normal.woff`, import.meta.url),
    );
  for (const family of ["Inter", "Merriweather"]) {
    Font.register({
      family,
      fonts: [
        { src: file(family, 400), fontWeight: "normal" },
        { src: file(family, 700), fontWeight: "bold" },
      ],
    });
  }
  return {};
});

const FONTS: Settings["font"][] = ["Inter", "Merriweather", "Helvetica", "Times-Roman", "Courier"];

it.each(FONTS)("reads back a CV it made itself in %s", async (font) => {
  const state = initialState();
  state.settings.font = font;
  const buffer = await renderToBuffer(<ResumePdf state={state} />);
  const doc = await getDocument({ data: new Uint8Array(buffer) }).promise;
  const items: TextItem[] = [];
  for (let page = 1; page <= doc.numPages; page++) {
    const content = await (await doc.getPage(page)).getTextContent();
    for (const item of content.items) {
      if (!("str" in item)) continue;
      items.push({
        text: item.str,
        x: item.transform[4],
        y: item.transform[5],
        size: Math.hypot(item.transform[2], item.transform[3]),
        page,
      });
    }
  }
  expect(parseLines(groupLines(items))).toEqual(state.resume);
});
