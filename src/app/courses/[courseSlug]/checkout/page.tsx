'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  IndianRupee,
  Lock,
  ShieldCheck,
  Smartphone,
  QrCode,
  RefreshCw,
  Sparkles,
  BookOpen,
  Award,
  AlertCircle,
} from 'lucide-react';
import { coursesSummary as coursesData, CourseSummary as Course } from '@/lib/courses-summary';
import {
  UPI_MERCHANT_VPA,
  UPI_MERCHANT_NAME,
  CoursePaymentRecord,
  buildUpiPaymentUri,
  getCoursePriceInr,
  getLatestCoursePaymentRecord,
  hasRemotePaidForCourse,
  isAdminCourseAccess,
  submitCoursePayment,
  syncPaymentToSupabase,
  upsertLocalPaymentRecord,
  validateCustomerUpiInput,
  validateUtrInput,
} from '@/lib/course-payments';
import { createClient } from '@/lib/supabase/client';
import { fetchAdminSession } from '@/lib/admin-auth';

export default function CourseUpiCheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const slug = (params?.courseSlug as string) || '';
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
  const [course, setCourse] = useState<Course | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string>('');
  const [userName, setUserName] = useState<string>('Student');

  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [customerUpiInput, setCustomerUpiInput] = useState('');
  const [utrInput, setUtrInput] = useState('');
  const [utrError, setUtrError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [autoPollMessage, setAutoPollMessage] = useState<string | null>(null);
  const [allowResubmit, setAllowResubmit] = useState(false);
  const [isAdminViewer, setIsAdminViewer] = useState(false);
  const [paymentRecord, setPaymentRecord] = useState<CoursePaymentRecord | null>(null);

  const priceInr = useMemo(() => getCoursePriceInr(slug), [slug]);
  const orderRef = useMemo(() => `VR-${slug.toUpperCase().slice(0, 4)}-50INR`, [slug]);

  useEffect(() => {
    async function initCheckout() {
      const matched = coursesData.find((c) => c.slug === slug);
      if (!matched) {
        setLoading(false);
        return;
      }
      setCourse(matched);

      try {
        const [adminSess, sessionRes] = await Promise.all([
          fetchAdminSession(),
          supabase.auth.getSession(),
        ]);
        const session = sessionRes?.data?.session;
        const adminActive = Boolean(adminSess?.user);
        const activeUser = session?.user || adminSess?.user;
        setIsAdminViewer(adminActive || isAdminCourseAccess(activeUser?.id));

        if (activeUser) {
          setUserId(activeUser.id);
          setUserEmail(activeUser.email || '');
          setUserName(activeUser.user_metadata?.full_name || activeUser.email || 'Student');

          await hasRemotePaidForCourse(supabase, activeUser.id, matched.slug);
          const latest = getLatestCoursePaymentRecord(activeUser.id, matched.slug);
          if (latest) {
            setPaymentRecord(latest);
          }
        }

        const amt = getCoursePriceInr(matched.slug);
        if (amt > 0) {
          const upiUri = buildUpiPaymentUri({
            courseSlug: matched.slug,
            courseTitle: matched.title,
            amountInr: amt,
            orderRef,
          });
          const dataUrl = await QRCode.toDataURL(upiUri, {
            width: 260,
            margin: 2,
            color: { dark: '#0F172A', light: '#FFFFFF' },
          });
          setQrDataUrl(dataUrl);
        }
      } catch (err) {
        console.error('Error initializing UPI checkout:', err);
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      void initCheckout();
    }
  }, [slug, orderRef, supabase]);

  const upiUri = useMemo(() => {
    if (!course || priceInr <= 0) return '';
    return buildUpiPaymentUri({
      courseSlug: course.slug,
      courseTitle: course.title,
      amountInr: priceInr,
      orderRef,
    });
  }, [course, priceInr, orderRef]);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_MERCHANT_VPA);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleRefreshStatus = React.useCallback(async (finalAttempt = false) => {
    if (!course || !userId || checkingStatus) return;
    setCheckingStatus(true);
    try {
      const currentLatest = getLatestCoursePaymentRecord(userId, course.slug);
      if (currentLatest?.status === 'pending') {
        try {
          const autoRes = await fetch('/api/payments/auto-verify', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId,
              userEmail,
              userName,
              courseSlug: course.slug,
              courseTitle: course.title,
              orderRef,
              utrNumber: currentLatest.utrNumber,
              submittedAt: currentLatest.paidAt,
              finalAttempt,
            }),
          });
          if (autoRes.ok) {
            const autoData = (await autoRes.json()) as {
              verified?: boolean;
              declined?: boolean;
              reason?: string;
              source?: string | null;
              serviceRoleSaved?: boolean;
              record?: CoursePaymentRecord | null;
            };
            if (autoData.verified && autoData.record) {
              upsertLocalPaymentRecord(autoData.record);
              if (!autoData.serviceRoleSaved) {
                await syncPaymentToSupabase(supabase, autoData.record);
              }
              setPaymentRecord(autoData.record);
              setAllowResubmit(false);
              setAutoPollMessage(
                autoData.source === 'gmail_imap'
                  ? 'Automatically verified via official bank email!'
                  : 'Automatically verified via live bank SMS alert!'
              );
              router.refresh();
              return;
            }
            if (autoData.declined && autoData.record) {
              upsertLocalPaymentRecord(autoData.record);
              if (!autoData.serviceRoleSaved) {
                await syncPaymentToSupabase(supabase, autoData.record);
              }
              setPaymentRecord(autoData.record);
              setAllowResubmit(false);
              router.refresh();
              return;
            }
          }
        } catch {
          // Fall through to remote status check
        }
      }

      await hasRemotePaidForCourse(supabase, userId, course.slug);
      const latest = getLatestCoursePaymentRecord(userId, course.slug);
      setPaymentRecord(latest);
      if (latest?.status === 'verified') {
        setAllowResubmit(false);
      }
      router.refresh();
    } finally {
      setCheckingStatus(false);
    }
  }, [checkingStatus, course, orderRef, router, supabase, userEmail, userId, userName]);

  // Live background auto-polling every 6s (up to ~2 mins) without falsely rejecting delayed/silent bank SMS alerts
  useEffect(() => {
    if (!paymentRecord || paymentRecord.status !== 'pending' || allowResubmit) return;
    let attempts = 0;
    const interval = setInterval(() => {
      attempts += 1;
      void handleRefreshStatus(false);
      if (attempts >= 20) {
        clearInterval(interval);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, [paymentRecord, allowResubmit, handleRefreshStatus]);

  const handleSubmitUtr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!course || !userId || submitting) return;

    setUtrError(null);
    const upiValidation = validateCustomerUpiInput(customerUpiInput);
    if (!upiValidation.ok) {
      setUtrError(upiValidation.error);
      return;
    }

    const cleaned = utrInput.replace(/\s+/g, '');
    const utrValidation = validateUtrInput(cleaned);

    if (!utrValidation.ok) {
      setUtrError(utrValidation.error);
      return;
    }

    setSubmitting(true);
    try {
      let submittedRecord: CoursePaymentRecord | null = null;
      let serviceRoleSaved = false;

      try {
        const res = await fetch('/api/payments/submit', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId,
            userEmail,
            userName,
            courseSlug: course.slug,
            courseTitle: course.title,
            orderRef,
            utrNumber: utrValidation.cleanUtr,
            customerUpiId: upiValidation.cleanUpi,
          }),
        });
        const data = (await res.json()) as {
          ok?: boolean;
          error?: string;
          autoVerified?: boolean;
          verificationSource?: string | null;
          serviceRoleConfigured?: boolean;
          record?: CoursePaymentRecord;
        };

        if (!res.ok || !data.ok) {
          setUtrError(data.error || 'Could not validate UTR submission.');
          return;
        }
        if (data.record) {
          submittedRecord = data.record;
          serviceRoleSaved = Boolean(data.serviceRoleConfigured);
          if (data.autoVerified) {
            setAutoPollMessage(
              data.verificationSource === 'gmail_imap'
                ? 'Automatically verified via official bank email!'
                : 'Automatically verified via live bank SMS alert!'
            );
          }
        }
      } catch {
        // Fallback to local validation if API unreachable
      }

      if (!submittedRecord) {
        const localRes = submitCoursePayment({
          orderRef,
          userId,
          userEmail,
          userName,
          courseSlug: course.slug,
          courseTitle: course.title,
          amountInr: priceInr,
          upiId: UPI_MERCHANT_VPA,
          customerUpiId: upiValidation.cleanUpi,
          utrNumber: utrValidation.cleanUtr,
        });
        if (!localRes.ok) {
          setUtrError(localRes.error);
          return;
        }
        submittedRecord = localRes.record;
      } else {
        upsertLocalPaymentRecord(submittedRecord);
      }

      // Sync pending UTR receipt into user profile so Admin Panel sees it across devices (does NOT unlock course)
      if (!serviceRoleSaved || submittedRecord.status === 'pending') {
        await syncPaymentToSupabase(supabase, submittedRecord);
      }

      setPaymentRecord(submittedRecord);
      setAllowResubmit(false);
      setUtrInput('');
      setCustomerUpiInput('');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="animate-pulse flex flex-col items-center gap-3 text-muted">
          <QrCode className="h-10 w-10 text-primary animate-spin" />
          <span>Preparing secure UPI gateway...</span>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-heading text-2xl font-bold text-text">Course Not Found</h1>
        <Link href="/courses" className="text-primary font-bold text-sm hover:underline">
          &larr; Back to Course Catalog
        </Link>
      </div>
    );
  }

  if (priceInr <= 0) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-4 shadow-sm">
          <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
          <h1 className="font-heading text-2xl font-extrabold text-text">This Course Is Free!</h1>
          <p className="text-sm text-muted">
            <strong className="text-text">{course.title}</strong> requires no payment. You can enroll right away.
          </p>
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors"
          >
            Go to Course
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!userId) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-text">Sign In to Unlock Course</h1>
          <p className="text-sm text-muted leading-relaxed">
            Please sign in before paying <strong className="text-text">&#8377;{priceInr}</strong> via UPI so your{' '}
            <strong className="text-text">{course.title}</strong> verification and certificate unlock cleanly on your account.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors"
            >
              Sign In
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="px-6 py-3 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5"
            >
              Back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isAdminViewer) {
    const firstLessonSlug = course.modules?.[0]?.lessons?.[0]?.slug || 'course-overview';
    return (
      <div className="max-w-lg mx-auto px-4 py-20">
        <div className="bg-card border border-emerald-500/30 rounded-2xl p-8 text-center space-y-5 shadow-sm">
          <div className="h-14 w-14 mx-auto rounded-2xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <h1 className="font-heading text-2xl font-extrabold text-text">Admin All-Courses Access</h1>
          <p className="text-sm text-muted">
            Your administrator account has full complimentary access to <strong className="text-text">{course.title}</strong>.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href={`/read/${course.slug}/${firstLessonSlug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Open Course Reader
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5"
            >
              Course Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Verified & Admin-Signed Payment Receipt -> Course Unlocked
  if (paymentRecord?.status === 'verified' && paymentRecord.verificationSig) {
    const firstLessonSlug = course.modules?.[0]?.lessons?.[0]?.slug || 'course-overview';
    return (
      <div className="max-w-2xl mx-auto px-4 py-14 md:py-20">
        <div className="bg-card border border-emerald-500/30 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-lg">
          <div className="h-16 w-16 mx-auto rounded-full bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase tracking-wider">
              UPI Payment Verified
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
              {course.title} Unlocked!
            </h1>
            <p className="text-sm text-muted">
              {autoPollMessage ? `${autoPollMessage} ` : ''}Thank you, <strong className="text-text">{userName}</strong>. Your &#8377;{paymentRecord.amountInr} UTR has been verified and full course access is active.
            </p>
          </div>

          <div className="bg-background border border-border rounded-xl p-5 text-left space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Amount Paid</span>
              <span className="font-bold text-text">&#8377;{paymentRecord.amountInr}.00 INR</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">UPI Payee</span>
              <span className="font-mono font-semibold text-text">{paymentRecord.upiId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Verified 12-Digit UTR</span>
              <span className="font-mono font-bold text-primary">{paymentRecord.utrNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Verified On</span>
              <span className="font-medium text-text">
                {new Date(paymentRecord.paidAt).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              href={`/read/${course.slug}/${firstLessonSlug}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              Start Reading {course.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/courses/${course.slug}`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5 transition-colors"
            >
              Course Overview
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Submitted UTR Waiting for Admin Bank Verification -> Course Remains Locked!
  if (paymentRecord?.status === 'pending' && !allowResubmit) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14 md:py-20">
        <div className="bg-card border border-amber-500/35 rounded-2xl p-8 sm:p-10 text-center space-y-6 shadow-lg">
          <div className="h-16 w-16 mx-auto rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center">
            <Clock className="h-9 w-9" />
          </div>

          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 text-xs font-bold uppercase tracking-wider">
              <RefreshCw className="h-3 w-3 animate-spin" />
              Auto-Checking Bank Credit &bull; Pending Verification
            </span>
            <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-text">
              Waiting for Bank Confirmation
            </h1>
            <p className="text-sm text-muted max-w-lg mx-auto leading-relaxed">
              Your 12-digit UTR number has been submitted for{' '}
              <strong className="text-text">{course.title}</strong>. Virelith checks bank credit emails, live SMS alerts, and Admin passbook reconciliation for{' '}
              <span className="font-mono font-semibold text-text">{UPI_MERCHANT_VPA}</span> and unlocks automatically as soon as matched (staying safely locked if unverified).
            </p>
          </div>

          <div className="bg-background border border-border rounded-xl p-5 text-left space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Status</span>
              <span className="font-bold text-amber-600 uppercase">
                Locked &bull; Awaiting Auto/Admin Match
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Course</span>
              <span className="font-bold text-text">{course.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Submitted Amount</span>
              <span className="font-bold text-text">&#8377;{paymentRecord.amountInr}.00 INR</span>
            </div>
            {paymentRecord.customerUpiId && (
              <div className="flex justify-between">
                <span className="text-muted">Your Customer UPI ID</span>
                <span className="font-mono font-bold text-text">{paymentRecord.customerUpiId}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted">Submitted 12-Digit UTR</span>
              <span className="font-mono font-bold text-primary">{paymentRecord.utrNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Submitted On</span>
              <span className="font-medium text-text">
                {new Date(paymentRecord.paidAt).toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => void handleRefreshStatus()}
              disabled={checkingStatus}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`h-4 w-4 ${checkingStatus ? 'animate-spin' : ''}`} />
              {checkingStatus ? 'Checking Status...' : 'Check Verification Status'}
            </button>
            <button
              type="button"
              onClick={() => {
                setAllowResubmit(true);
                setUtrError(null);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-border text-sm font-semibold text-text hover:bg-black/5 transition-colors cursor-pointer"
            >
              Enter Different UTR
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-8">
      <Link
        href={`/courses/${course.slug}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {course.title}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Course Summary & Breakdown */}
        <div className="lg:col-span-5 bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Premium Course Checkout</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-2xl font-extrabold text-text">{course.title}</h1>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">{course.description}</p>
          </div>

          <div className="border-t border-b border-border py-4 space-y-3 text-xs text-muted">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>All {course.modules.length} Blockchain &amp; Solidity eBook Modules</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
              <span>Dedicated Visual Diagrams &amp; 6 Playground Challenges</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary shrink-0" />
              <span>20-Mark Final Exam + Verified PDF Certificate</span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted">
              <span>Course Access Fee</span>
              <span>&#8377;{priceInr}.00</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Platform Convenience Fee</span>
              <span className="text-emerald-600 font-semibold">&#8377;0.00 (Free)</span>
            </div>
            <div className="border-t border-border pt-3 flex justify-between items-center font-heading font-extrabold text-lg text-text">
              <span>Total Payable</span>
              <span className="text-primary inline-flex items-center">
                <IndianRupee className="h-4 w-4" />
                {priceInr}.00
              </span>
            </div>
          </div>

          <div className="bg-background border border-border rounded-xl p-4 flex items-start gap-3 text-xs text-muted">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              Direct UPI payment to <strong className="text-text">{UPI_MERCHANT_NAME}</strong>. Enter your real 12-digit UTR after paying &mdash; Virelith verifies it automatically against bank credit alerts.
            </span>
          </div>
        </div>

        {/* Right: Interactive UPI Gateway QR + UTR Verification */}
        <div className="lg:col-span-7 bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <h2 className="font-heading text-xl font-extrabold text-text flex items-center gap-2">
                <QrCode className="h-5 w-5 text-primary" />
                Pay &#8377;{priceInr} via UPI
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Supports Google Pay, PhonePe, Paytm, BHIM &amp; all Indian bank UPI apps
              </p>
            </div>
          </div>

          {/* QR Code & Payee Details */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center bg-background border border-border rounded-2xl p-5">
            <div className="sm:col-span-5 flex flex-col items-center">
              {qrDataUrl ? (
                <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt={`UPI QR Code for ₹${priceInr}`}
                    className="w-44 h-44 block"
                  />
                </div>
              ) : (
                <div className="w-44 h-44 bg-card rounded-2xl border border-border flex items-center justify-center text-xs text-muted">
                  Loading QR...
                </div>
              )}
              <span className="text-[11px] font-bold text-primary mt-2 uppercase tracking-wider">
                Scan to Pay &#8377;{priceInr}.00
              </span>
            </div>

            <div className="sm:col-span-7 space-y-4">
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted">
                  Official UPI ID
                </span>
                <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3.5 py-2.5">
                  <span className="font-mono text-sm font-bold text-text flex-1 truncate">
                    {UPI_MERCHANT_VPA}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyUpi()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-card border border-border rounded-xl p-3">
                  <span className="text-muted block">Amount</span>
                  <span className="font-bold text-text text-sm">&#8377;{priceInr}.00 INR</span>
                </div>
                <div className="bg-card border border-border rounded-xl p-3 min-w-0">
                  <span className="text-muted block">Ref ID</span>
                  <span className="font-mono font-bold text-text text-xs break-all">{orderRef}</span>
                </div>
              </div>

              {upiUri && (
                <a
                  href={upiUri}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow transition-colors"
                >
                  <Smartphone className="h-4 w-4" />
                  Pay &#8377;{priceInr} in UPI App (GPay / PhonePe / Paytm)
                </a>
              )}
            </div>
          </div>

          {/* 3-Step Verification Form */}
          <form onSubmit={(e) => void handleSubmitUtr(e)} className="space-y-4">
            <div className="space-y-1">
              <label htmlFor="customer-upi-input" className="block text-sm font-bold text-text">
                Step 2: Enter Your Customer UPI ID &amp; 12-Digit UTR Reference
              </label>
              <p className="text-xs text-muted">
                After paying &#8377;{priceInr} to <strong className="text-text">{UPI_MERCHANT_VPA}</strong>, enter the UPI ID you paid from and the exact 12-digit UTR from your UPI receipt.
              </p>
            </div>

            {utrError && (
              <div className="p-3.5 rounded-xl bg-danger/10 border border-danger/25 text-xs font-semibold text-danger flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{utrError}</span>
              </div>
            )}

            <div className="space-y-3">
              <div>
                <label htmlFor="customer-upi-input" className="block text-xs font-bold text-muted uppercase tracking-wider mb-1">
                  Your Customer UPI ID (Used to Pay)
                </label>
                <input
                  id="customer-upi-input"
                  type="text"
                  placeholder="e.g. yourname@okaxis or 9876543210@ybl"
                  value={customerUpiInput}
                  onChange={(e) => {
                    setUtrError(null);
                    setCustomerUpiInput(e.target.value.replace(/\s+/g, ''));
                  }}
                  required
                  className="w-full px-4 py-3 bg-background border border-border rounded-xl font-mono text-sm text-text focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="utr-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  placeholder="e.g. 634519820417 (12 digits)"
                  value={utrInput}
                  onChange={(e) => {
                    setUtrError(null);
                    setUtrInput(e.target.value.replace(/[^\d]/g, '').slice(0, 12));
                  }}
                  required
                  className="flex-1 px-4 py-3 bg-background border border-border rounded-xl font-mono text-sm text-text focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting ? 'Submitting UTR...' : 'Submit UTR for Verification'}
                </button>
              </div>
            </div>

            {allowResubmit && paymentRecord?.status === 'pending' && (
              <button
                type="button"
                onClick={() => setAllowResubmit(false)}
                className="text-xs font-semibold text-muted hover:text-text underline cursor-pointer"
              >
                Back to pending verification status ({paymentRecord.utrNumber})
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
