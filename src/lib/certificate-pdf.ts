import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export interface CertificatePdfInput {
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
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

  const emblemSize = 7;
  const emblemGap = 3.5;
  const totalBrandWidth = emblemSize + emblemGap + wLeft + wSep + wRight;
  const startX = centerX - totalBrandWidth / 2;

  // Clean emblem icon (gold/emerald circle crest)
  doc.setFillColor(217, 119, 6);
  doc.circle(startX + emblemSize / 2, brandY - 1.2, 3.2, 'F');
  doc.setFillColor(8, 105, 89);
  doc.circle(startX + emblemSize / 2, brandY - 0.8, 1.5, 'F');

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
  doc.text('CERTIFICATE OF COMPLETION', centerX, 53, { align: 'center' });

  // 5. Date of Completion
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text('Date of completion', centerX, 66, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(15, 23, 42);
  doc.text(issuedAt || new Date().toLocaleDateString(), centerX, 74, { align: 'center' });

  // 6. Recipient Name (emerald italic serif over sleek centered rule, matching reference)
  doc.setFont('times', 'italic');
  doc.setFontSize(26);
  doc.setTextColor(8, 105, 89); // clean Virelith/emerald green
  doc.text(studentName || 'Active Student', centerX, 94, {
    align: 'center',
    maxWidth: pageWidth - 70,
  });

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.45);
  doc.line(centerX - 88, 99.5, centerX + 88, 99.5);

  // 7. Completion Citation & Course Name
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(100, 116, 139);
  doc.text('has successfully completed', centerX, 111, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(15, 23, 42);
  doc.text(courseName || 'Programming Course', centerX, 121.5, {
    align: 'center',
    maxWidth: pageWidth - 68,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'an online course by Virelith Institute of Technology & Learning (Final Exam >= 70%).',
    centerX,
    130.5,
    { align: 'center' }
  );

  // 8. Center Rosette Seal + Certificate ID (clean & strictly centered)
  const sealY = 152;
  // Scalloped emerald outer seal
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(1.1);
  doc.circle(centerX, sealY, 12.5, 'FD');

  doc.setDrawColor(8, 105, 89);
  doc.setLineWidth(0.35);
  doc.circle(centerX, sealY, 9.8, 'D');

  doc.setFillColor(245, 158, 11);
  doc.circle(centerX, sealY - 2.6, 2.3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.2);
  doc.setTextColor(8, 105, 89);
  doc.text('VIRELITH', centerX, sealY + 3.2, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(5);
  doc.setTextColor(100, 116, 139);
  doc.text('VERIFIED', centerX, sealY + 6.5, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(51, 65, 85);
  doc.text(`Certificate ID: ${certId}`, centerX, 174, { align: 'center' });

  // 9. Bottom-Left Academic Signature
  doc.setFont('times', 'italic');
  doc.setFontSize(13.5);
  doc.setTextColor(8, 105, 89);
  doc.text('Virelith Academic Board', 24, 168);

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.35);
  doc.line(24, 171, 76, 171);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('AUTHORIZED SIGNATORY', 24, 175.5);

  // 10. Bottom-Right QR Code Scanner Box
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://virelith.vercel.app';
  const verifyUrl = `${origin}/certificates/${certId}`;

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
    const qrX = pageWidth - 20 - qrSize;
    const qrY = 148;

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
