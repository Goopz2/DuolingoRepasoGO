// Lee un PDF de diapositivas en el navegador y devuelve el texto de cada página.
// pdf.js se carga bajo demanda para no inflar el bundle principal.
const MAX_FILE_MB = 40;

let pdfjsPromise;
async function loadPdfjs() {
  if (!pdfjsPromise) {
    pdfjsPromise = Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url')
    ]).then(([pdfjs, worker]) => {
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      return pdfjs;
    });
  }
  return pdfjsPromise;
}

// Une los fragmentos de texto respetando saltos de línea aproximados por posición vertical.
function pageText(content) {
  let out = '';
  let lastY = null;
  for (const item of content.items) {
    if (!('str' in item)) continue;
    const y = item.transform?.[5];
    if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 4) out += '\n';
    else if (out && !out.endsWith(' ') && item.str && !item.str.startsWith(' ')) out += ' ';
    out += item.str;
    if (item.hasEOL) out += '\n';
    lastY = y ?? lastY;
  }
  return out.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * @param {File} file
 * @param {(done: number, total: number) => void} [onProgress]
 * @returns {Promise<{ fileName: string, pageCount: number, slides: { page: number, text: string }[] }>}
 */
export async function extractPdfText(file, onProgress) {
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new Error(`El archivo supera ${MAX_FILE_MB} MB.`);
  const pdfjs = await loadPdfjs();
  const pdf = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const slides = [];
  for (let n = 1; n <= pdf.numPages; n += 1) {
    const page = await pdf.getPage(n);
    const text = pageText(await page.getTextContent());
    if (text) slides.push({ page: n, text });
    onProgress?.(n, pdf.numPages);
  }
  await pdf.destroy();
  return { fileName: file.name, pageCount: pdf.numPages, slides };
}
