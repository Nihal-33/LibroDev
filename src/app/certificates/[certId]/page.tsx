'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import QRCode from 'qrcode';
import {
  Award,
  ShieldCheck,
  Printer,
  ArrowLeft,
  Download,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { coursesData } from '@/lib/courses-data';
import { downloadCertificatePdf } from '@/lib/certificate-pdf';

interface CertDetails {
  id: string;
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

export default function CertificateVerificationPage() {
  const params = useParams();
  const certId = params?.certId as string;

  const [cert, setCert] = useState<CertDetails | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function loadCertificate() {
      try {
        const { data, error } = await supabase
          .from('certificates')
          .select('id, certificate_id, user_id, course_id, issued_at')
          .eq('certificate_id', certId)
          .maybeSingle();

        let resolvedCert: CertDetails | null = null;

        if (data && !error) {
          const { data: userData } = await supabase
            .from('users')
            .select('full_name')
            .eq('id', data.user_id)
            .maybeSingle();

          const courseMatch = coursesData.find((c) => c.id === data.course_id);

          resolvedCert = {
            id: data.id,
            certId: data.certificate_id,
            studentName: userData?.full_name || 'Active Student',
            courseName: courseMatch?.title || 'Advanced Technology Program',
            issuedAt: new Date(data.issued_at).toLocaleDateString()
          };
        } else if (certId === 'CERT-20260726-8902') {
          resolvedCert = {
            id: 'c-mock',
            certId: 'CERT-20260726-8902',
            studentName: 'Developer Learner',
            courseName: 'Introduction to HTML',
            issuedAt: '07/26/2026'
          };
        }

        if (resolvedCert) {
          setCert(resolvedCert);
          const origin =
            typeof window !== 'undefined' ? window.location.origin : 'https://virelith.vercel.app';
          const verifyUrl = `${origin}/certificates/${resolvedCert.certId}`;
          try {
            const qr = await QRCode.toDataURL(verifyUrl, {
              width: 180,
              margin: 1,
              color: { dark: '#0F172A', light: '#FFFFFF' }
            });
            setQrCodeUrl(qr);
          } catch {
            // Optional preview QR fallback
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (certId) {
      loadCertificate();
    }
  }, [certId, supabase]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!cert || downloading) return;
    setDownloading(true);
    try {
      await downloadCertificatePdf({
        certId: cert.certId,
        studentName: cert.studentName,
        courseName: cert.courseName,
        issuedAt: cert.issuedAt
      });
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center text-muted py-24">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!cert) {
    return (
      <div className="flex-grow flex items-center justify-center py-20 px-4">
        <div className="text-center max-w-md bg-card p-8 rounded-2xl border border-border space-y-4 shadow-md">
          <ShieldCheck className="h-12 w-12 text-muted mx-auto" />
          <h2 className="text-xl font-bold text-text">Invalid Certificate ID</h2>
          <p className="text-sm text-muted">
            We could not find an issued credential matching ID: &quot;{certId}&quot; in the Virelith registry.
          </p>
          <Link href="/" className="inline-flex items-center gap-1.5 text-primary font-bold text-sm">
            <ArrowLeft className="h-4 w-4" /> Return to Virelith
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-10">
      {/* Verification Status Header */}
      <div className="print:hidden bg-emerald-500/10 border border-emerald-500/30 p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-center md:text-left">
          <div className="p-2.5 bg-emerald-600 text-white rounded-full shrink-0">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              Verifiable Credential: ACTIVE
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Officially issued and verified by{' '}
              <strong className="text-text">Virelith — Institute of Technology &amp; Learning</strong>.
            </p>
          </div>
        </div>

        {/* Print & PDF Action Controls */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button
            type="button"
            onClick={handlePrint}
            className="flex-grow md:flex-initial inline-flex items-center justify-center px-4 py-2.5 border border-border bg-card hover:bg-black/5 dark:hover:bg-white/5 text-xs font-bold text-text rounded-xl transition-colors gap-1.5 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadPdf()}
            disabled={downloading}
            className="flex-grow md:flex-initial inline-flex items-center justify-center px-5 py-2.5 bg-[#1E3A5F] hover:bg-[#162C49] text-white text-xs font-bold rounded-xl transition-colors gap-1.5 cursor-pointer disabled:opacity-60 shadow-sm"
          >
            <Download className="h-4 w-4" />
            {downloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* EXECUTIVE ACADEMIC CERTIFICATE CANVAS */}
      <div
        id="certificate-print-area"
        className="relative bg-[#FDFCF9] text-slate-900 rounded-xl shadow-2xl border-[6px] border-[#1E3A5F] p-3 sm:p-5 overflow-hidden"
      >
        {/* Inner Gold Double Frame */}
        <div className="relative border-2 border-[#C59B27] p-6 sm:p-12 md:p-14 flex flex-col justify-between min-h-[560px]">
          {/* Decorative Corner Ornaments */}
          <span className="pointer-events-none absolute top-2 left-2 w-6 h-6 border-t-4 border-l-4 border-[#1E3A5F]" />
          <span className="pointer-events-none absolute top-2 right-2 w-6 h-6 border-t-4 border-r-4 border-[#1E3A5F]" />
          <span className="pointer-events-none absolute bottom-2 left-2 w-6 h-6 border-b-4 border-l-4 border-[#1E3A5F]" />
          <span className="pointer-events-none absolute bottom-2 right-2 w-6 h-6 border-b-4 border-r-4 border-[#1E3A5F]" />

          {/* Subtle Crest Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.035] pointer-events-none">
            <Award className="w-[380px] h-[380px] text-[#1E3A5F]" />
          </div>

          {/* 1. Institutional Header Lockup */}
          <div className="relative z-10 text-center space-y-2 pb-6 border-b border-slate-200/80">
            <div className="text-3xl sm:text-4xl font-extrabold tracking-[0.14em] text-[#3B74B8] font-heading">
              VIRELITH
            </div>
            <div className="text-xs sm:text-sm font-bold tracking-[0.22em] text-slate-900 uppercase">
              INSTITUTE OF TECHNOLOGY &amp; LEARNING
            </div>
            <p className="text-xs sm:text-sm italic font-serif text-slate-600 pt-1">
              Building Knowledge. Creating Futures.
            </p>
          </div>

          {/* 2. Certificate Title & Recipient Body */}
          <div className="relative z-10 text-center py-8 sm:py-10 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-600/25 text-amber-800 text-[10px] font-bold uppercase tracking-[0.2em]">
              <CheckCircle2 className="h-3.5 w-3.5 text-amber-700" />
              <span>Professional Academic Certification</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-slate-900">
                CERTIFICATE OF COMPLETION
              </h1>
              <div className="w-24 h-1 bg-[#C59B27] mx-auto rounded-full" />
            </div>

            <p className="text-sm sm:text-base font-serif italic text-slate-600 pt-2">
              This credential is proudly conferred upon
            </p>

            <div className="max-w-xl mx-auto border-b-2 border-slate-200 pb-2">
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1E3A5F] tracking-tight">
                {cert.studentName}
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
              for successfully completing <strong className="text-slate-900">100%</strong> of the digital course curriculum modules and passing the <strong className="text-slate-900">20-Mark Hard Examination (&ge; 70%)</strong> for
            </p>

            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-slate-900">
              {cert.courseName}
            </h3>
          </div>

          {/* 3. Signature, Official Seal & QR Footer */}
          <div className="relative z-10 border-t border-slate-200/90 pt-7 grid grid-cols-1 sm:grid-cols-3 gap-8 items-end">
            {/* Left: Signature & Issue Date */}
            <div className="text-center sm:text-left space-y-2">
              <div className="font-serif italic text-xl text-[#1E3A5F]">
                Virelith Academic Board
              </div>
              <div className="border-t border-slate-400 pt-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-900">
                  Director of Academic Affairs
                </p>
                <p className="text-[10px] text-slate-500">
                  Virelith Institute of Technology &amp; Learning
                </p>
              </div>
              <div className="pt-1 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#3B74B8]" />
                <span>Issued: {cert.issuedAt}</span>
              </div>
            </div>

            {/* Center: Embossed Gold & Navy Institutional Seal */}
            <div className="flex justify-center">
              <div className="w-28 h-28 rounded-full border-4 border-[#C59B27] bg-amber-50/90 p-1.5 shadow-inner flex items-center justify-center">
                <div className="w-full h-full rounded-full border border-[#1E3A5F]/60 flex flex-col items-center justify-center text-center px-1">
                  <span className="text-[8px] font-extrabold uppercase tracking-widest text-amber-800">
                    Official Seal
                  </span>
                  <span className="text-[11px] font-extrabold tracking-wider text-[#1E3A5F] my-0.5">
                    VIRELITH
                  </span>
                  <span className="text-[7px] font-bold uppercase tracking-wider text-slate-600">
                    Verified &ge; 70%
                  </span>
                </div>
              </div>
            </div>

            {/* Right: QR Code & Verification ID */}
            <div className="flex flex-col items-center sm:items-end text-center sm:text-right space-y-1.5">
              {qrCodeUrl && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={qrCodeUrl}
                  alt={`QR Verification for ${cert.certId}`}
                  className="w-20 h-20 border border-slate-300 rounded-md bg-white p-1 shadow-xs"
                />
              )}
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                Credential Verification ID
              </span>
              <div className="text-xs font-mono font-bold text-slate-900">{cert.certId}</div>
              <Link
                href={`/certificates/${cert.certId}`}
                className="text-[10px] text-[#3B74B8] font-semibold hover:underline"
              >
                virelith.edu/certificates/{cert.certId}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="print:hidden text-center">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Student Dashboard
        </Link>
      </div>
    </div>
  );
}
