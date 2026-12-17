import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { NIHAL_SIGNATURE_DATA_URL } from './signature-data';
import { buildCertificateVerifyUrl } from './certificate-verify';

export interface CertificatePdfInput {
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

/**
 * Draws the approved Option 7 Code-Bracket Academy (< V > + Mortarboard) vector mark
 * cleanly at (originX, originY) scaled to widthMm.
 */
function drawVirelithVectorLogo(doc: jsPDF, originX: number, originY: number, widthMm: number): void {
  const s = widthMm / 120;
  const x = (vx: number) => originX + vx * s;
  const y = (vy: number) => originY + vy * s;

  // Academic Mortarboard Cap (#D97706 + tassel)
  doc.setFillColor(217, 119, 6);
  doc.triangle(x(60), y(7), x(81), y(17.5), x(60), y(28), 'F');
  doc.triangle(x(60), y(7), x(39), y(17.5), x(60), y(28), 'F');
  doc.setFillColor(180, 83, 9);
  doc.triangle(x(48), y(22.5), x(60), y(28.5), x(48), y(30.5), 'F');
  doc.triangle(x(72), y(22.5), x(60), y(28.5), x(72), y(30.5), 'F');
  doc.triangle(x(48), y(30.5), x(60), y(28.5), x(72), y(30.5), 'F');
  doc.setFillColor(217, 119, 6);
  doc.rect(x(75.5), y(18.5), 2 * s, 14 * s, 'F');
  doc.circle(x(76.5), y(34), 2 * s, 'F');

  // Central Sapphire V Pillar (#2D68B8)
  doc.setFillColor(45, 104, 184);
  doc.triangle(x(35), y(32), x(49), y(32), x(60), y(93), 'F');
  doc.triangle(x(49), y(32), x(60), y(60), x(60), y(93), 'F');
  doc.triangle(x(71), y(32), x(85), y(32), x(60), y(93), 'F');
  doc.triangle(x(71), y(32), x(60), y(60), x(60), y(93), 'F');

  // Left Emerald Code Bracket (<) (#086959)
  doc.setFillColor(8, 105, 89);
  doc.triangle(x(32), y(40), x(8), y(56), x(19), y(56), 'F');
  doc.triangle(x(32), y(40), x(35), y(47), x(19), y(56), 'F');
  doc.triangle(x(8), y(56), x(19), y(56), x(48), y(80), 'F');
  doc.triangle(x(19), y(56), x(45), y(72), x(48), y(80), 'F');

  // Right Emerald Code Bracket (>) (#086959)
  doc.triangle(x(88), y(40), x(112), y(56), x(101), y(56), 'F');
  doc.triangle(x(88), y(40), x(85), y(47), x(101), y(56), 'F');
  doc.triangle(x(112), y(56), x(101), y(56), x(72), y(80), 'F');
  doc.triangle(x(101), y(56), x(75), y(72), x(72), y(80), 'F');
}

/**
 * Generates and downloads a clean, Reliance-inspired landscape A4 PDF certificate
 * for Virelith — Institute of Technology & Learning, with subtle flowing waves,
 * institutional seal, and a scannable verification QR code.
 */
export async function downloadCertificatePdf({
  certId,
  studentName,
  courseName,
  issuedAt,
}: CertificatePdfInput): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 297mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 210mm
  const centerX = pageWidth / 2;

  // 1. Crisp pure-white base background
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // 2. Subtle pastel mint/emerald flowing wave corners (matching clean Reliance aesthetic)
  // Top-right soft wave layers
  doc.setFillColor(236, 253, 245); // emerald-50
  doc.ellipse(pageWidth - 22, 16, 82, 34, 'F');
  doc.setFillColor(209, 250, 229); // emerald-100
  doc.ellipse(pageWidth - 8, 8, 56, 22, 'F');

  // Subtle ribbon line curves in top-right
  doc.setDrawColor(167, 243, 208); // emerald-200
  doc.setLineWidth(0.3);
  doc.ellipse(pageWidth - 18, 12, 74, 28, 'S');
  doc.ellipse(pageWidth - 26, 18, 92, 38, 'S');

  // Bottom-left soft wave layers
  doc.setFillColor(236, 253, 245); // emerald-50
  doc.ellipse(24, pageHeight - 14, 90, 36, 'F');
  doc.setFillColor(209, 250, 229); // emerald-100
  doc.ellipse(10, pageHeight - 6, 62, 24, 'F');

  doc.setDrawColor(167, 243, 208);
  doc.setLineWidth(0.3);
  doc.ellipse(20, pageHeight - 10, 78, 30, 'S');
  doc.ellipse(28, pageHeight - 16, 98, 40, 'S');

  // Bottom-right subtle tint behind scanner
  doc.setFillColor(240, 253, 250);
  doc.ellipse(pageWidth - 20, pageHeight - 14, 60, 26, 'F');

  // Clean outer border (keeps crisp white margin around page edge)
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(8);
  doc.rect(4, 4, pageWidth - 8, pageHeight - 8);

