// report.js — client-side PDF report: letter page, three images per page.
'use strict';

const REPORT_LEFT = 0.75, REPORT_RIGHT = 7.75, REPORT_LINE_H = 0.2; // inches
const REPORT_MAX_COMMENT_LINES = 3;  // more than this would push the third image off the page

function newReportDoc() {
  const doc = new window.jspdf.jsPDF({ unit: 'in', format: 'letter' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  return doc;
}

// Split the comment exactly as it will be printed in the report.
function reportCommentLines(comment, doc = newReportDoc()) {
  return doc.splitTextToSize(t('pdfComments', { text: comment }), REPORT_RIGHT - REPORT_LEFT);
}

// entries: [{ filename, cover, datetime, lat, lon, device, w, h, origUrl, maskUrl }]
// info:    { project, comment, footer }
function buildPdfReport(entries, info) {
  const MID = (REPORT_LEFT + REPORT_RIGHT) / 2, TOP = 1.15, ROWS = 3, ROW_H = 2.75;
  const IMG = 2.3, IMG_X1 = 3.1, IMG_X2 = 5.45;
  const doc = newReportDoc();
  const d = new Date(), pad2 = n => String(n).padStart(2, '0');
  const created = `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())} ` +
                  `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
  let y = TOP;

  if (info.comment) {
    const lines = reportCommentLines(info.comment, doc).slice(0, REPORT_MAX_COMMENT_LINES);
    doc.setTextColor(30);
    lines.forEach((t, i) => doc.text(t, REPORT_LEFT, y + i * REPORT_LINE_H));
    y += lines.length * REPORT_LINE_H;
  }

  entries.forEach((e, i) => {
    if (i > 0 && i % ROWS === 0) { doc.addPage(); y = TOP; }

    doc.setDrawColor(150);
    doc.setLineWidth(0.008);
    doc.line(REPORT_LEFT, y, REPORT_RIGHT, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30);
    doc.text(t('pdfOriginal'), IMG_X1, y + 0.18);
    doc.text(t('pdfClassified'), IMG_X2, y + 0.18);

    const scale = IMG / Math.max(e.w, e.h); // keep the photo proportions
    doc.addImage(e.origUrl, 'JPEG', IMG_X1, y + 0.26, e.w * scale, e.h * scale);
    doc.addImage(e.maskUrl, 'JPEG', IMG_X2, y + 0.26, e.w * scale, e.h * scale);

    doc.setFont('helvetica', 'normal');
    const lines = [
      e.filename,
      t('pdfCover',  { v: e.cover.toFixed(1) }),
      t('timestamp', { v: e.datetime ?? t('na') }),
      t('latitude',  { v: e.lat ?? t('na') }),
      t('longitude', { v: e.lon ?? t('na') }),
      t('device',    { v: e.device || t('na') }),
    ].flatMap(t => doc.splitTextToSize(t, 2.25));
    lines.forEach((t, j) => doc.text(t, REPORT_LEFT, y + 0.4 + j * REPORT_LINE_H));

    y += ROW_H;
  });

  // Header and footer
  const pages = doc.internal.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(20);
    doc.text(t('pdfTitle'), MID, 0.6, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(60);
    const project = info.project ? t('pdfFor', { project: info.project }) : '';
    doc.text(t('pdfHeader', { project, date: created, p, n: pages }), MID, 0.82, { align: 'center' });
    doc.setFontSize(8);
    doc.setTextColor(120);
    doc.text(info.footer, MID, 10.6, { align: 'center' });
  }
  return doc.output('blob');
}
