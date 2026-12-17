'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import QRCode from 'qrcode';
import {
  ShieldCheck,
  Printer,
  ArrowLeft,
  Download
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { coursesMeta as coursesData } from '@/lib/courses-meta';
import {
  buildCertificateVerifyUrl,
  getLocalCertificateById,
  isPlaceholderStudentName,
  resolveBestStudentName,
  verifyCertificateToken
} from '@/lib/certificate-verify';
import VirelithLogo from '@/components/shared/VirelithLogo';

interface CertDetails {
  id: string;
  certId: string;
  studentName: string;
  courseName: string;
  issuedAt: string;
}

function CertificateVerificationContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const certId = decodeURIComponent((params?.certId as string) || '');
  const tokenParam = searchParams.get('v');

  const [cert, setCert] = useState<CertDetails | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');
  const [loading, setLoading] = useState(Boolean(certId));
  const [downloading, setDownloading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function loadCertificate() {
      try {
        const tokenPayload = verifyCertificateToken(certId, tokenParam);
        let resolvedCert: CertDetails | null = null;

        // Read active browser session & Supabase certificate record in parallel
        const [sessionRes, certQueryRes] = await Promise.all([
          supabase.auth.getSession(),
          supabase
            .from('certificates')
            .select('id, certificate_id, user_id, course_id, issued_at')
            .eq('certificate_id', certId)
            .maybeSingle(),
        ]);

        const sessionUser = sessionRes?.data?.session?.user;
        const { data, error } = certQueryRes;

        if (data && !error) {
          const { data: userData } = await supabase
            .from('users')
            .select('full_name, email')
            .eq('id', data.user_id)
            .maybeSingle();

          const localCert = getLocalCertificateById(certId);
          const ownerMatchesSession = Boolean(sessionUser && sessionUser.id === data.user_id);

          let resolvedName = resolveBestStudentName(
            [
              userData?.full_name,
              ownerMatchesSession && typeof sessionUser?.user_metadata?.full_name === 'string'
                ? sessionUser.user_metadata.full_name
                : '',
              localCert?.student_name,
              tokenPayload?.studentName,
              userData?.email,
              ownerMatchesSession ? sessionUser?.email : '',
            ],
            ''
          );

          // If DB RLS hid public.users for a visitor/QR scan, resolve real name cleanly via server endpoint
          if (!resolvedName || isPlaceholderStudentName(resolvedName)) {
            try {
              const serverRes = await fetch(
                `/api/certificates/resolve?certId=${encodeURIComponent(certId)}`,
                { cache: 'no-store' }
              );
              if (serverRes.ok) {
                const payload = (await serverRes.json()) as {
                  ok?: boolean;
                  cert?: { studentName?: string };
                };
                if (payload?.ok && payload.cert?.studentName) {
                  resolvedName = resolveBestStudentName([payload.cert.studentName], '');
                }
              }
            } catch {
              // Optional server lookup
            }
          }

          let resolvedCourseName = coursesData.find((c) => c.id === data.course_id)?.title;
          if (!resolvedCourseName) {
            const { data: dbCourse } = await supabase
              .from('courses')
              .select('title')
              .eq('id', data.course_id)
              .maybeSingle();
            resolvedCourseName = dbCourse?.title;
          }

          resolvedCert = {
            id: data.id,
            certId: data.certificate_id,
            studentName: resolvedName || 'Student',
            courseName: resolvedCourseName || tokenPayload?.courseName || 'Technology Course',
            issuedAt: new Date(data.issued_at).toLocaleDateString()
          };
        }

        // 2. Check server resolver if client DB lookup couldn't read certificates
        if (!resolvedCert) {
          try {
            const serverRes = await fetch(
              `/api/certificates/resolve?certId=${encodeURIComponent(certId)}`,
              { cache: 'no-store' }
            );
            if (serverRes.ok) {
              const payload = (await serverRes.json()) as {
                ok?: boolean;
                cert?: CertDetails;
              };
              if (payload?.ok && payload.cert) {
                resolvedCert = payload.cert;
              }
            }
          } catch {
            // Continue to local & token fallbacks
          }
        }

        // 3. Check local browser certificate fallback
        if (!resolvedCert) {
          const localCert = getLocalCertificateById(certId);
          if (localCert) {
            const courseMatch = coursesData.find((c) => c.id === localCert.course_id);
            const ownerMatchesSession = Boolean(
              sessionUser && (!localCert.user_id || sessionUser.id === localCert.user_id)
            );
            resolvedCert = {
              id: localCert.certificate_id,
              certId: localCert.certificate_id,
              studentName: resolveBestStudentName([
                localCert.student_name,
                ownerMatchesSession && typeof sessionUser?.user_metadata?.full_name === 'string'
                  ? sessionUser.user_metadata.full_name
                  : '',
                tokenPayload?.studentName,
                ownerMatchesSession ? sessionUser?.email : '',
              ]),
              courseName:
                localCert.course_name ||
                courseMatch?.title ||
                tokenPayload?.courseName ||
                'Technology Course',
              issuedAt: new Date(localCert.issued_at).toLocaleDateString()
            };
          }
        }

        // 4. Check signed QR verification token (allows instant cross-device / mobile verification)
        if (!resolvedCert && tokenPayload) {
          resolvedCert = {
            id: `verified-${certId}`,
            certId: tokenPayload.certId,
            studentName: resolveBestStudentName([
              tokenPayload.studentName,
              typeof sessionUser?.user_metadata?.full_name === 'string'
                ? sessionUser.user_metadata.full_name
                : '',
              sessionUser?.email,
            ]),
            courseName: tokenPayload.courseName,
            issuedAt: tokenPayload.issuedAt
          };
        }

        // 4. Built-in demo preview credential fallback
        if (!resolvedCert && certId === 'CERT-20260726-8902') {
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
          const verifyUrl = buildCertificateVerifyUrl({
            certId: resolvedCert.certId,
            studentName: resolvedCert.studentName,
            courseName: resolvedCert.courseName,
            issuedAt: resolvedCert.issuedAt
          });
          try {
            const qr = await QRCode.toDataURL(verifyUrl, {
              width: 220,
              margin: 1,
              color: { dark: '#0F172A', light: '#FFFFFF' }
            });
            setQrCodeUrl(qr);
          } catch {
            // Optional QR fallback
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    if (certId) {
      void loadCertificate();
    }
  }, [certId, tokenParam, supabase]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    if (!cert || downloading) return;
    setDownloading(true);
    try {
      const { downloadCertificatePdf } = await import('@/lib/certificate-pdf');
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
            We could not find a valid credential matching ID: &quot;{certId}&quot; in the Virelith registry.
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
            <h2 className="text-sm font-bold text-emerald-700 uppercase tracking-wider">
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
            className="flex-grow md:flex-initial inline-flex items-center justify-center px-4 py-2.5 border border-border bg-card hover:bg-black/5 text-xs font-bold text-text rounded-xl transition-colors gap-1.5 cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadPdf()}
            disabled={downloading}
            className="flex-grow md:flex-initial inline-flex items-center justify-center px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-colors gap-1.5 cursor-pointer disabled:opacity-60 shadow-sm"
          >
            <Download className="h-4 w-4" />
            {downloading ? 'Generating PDF...' : 'Download PDF'}
          </button>
        </div>
      </div>

      {/* CLEAN RELIANCE-INSPIRED EXECUTIVE CERTIFICATE */}
      <div
        id="certificate-print-area"
        className="relative bg-white text-slate-900 rounded-lg shadow-2xl border border-emerald-200 px-7 py-8 sm:p-14 md:p-16 overflow-hidden min-h-[440px] sm:min-h-[560px] flex flex-col justify-between"
      >
        {/* Top-Right Flowing Mint Wave SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 420 180"
          className="pointer-events-none absolute top-0 right-0 w-72 sm:w-96 h-auto opacity-80"
        >
          <path
            d="M420,0 L420,170 C310,130 220,120 110,40 C70,12 30,5 0,0 Z"
            fill="#ECFDF5"
          />
          <path
            d="M420,0 L420,120 C340,95 260,75 180,20 C150,5 120,2 95,0 Z"
            fill="#D1FAE5"
            opacity="0.7"
          />
          <path
            d="M420,140 C310,105 210,88 120,15"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="1.2"
          />
          <path
            d="M420,112 C330,82 240,65 160,8"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="0.9"
          />
        </svg>

        {/* Bottom-Left Flowing Mint Wave SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 460 190"
          className="pointer-events-none absolute bottom-0 left-0 w-80 sm:w-[420px] h-auto opacity-85"
        >
          <path
            d="M0,190 L0,20 C115,65 225,80 345,155 C385,178 425,186 460,190 Z"
            fill="#ECFDF5"
          />
          <path
            d="M0,190 L0,68 C95,105 185,120 275,172 C305,184 335,188 365,190 Z"
            fill="#D1FAE5"
            opacity="0.7"
          />
          <path
            d="M0,45 C120,88 220,105 335,176"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="1.2"
          />
          <path
            d="M0,78 C105,112 195,130 285,182"
            fill="none"
            stroke="#A7F3D0"
            strokeWidth="0.9"
          />
        </svg>

        {/* 1. Clean Top Lockup */}
        <div className="relative z-10 text-center space-y-1.5">
          <div className="inline-flex flex-wrap items-center justify-center gap-3">
            <VirelithLogo className="h-10 w-10" />
            <span className="font-heading text-lg sm:text-xl font-extrabold tracking-wide text-[#2D68B8]">
              VIRELITH
            </span>
            <span className="text-slate-300 font-light text-lg hidden sm:inline">|</span>
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-amber-800 uppercase">
              INSTITUTE OF TECHNOLOGY &amp; LEARNING
            </span>
          </div>
          <p className="text-xs italic font-serif text-slate-500">
            Building Knowledge. Creating Futures.
          </p>
        </div>

        {/* 2. Center Body */}
        <div className="relative z-10 text-center py-6 sm:py-10 space-y-5 sm:space-y-6">
          <h1 className="font-serif text-2xl sm:text-4xl md:text-[42px] font-normal tracking-wide text-slate-800">
            CERTIFICATE OF COMPLETION
          </h1>

          <div className="max-w-lg mx-auto pt-3">
            <h2 className="font-serif italic text-3xl sm:text-4xl font-semibold text-[#086959] pb-3 border-b border-slate-300">
              {cert.studentName}
            </h2>
          </div>

          <div className="space-y-2 pt-1">
            <p className="text-xs sm:text-sm text-slate-500">has successfully completed</p>
            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
              {cert.courseName}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              an online course by Virelith Institute of Technology &amp; Learning.
            </p>
          </div>
        </div>

        {/* 3. Clean Symmetric Footer with Signature, Seal + Date + ID & QR Scanner */}
        <div className="relative z-10 pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
          {/* Left: Authorized Signature */}
          <div className="text-center sm:text-left order-2 sm:order-1">
            <div className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nihal-signature.png"
                alt="Nihal Authorized Signature"
                className="h-14 w-auto mx-auto sm:mx-0 object-contain mb-1"
              />
              <div className="border-t border-slate-300 pt-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  Authorized Signature
                </p>
              </div>
            </div>
          </div>

          {/* Center: Clean Rosette Seal, Completion Date & Certificate ID */}
          <div className="flex flex-col items-center space-y-2 order-1 sm:order-2">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-[3px] border-emerald-500 p-1 shadow-xs flex items-center justify-center">
              <div className="w-full h-full rounded-full border border-[#086959] flex flex-col items-center justify-center">
                <VirelithLogo className="h-7 w-7 mb-0.5" />
                <span className="text-[7px] font-extrabold tracking-tight text-[#086959] leading-none">
                  VIRELITH
                </span>
                <span className="text-[5.5px] font-bold text-slate-500 uppercase mt-0.5">Verified</span>
              </div>
            </div>
            <p className="text-xs text-slate-600 font-medium">
              Date of completion: <span className="font-bold text-slate-900">{cert.issuedAt}</span>
            </p>
            <p className="text-xs text-slate-700 font-medium">
              Certificate ID: <span className="font-mono font-bold text-slate-900">{cert.certId}</span>
            </p>
          </div>

          {/* Right: QR Code Scanner */}
          <div className="flex flex-col items-center sm:items-end order-3">
            {qrCodeUrl && (
              <div className="bg-white p-1.5 rounded-lg border border-slate-200 shadow-xs text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={qrCodeUrl}
                  alt={`QR Scanner Verification for ${cert.certId}`}
                  className="w-20 h-20 block"
                />
                <span className="block mt-1 text-[9px] font-bold tracking-wider uppercase text-[#086959]">
                  Scan to Verify
                </span>
              </div>
            )}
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

export default function CertificateVerificationPage() {
  return (
    <Suspense
      fallback={
        <div className="flex-grow flex items-center justify-center text-muted py-24">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      }
    >
      <CertificateVerificationContent />
    </Suspense>
  );
}
