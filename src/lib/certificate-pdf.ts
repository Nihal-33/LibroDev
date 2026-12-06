import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export interface CertificatePdfInput {
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

/**
 * Generates and triggers an immediate browser download of a landscape A4 PDF certificate
 * containing recipient details, course name, issue date, and a scannable verification QR code.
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

  // Clean cream-white certificate paper background
  doc.setFillColor(252, 253, 252);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Double gold/amber outer frame matching the on-screen certificate
  doc.setDrawColor(217, 119, 6); // #D97706
  doc.setLineWidth(1.2);
  doc.roundedRect(10, 10, pageWidth - 20, pageHeight - 20, 4, 4);

  doc.setDrawColor(245, 158, 11); // #F59E0B
  doc.setLineWidth(0.5);
  doc.roundedRect(14, 14, pageWidth - 28, pageHeight - 28, 3, 3);

  // Top emerald accent bar
  doc.setFillColor(8, 105, 89); // #086959
  doc.rect(24, 22, pageWidth - 48, 1.5, 'F');

  // Heading
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(8, 105, 89);
  doc.text('LIBRODEV CERTIFICATION OF COMPLETION', centerX, 38, {
    align: 'center',
    charSpace: 1.5,
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(34);
  doc.setTextColor(15, 23, 42); // #0F172A
  doc.text('CERTIFICATE', centerX, 55, { align: 'center' });

  doc.setDrawColor(8, 105, 89);
  doc.setLineWidth(0.6);
  doc.line(centerX - 18, 62, centerX + 18, 62);

  // Recipient section
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(100, 116, 139);
  doc.text('This credential validates that', centerX, 78, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(8, 105, 89);
  doc.text(studentName || 'Active Student', centerX, 94, {
    align: 'center',
    maxWidth: pageWidth - 60,
  });

  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'has successfully finished and passed all chapters of the course syllabus for',
    centerX,
    110,
    { align: 'center' }
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(courseName || 'Programming Course', centerX, 124, {
    align: 'center',
    maxWidth: pageWidth - 60,
  });

  // Footer divider
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.4);
  doc.line(24, 144, pageWidth - 24, 144);

  // Left: Date Issued
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('DATE ISSUED', 28, 156);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text(issuedAt || new Date().toLocaleDateString(), 28, 165);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text('Verified by LibroDev Authority', 28, 174);

  // Center: Gold Seal Badge
  doc.setFillColor(254, 243, 199);
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.8);
  doc.circle(centerX, 168, 14, 'FD');

  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.3);
  doc.circle(centerX, 168, 11.2, 'D');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(180, 83, 9);
  doc.text('VERIFIED', centerX, 167, { align: 'center' });
  doc.text('LIBRODEV', centerX, 172, { align: 'center' });

  // Right: QR Code + Credential ID
  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://librodev.vercel.app';
  const verifyUrl = `${origin}/certificates/${certId}`;

  try {
    const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
      width: 200,
      margin: 1,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
    });
    doc.addImage(qrDataUrl, 'PNG', pageWidth - 54, 150, 26, 26);
  } catch {
    // Fallback if QR generation fails
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text('CREDENTIAL VERIFICATION', pageWidth - 60, 156, { align: 'right' });

  doc.setFont('courier', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text(certId, pageWidth - 60, 164, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(8, 105, 89);
  doc.text(`librodev.vercel.app/certificates/${certId}`, pageWidth - 28, 184, {
    align: 'right',
  });

  const safeFileId = certId.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`LibroDev-Certificate-${safeFileId}.pdf`);
}
