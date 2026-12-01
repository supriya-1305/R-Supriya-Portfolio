import { EDUCATION, EXPERIENCE, LANGUAGES, LEADERSHIP, PROFILE, PROJECTS, SKILL_CATEGORIES } from '../data/portfolioData';

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ' ' + word;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

interface TextOp {
  page: number;
  x: number;
  y: number;
  size: number;
  bold?: boolean;
  color?: [number, number, number];
  text: string;
}

interface LineOp {
  page: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: [number, number, number];
  width: number;
}

export function downloadResumePdf(): void {
  const pageWidth = 595.28; // A4 pt
  const pageHeight = 841.89;
  const marginX = 46;
  const maxContentChars = 94;

  const textOps: TextOp[] = [];
  const lineOps: LineOp[] = [];

  let currentPage = 0;
  let cursorY = pageHeight - 48;

  const ensureSpace = (needed: number) => {
    if (cursorY - needed < 48) {
      currentPage += 1;
      cursorY = pageHeight - 48;
    }
  };

  const addText = (
    text: string,
    options: {
      size?: number;
      bold?: boolean;
      x?: number;
      lineHeight?: number;
      color?: [number, number, number];
      wrapChars?: number;
    } = {}
  ) => {
    const size = options.size ?? 9.5;
    const lineHeight = options.lineHeight ?? size * 1.42;
    const x = options.x ?? marginX;
    const wrapChars = options.wrapChars ?? maxContentChars;
    const lines = wrapText(text, wrapChars);

    for (const line of lines) {
      ensureSpace(lineHeight);
      textOps.push({
        page: currentPage,
        x,
        y: cursorY,
        size,
        bold: options.bold,
        color: options.color ?? [0.15, 0.2, 0.28],
        text: line,
      });
      cursorY -= lineHeight;
    }
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(28);
    cursorY -= 8;
    textOps.push({
      page: currentPage,
      x: marginX,
      y: cursorY,
      size: 11,
      bold: true,
      color: [0.012, 0.569, 0.588],
      text: title.toUpperCase(),
    });
    cursorY -= 5;
    lineOps.push({
      page: currentPage,
      x1: marginX,
      y1: cursorY,
      x2: pageWidth - marginX,
      y2: cursorY,
      color: [0.78, 0.84, 0.9],
      width: 0.75,
    });
    cursorY -= 13;
  };

  // Header
  addText(PROFILE.name, { size: 20, bold: true, lineHeight: 24, color: [0.05, 0.08, 0.14] });
  addText(PROFILE.roleTitle, { size: 10.5, bold: true, lineHeight: 15, color: [0.02, 0.45, 0.56] });
  addText(
    `${PROFILE.location}  |  ${PROFILE.email}  |  ${PROFILE.phone}  |  ${PROFILE.linkedinDisplay}`,
    { size: 8.8, lineHeight: 13, color: [0.3, 0.36, 0.45], wrapChars: 105 }
  );
  cursorY -= 4;
  addText(PROFILE.bio, { size: 9.2, lineHeight: 13.5, wrapChars: 98 });

  // Experience
  addSectionHeader('Experience');
  for (const exp of EXPERIENCE) {
    addText(`${exp.role}  -  ${exp.company} (${exp.period})`, {
      size: 10,
      bold: true,
      lineHeight: 14,
      color: [0.06, 0.1, 0.17],
    });
    for (const bullet of exp.highlights) {
      addText(`- ${bullet}`, { x: marginX + 10, size: 9.2, lineHeight: 13.2, wrapChars: 92 });
    }
    cursorY -= 4;
  }

  // Projects
  addSectionHeader('Featured Security & Engineering Projects');
  for (const project of PROJECTS) {
    addText(`${project.title}`, {
      size: 10,
      bold: true,
      lineHeight: 14,
      color: [0.06, 0.1, 0.17],
    });
    addText(`${project.metricBadge}  |  Stack: ${project.techStack.join(', ')}`, {
      size: 8.8,
      bold: true,
      lineHeight: 13,
      color: [0.02, 0.45, 0.56],
      wrapChars: 102,
    });
    addText(project.details, { size: 9.1, lineHeight: 13.2, wrapChars: 97 });
    cursorY -= 5;
  }

  // Skills
  addSectionHeader('Technical Skills');
  for (const cat of SKILL_CATEGORIES) {
    addText(`${cat.title}: ${cat.skills.join(', ')}`, {
      size: 9.1,
      lineHeight: 13.2,
      wrapChars: 97,
    });
    cursorY -= 2;
  }

  // Education & Leadership
  addSectionHeader('Education & Leadership');
  for (const edu of EDUCATION) {
    addText(`${edu.degree}  |  ${edu.institution}  (${edu.period})  -  ${edu.score}`, {
      size: 9.3,
      bold: true,
      lineHeight: 13.5,
      color: [0.08, 0.12, 0.2],
      wrapChars: 98,
    });
  }
  cursorY -= 3;
  addText(
    `Leadership: ${LEADERSHIP.role} (${LEADERSHIP.tenure}) - ${LEADERSHIP.summary}`,
    { size: 9.1, lineHeight: 13.2, wrapChars: 97 }
  );
  addText(
    `Languages: ${LANGUAGES.map((l) => `${l.name} (${l.level})`).join(', ')}`,
    { size: 9.1, lineHeight: 13.2, wrapChars: 97 }
  );

  // Build PDF stream per page
  const totalPages = currentPage + 1;
  const objects: string[] = [];

  // 1: Catalog, 2: Pages, 3: Helvetica, 4: Helvetica-Bold
  const pageObjNums: number[] = [];
  const contentObjNums: number[] = [];

  for (let p = 0; p < totalPages; p++) {
    const pageObjNum = 5 + p * 2;
    const contentObjNum = 6 + p * 2;
    pageObjNums.push(pageObjNum);
    contentObjNums.push(contentObjNum);
  }

  objects.push(`1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`);
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${totalPages} >>\nendobj\n`
  );
  objects.push(`3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`);
  objects.push(`4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`);

  for (let p = 0; p < totalPages; p++) {
    const ops: string[] = [];
    for (const l of lineOps.filter((item) => item.page === p)) {
      ops.push(
        `${l.color[0].toFixed(3)} ${l.color[1].toFixed(3)} ${l.color[2].toFixed(3)} RG ${l.width.toFixed(2)} w ${l.x1.toFixed(2)} ${l.y1.toFixed(2)} m ${l.x2.toFixed(2)} ${l.y2.toFixed(2)} l S`
      );
    }
    for (const t of textOps.filter((item) => item.page === p)) {
      const fontRef = t.bold ? '/F2' : '/F1';
      const [r, g, b] = t.color ?? [0.1, 0.1, 0.1];
      ops.push(
        `BT ${fontRef} ${t.size.toFixed(2)} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg 1 0 0 1 ${t.x.toFixed(2)} ${t.y.toFixed(2)} Tm (${sanitizePdfText(t.text)}) Tj ET`
      );
    }

    const stream = ops.join('\n');
    const pageObjNum = pageObjNums[p];
    const contentObjNum = contentObjNums[p];

    objects.push(
      `${pageObjNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjNum} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjNum} 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  }

  const encoder = new TextEncoder();
  const header = '%PDF-1.4\n';
  let body = '';
  const offsets: number[] = [0];
  let byteCursor = encoder.encode(header).length;

  for (const obj of objects) {
    offsets.push(byteCursor);
    body += obj;
    byteCursor += encoder.encode(obj).length;
  }

  const xrefOffset = byteCursor;
  const xrefLines = [`xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`];
  for (let i = 1; i < offsets.length; i++) {
    xrefLines.push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }

  const trailer = `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  const pdfString = header + body + xrefLines.join('') + trailer;

  const blob = new Blob([encoder.encode(pdfString)], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'R_Supriya_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
