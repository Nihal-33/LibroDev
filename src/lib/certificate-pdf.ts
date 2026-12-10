import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export interface CertificatePdfInput {
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

/**
 * Generates and downloads an executive A4 landscape PDF certificate issued by
 * Virelith — Institute of Technology & Learning, complete with institutional seal,
 * academic signature block, and scannable verification QR code.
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

  // Warm parchment ivory certificate background
  doc.setFillColor(253, 252, 249);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Subtle top-and-bottom institutional corner accents & outer navy frame
  doc.setDrawColor(30, 58, 95); // Deep academic navy #1E3A5F
  doc.setLineWidth(1.8);
  doc.rect(9, 9, pageWidth - 18, pageHeight - 18);

  // Inner brushed gold double frame
  doc.setDrawColor(197, 155, 39); // #C59B27
  doc.setLineWidth(0.7);
  doc.rect(13, 13, pageWidth - 26, pageHeight - 26);

  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.25);
  doc.rect(15.2, 15.2, pageWidth - 30.4, pageHeight - 30.4);

  // Corner L-brackets in deep navy
  const cLen = 10;
  doc.setDrawColor(30, 58, 95);
  doc.setLineWidth(1.1);
  // Top-left
  doc.line(15.2, 15.2 + cLen, 15.2, 15.2);
  doc.line(15.2, 15.2, 15.2 + cLen, 15.2);
  // Top-right
  doc.line(pageWidth - 15.2 - cLen, 15.2, pageWidth - 15.2, 15.2);
  doc.line(pageWidth - 15.2, 15.2, pageWidth - 15.2, 15.2 + cLen);
  // Bottom-left
  doc.line(15.2, pageHeight - 15.2 - cLen, 15.2, pageHeight - 15.2);
  doc.line(15.2, pageHeight - 15.2, 15.2 + cLen, pageHeight - 15.2);
  // Bottom-right
  doc.line(pageWidth - 15.2 - cLen, pageHeight - 15.2, pageWidth - 15.2, pageHeight - 15.2);
  doc.line(pageWidth - 15.2, pageHeight - 15.2 - cLen, pageWidth - 15.2, pageHeight - 15.2);

  // Institutional Masthead: VIRELITH
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(59, 116, 184); // Virelith Royal Blue #3B74B8
  doc.text('VIRELITH', centerX, 31, { align: 'center', charSpace: 2 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(15, 23, 42);
  doc.text('INSTITUTE OF TECHNOLOGY & LEARNING', centerX, 37.5, {
    align: 'center',
    charSpace: 2.2,
  });

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.35);
  doc.line(48, 41.5, pageWidth - 48, 41.5);

  doc.setFont('times', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.text('Building Knowledge. Creating Futures.', centerX, 46.5, { align: 'center' });

  // Formal Certificate Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(180, 83, 9);
  doc.text('PROFESSIONAL ACADEMIC CREDENTIAL', centerX, 57, {
    align: 'center',
    charSpace: 2.5,
  });

  doc.setFont('times', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(15, 23, 42);
  doc.text('CERTIFICATE OF COMPLETION', centerX, 68, {
    align: 'center',
    charSpace: 0.8,
  });

  // Gold accent bar under title
  doc.setDrawColor(197, 155, 39);
  doc.setLineWidth(0.8);
  doc.line(centerX - 24, 72.5, centerX + 24, 72.5);

  // Recipient Block
  doc.setFont('times', 'italic');
  doc.setFontSize(12);
  doc.setTextColor(71, 85, 105);
  doc.text('This credential is proudly conferred upon', centerX, 83, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(30, 58, 95);
  doc.text(studentName || 'Active Student', centerX, 96, {
    align: 'center',
    maxWidth: pageWidth - 70,
  });

  // Subtle underline beneath recipient name
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(centerX - 65, 100.5, centerX + 65, 100.5);

  doc.setFont('times', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'for successfully completing 100% of curriculum modules and passing the 20-mark hard examination (>= 70%) in',
    centerX,
    110,
    { align: 'center', maxWidth: pageWidth - 60 }
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18.5);
  doc.setTextColor(15, 23, 42);
  doc.text(courseName || 'Technology & Engineering Course', centerX, 123, {
    align: 'center',
    maxWidth: pageWidth - 64,
  });

  // Footer Divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(26, 138, pageWidth - 26, 138);

  // Left: Authorized Signature & Issue Date
  doc.setFont('times', 'italic');
  doc.setFontSize(15);
  doc.setTextColor(30, 58, 95);
  doc.text('Virelith Academic Board', 28, 152);

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.4);
  doc.line(28, 155, 88, 155);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('DIRECTOR OF ACADEMIC AFFAIRS', 28, 160.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('Virelith Institute of Technology & Learning', 28, 165.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`DATE ISSUED: ${issuedAt || new Date().toLocaleDateString()}`, 28, 176);

  // Center: Embossed Gold & Navy Institutional Seal
  doc.setFillColor(254, 249, 231);
  doc.setDrawColor(197, 155, 39);
  doc.setLineWidth(1.0);
  doc.circle(centerX, 163, 15.5, 'FD');

  doc.setDrawColor(30, 58, 95);
  doc.setLineWidth(0.35);
  doc.circle(centerX, 163, 12.6, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.setTextColor(180, 83, 9);
  doc.text('OFFICIAL SEAL', centerX, 158.5, { align: 'center', charSpace: 0.6 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 58, 95);
  doc.text('VIRELITH', centerX, 164.5, { align: 'center', charSpace: 0.8 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.text('VERIFIED >= 70%', centerX, 169.5, { align: 'center' });

  // Right: QR Code + Credential Verification Block
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://virelith.vercel.app';
  const verifyUrl = `${origin}/certificates/${certId}`;

  try {
    const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
      width: 220,
      margin: 1,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    });
    doc.addImage(qrDataUrl, 'PNG', pageWidth - 54, 146, 26, 26);
  } catch {
    // Fallback if QR generation fails
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text('CREDENTIAL ID', pageWidth - 60, 152, { align: 'right' });

  doc.setFont('courier', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(certId, pageWidth - 60, 159, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(59, 116, 184);
  doc.text('Scan QR or verify online at:', pageWidth - 60, 166.5, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(30, 58, 95);
  doc.text(`virelith.edu/certificates/${certId}`, pageWidth - 28, 178, {
    align: 'right',
  });

  const safeFileId = certId.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`Virelith-Certificate-${safeFileId}.pdf`);
}
