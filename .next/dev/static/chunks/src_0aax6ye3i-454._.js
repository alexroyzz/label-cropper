(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/cropGeometry.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CropAreaError",
    ()=>CropAreaError,
    "getManualCropBox",
    ()=>getManualCropBox
]);
class CropAreaError extends RangeError {
}
function getManualCropBox(box, width, height) {
    const values = [
        box?.x,
        box?.y,
        box?.w,
        box?.h,
        width,
        height
    ];
    if (!values.every(Number.isFinite) || width <= 0 || height <= 0 || [
        box.x,
        box.y,
        box.w,
        box.h
    ].some((value)=>value < 0 || value > 1)) {
        throw new CropAreaError('The crop area must use valid page percentages.');
    }
    const left = box.x * width;
    const right = Math.min(left + box.w * width, width);
    const top = height - box.y * height;
    const bottom = Math.max(top - box.h * height, 0);
    if (right <= left || top <= bottom) {
        throw new CropAreaError('The crop area must have a positive width and height.');
    }
    return {
        left,
        right,
        top,
        bottom
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/cropper.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cropLabels",
    ()=>cropLabels
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__ = __turbopack_context__.i("[project]/node_modules/pdf-lib/es/api/PDFDocument.js [app-client] (ecmascript) <export default as PDFDocument>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/pdfjs-dist/build/pdf.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$labelLogic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/labelLogic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$presets$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/presets.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$cropGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/cropGeometry.js [app-client] (ecmascript)");
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GlobalWorkerOptions"].workerSrc = '/pdf.worker.min.mjs';
// Reads, for every page: the SKU, and the exact label box found from the page text (Flipkart or Meesho layout).
async function readPages(bytes, platform) {
    const task = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdfjs$2d$dist$2f$build$2f$pdf$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getDocument"]({
        data: bytes.slice(0)
    });
    try {
        const doc = await task.promise;
        const pages = [];
        for(let i = 1; i <= doc.numPages; i++){
            const page = await doc.getPage(i);
            const { items } = await page.getTextContent();
            const t = items.filter((it)=>it.str.trim()).map((it)=>({
                    s: it.str.trim(),
                    x: it.transform[4],
                    y: it.transform[5],
                    w: it.width
                }));
            const [x0, y0, x1, y1] = page.view;
            const plain = page.rotate === 0 && x0 === 0 && y0 === 0; // detection assumes an unrotated, origin-based page
            const find = platform === 'meesho' ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$labelLogic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findMeeshoBox"] : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$labelLogic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findFlipkartBox"];
            pages.push({
                sku: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$labelLogic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractSku"])(t),
                auto: plain ? find(t, x1, y1) : null
            });
        }
        return pages;
    } finally{
        await task.destroy();
    }
}
async function cropLabels(files, box, { sortBySku, autoDetect, platform = 'flipkart' }) {
    const items = [];
    for (const file of files){
        const bytes = new Uint8Array(await file.arrayBuffer());
        const src = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__["PDFDocument"].load(bytes);
        const info = await readPages(bytes, platform);
        src.getPages().forEach((page, i)=>items.push({
                page,
                sku: info[i]?.sku || 'UNKNOWN',
                auto: info[i]?.auto || null
            }));
    }
    if (!items.length) throw new Error('No pages were found in the selected PDFs.');
    if (sortBySku) items.sort((a, b)=>a.sku.localeCompare(b.sku));
    const out = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$pdf$2d$lib$2f$es$2f$api$2f$PDFDocument$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PDFDocument$3e$__["PDFDocument"].create();
    let undetected = 0;
    for (const { page, sku, auto } of items){
        const { width, height } = page.getSize();
        let left, right, top, bottom;
        if (autoDetect && auto) {
            ({ left, right, top, bottom } = auto);
        } else {
            if (autoDetect) undetected += 1;
            ({ left, right, top, bottom } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$cropGeometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getManualCropBox"])(box, width, height));
        }
        const emb = await out.embedPage(page, {
            left,
            right,
            top,
            bottom
        });
        // The output page is exactly the cropped label: same size, no scaling, no margins, no extra text.
        // embedPage keeps the original vector text/barcodes and the original image streams untouched.
        const bw = right - left;
        const bh = top - bottom;
        const p = out.addPage([
            bw,
            bh
        ]);
        p.drawPage(emb, {
            x: 0,
            y: 0,
            width: bw,
            height: bh
        });
    }
    const picklist = {};
    items.forEach(({ sku })=>{
        picklist[sku] = (picklist[sku] || 0) + 1;
    });
    return {
        bytes: await out.save(),
        count: items.length,
        undetected,
        picklist: Object.entries(picklist).sort((a, b)=>a[0].localeCompare(b[0]))
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/labelLogic.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "extractSku",
    ()=>extractSku,
    "findFlipkartBox",
    ()=>findFlipkartBox,
    "findMeeshoBox",
    ()=>findMeeshoBox
]);
// Pure helpers: no browser or build-tool imports, so they can be unit-tested in Node.
// "t" = array of text items { s, x, y } in PDF user space (origin bottom-left, y grows upward).
// ---------- Flipkart label geometry (measured from a real seller PDF, A4 595x842) ----------
// Everything is relative to the "Not for resale." text that sits just above the label's bottom border.
const FK = {
    ref: 'Not for resale',
    refWidth: 48.8,
    left: 2.3,
    below: 7.5,
    w: 213.7,
    h: 352.5,
    pad: 2
};
function findFlipkartBox(items, pageW, pageH) {
    const ref = items.find((it)=>it.s.startsWith(FK.ref));
    if (!ref) return null;
    let s = ref.w ? ref.w / FK.refWidth : 1; // handles PDFs that were scaled when merged
    s = s < 0.4 || s > 2.5 ? 1 : Math.abs(s - 1) < 0.03 ? 1 : s;
    const p = FK.pad * s;
    const left = ref.x - FK.left * s;
    const bottom = ref.y - FK.below * s;
    const box = {
        left: Math.max(left - p, 0),
        right: Math.min(left + FK.w * s + p, pageW),
        bottom: Math.max(bottom - p, 0),
        top: Math.min(bottom + FK.h * s + p, pageH)
    };
    return box.right - box.left > 50 && box.top - box.bottom > 50 ? box : null;
}
// ---------- Meesho label geometry (measured from a real Meesho seller PDF, A4 595x842) ----------
// The label is the top block of the page: Customer Address / Return Address / COD / Valmo / QR / routing / barcode /
// Product Details. The "TAX INVOICE" strip and the invoice below it are NOT part of the label.
// Anchors (PDF user space, y up): "Customer Address" heading (top-left) and the "TAX INVOICE" heading, which sits
// directly under the label's bottom border (fallback anchor: the "Product Details" heading).
const MS = {
    ref: /^customer address/i,
    refWidth: 89.46,
    left: 7,
    top: 17.56,
    w: 571,
    taxAbove: 12.56,
    pdAbove: 41.83,
    minH: 200,
    maxH: 500
};
function findMeeshoBox(items, pageW, pageH) {
    const ref = items.filter((it)=>MS.ref.test(it.s)).sort((a, b)=>b.y - a.y)[0];
    const pd = ref && items.filter((it)=>/^product details/i.test(it.s) && it.y < ref.y).sort((a, b)=>b.y - a.y)[0];
    if (!ref || !pd) return null;
    let s = ref.w ? ref.w / MS.refWidth : 1; // handles PDFs that were scaled when merged
    s = s < 0.4 || s > 2.5 ? 1 : Math.abs(s - 1) < 0.03 ? 1 : s;
    const tax = items.filter((it)=>/^tax invoice/i.test(it.s) && it.y < pd.y).sort((a, b)=>b.y - a.y)[0];
    const bottomY = tax ? tax.y + MS.taxAbove * s : pd.y - MS.pdAbove * s;
    const left = ref.x - MS.left * s;
    const box = {
        left: Math.max(left, 0),
        right: Math.min(left + MS.w * s, pageW),
        top: Math.min(ref.y + MS.top * s, pageH),
        bottom: Math.max(bottomY, 0)
    };
    const h = box.top - box.bottom;
    return box.right - box.left > 50 && h > MS.minH * s && h < MS.maxH * s ? box : null;
}
// ---------- SKU extraction ----------
const SKU_RE = /SKU(?:\s*ID)?\s*[:|]?\s*([A-Za-z0-9][A-Za-z0-9_\-.]{1,40})/i;
const HEADER_WORDS = /^(description|id|qty|size|color)$/i;
// Meesho: header row "SKU | Size | Qty | Color | Order No." with the value in the row below the SKU column.
function meeshoSku(t) {
    const head = t.find((it)=>it.s === 'SKU');
    const size = head && t.find((it)=>it.s === 'Size' && Math.abs(it.y - head.y) < 3);
    if (!head || !size) return null;
    const row = t.filter((it)=>it.y < head.y - 2 && it.y > head.y - 30 && it.x >= head.x - 2 && it.x < size.x - 2);
    row.sort((a, b)=>b.y - a.y || a.x - b.x);
    return row.map((it)=>it.s).join(' ') || null;
}
// Flipkart: table "SKU ID | Description | QTY". Rows below it look like "1  <SKU ID> | <description>   <qty>".
// We take the text before the first "|" of each numbered row. Several products -> joined with " + ".
function flipkartSku(t) {
    const head = t.find((it)=>/^SKU\s*ID\b/i.test(it.s));
    if (!head) return null;
    const qty = t.find((it)=>it.s === 'QTY' && Math.abs(it.y - head.y) < 3);
    const rightLimit = qty ? qty.x - 2 : Infinity;
    const serialLimit = head.x - 40; // the "1", "2" serial numbers sit far left of the header text
    const rows = t.filter((it)=>it.y < head.y - 2 && it.y > head.y - 50 && it.x < rightLimit);
    rows.sort((a, b)=>b.y - a.y || a.x - b.x);
    const lines = []; // group by baseline
    for (const it of rows){
        const last = lines[lines.length - 1];
        if (last && Math.abs(last.y - it.y) < 2) last.items.push(it);
        else lines.push({
            y: it.y,
            items: [
                it
            ]
        });
    }
    const products = [];
    for (const ln of lines){
        ln.items.sort((a, b)=>a.x - b.x);
        const first = ln.items[0];
        const isNew = /^\d{1,2}$/.test(first.s) && first.x < serialLimit;
        const text = ln.items.slice(isNew ? 1 : 0).map((it)=>it.s).join(' ');
        if (isNew || !products.length) products.push(text);
        else products[products.length - 1] += ' ' + text;
    }
    const skus = products.map((p)=>p.split('|')[0].replace(/\s+/g, ' ').trim()).filter(Boolean);
    return skus.length ? skus.join(' + ') : null;
}
function extractSku(t) {
    const sku = meeshoSku(t) || flipkartSku(t);
    if (sku) return sku;
    const m = t.map((it)=>it.s).join(' ').match(SKU_RE);
    return m && !HEADER_WORDS.test(m[1]) ? m[1] : 'UNKNOWN';
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_0aax6ye3i-454._.js.map