  doc.setDrawColor(167, 243, 208); // clean emerald hairline border
  doc.setLineWidth(0.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // 3. Top Institutional Lockup (accurately centered without charSpace bug)
  const brandY = 26;
  const brandLeft = 'VIRELITH';
  const brandSep = '  |  ';
  const brandRight = 'INSTITUTE OF TECHNOLOGY & LEARNING';

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  const wLeft = doc.getTextWidth(brandLeft);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  const wSep = doc.getTextWidth(brandSep);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const wRight = doc.getTextWidth(brandRight);

  const emblemSize = 11.5;
  const emblemGap = 3.5;
  const totalBrandWidth = emblemSize + emblemGap + wLeft + wSep + wRight;
  const startX = centerX - totalBrandWidth / 2;

  // Approved Virelith Code-Bracket Academy (< V > + Mortarboard) emblem
  drawVirelithVectorLogo(doc, startX, brandY - 6.8, emblemSize);

  let cursorX = startX + emblemSize + emblemGap;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(45, 104, 184); // Virelith blue
  doc.text(brandLeft, cursorX, brandY);
  cursorX += wLeft;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(148, 163, 184);
  doc.text(brandSep, cursorX, brandY);
  cursorX += wSep;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(161, 98, 7); // muted bronze-gold
  doc.text(brandRight, cursorX, brandY - 0.2);

  // Tagline neatly centered under masthead
  doc.setFont('times', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('Building Knowledge. Creating Futures.', centerX, 33, { align: 'center' });

  // 4. Main Certificate Heading
  doc.setFont('times', 'normal');
  doc.setFontSize(28);
  doc.setTextColor(30, 41, 59); // slate-800
  doc.text('CERTIFICATE OF COMPLETION', centerX, 55, { align: 'center' });

  // 5. Recipient Name (emerald italic serif over sleek centered rule, matching web certificate)
  doc.setFont('times', 'italic');
  doc.setFontSize(26);
  doc.setTextColor(8, 105, 89); // clean Virelith/emerald green
  doc.text(studentName || 'Active Student', centerX, 80, {
    align: 'center',
    maxWidth: pageWidth - 70,
  });

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.45);
  doc.line(centerX - 88, 86, centerX + 88, 86);

  // 6. Completion Citation & Course Name
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('has successfully completed', centerX, 98, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text(courseName || 'Programming Course', centerX, 109, {
    align: 'center',
    maxWidth: pageWidth - 68,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'an online course by Virelith Institute of Technology & Learning.',
    centerX,
    118,
    { align: 'center' }
  );

  // 7. Center Rosette Seal + Date of Completion + Certificate ID (matching web footer)
  const sealY = 146;
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1.1);
  doc.circle(centerX, sealY, 12.8, 'FD');

  doc.setDrawColor(8, 105, 89);
  doc.setLineWidth(0.35);
  doc.circle(centerX, sealY, 10.2, 'D');

  drawVirelithVectorLogo(doc, centerX - 4.5, sealY - 7.5, 9);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5.8);
  doc.setTextColor(8, 105, 89);
  doc.text('VIRELITH', centerX, sealY + 3.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(4.8);
  doc.setTextColor(100, 116, 139);
  doc.text('VERIFIED', centerX, sealY + 6.6, { align: 'center' });

  // Date of Completion cleanly placed in the bottom section
  const formattedDate = issuedAt || new Date().toLocaleDateString();
  const dateLabel = 'Date of completion: ';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const wDateLabel = doc.getTextWidth(dateLabel);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const wDateVal = doc.getTextWidth(formattedDate);
  const dateStartX = centerX - (wDateLabel + wDateVal) / 2;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(dateLabel, dateStartX, 166.5);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text(formattedDate, dateStartX + wDateLabel, 166.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text(`Certificate ID: ${certId}`, centerX, 173.5, { align: 'center' });

  // 8. Bottom-Left Authorized Handwritten Signature
  try {
    doc.addImage(NIHAL_SIGNATURE_DATA_URL, 'PNG', 26, 144.5, 38, 19.14);
  } catch {
    doc.setFont('times', 'italic');
    doc.setFontSize(15);
    doc.setTextColor(8, 105, 89);
    doc.text('Nihal', 26, 162);
  }

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.35);
  doc.line(26, 165, 78, 165);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('AUTHORIZED SIGNATURE', 26, 169.5);

  // 9. Bottom-Right QR Code Scanner Box (with signed verification token)
  const verifyUrl = buildCertificateVerifyUrl({
    certId,
    studentName: studentName || 'Active Student',
    courseName: courseName || 'Programming Course',
    issuedAt: formattedDate,
  });

  try {
    const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    });
    const qrSize = 23;
    const qrX = pageWidth - 24 - qrSize;
    const qrY = 142;

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.roundedRect(qrX - 1.5, qrY - 1.5, qrSize + 3, qrSize + 3, 1.5, 1.5, 'FD');
    doc.addImage(qrDataUrl, 'PNG', qrX, qrY, qrSize, qrSize);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(8, 105, 89);
    doc.text('SCAN TO VERIFY', qrX + qrSize / 2, qrY + qrSize + 5.5, { align: 'center' });
  } catch {
    // Fallback if QR generation fails
  }

  const safeFileId = certId.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Virelith-Certificate-${safeFileId}.pdf`);
}
