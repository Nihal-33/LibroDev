export const AUTHORIZED_BANK_EMAIL_DOMAINS = [
  'bank.in',
  'hdfcbank.net',
  'hdfcbank.com',
  'icicibank.com',
  'sbi.co.in',
  'onlinesbi.sbi',
  'axisbank.com',
  'kotak.com',
  'indusind.com',
  'yesbank.in',
  'idfcfirstbank.com',
  'federalbank.co.in',
  'rblbank.com',
  'bankofbaroda.co.in',
  'canarabank.com',
  'unionbankofindia.co.in',
  'paytmbank.com',
  'phonepe.com',
  'google.com',
];

export interface ParsedBankCreditAlert {
  amountInr: number;
  utrNumber: string | null;
  senderVpa?: string;
  observedAt: string;
  isAuthorizedBankDomain: boolean;
  rawSnippet: string;
}

/**
 * Validates that an email From header belongs to an official bank or UPI provider domain,
 * blocking spoofed personal emails (@gmail.com, @yahoo.com, etc.).
 */
export function isAuthorizedBankEmailSender(sender?: string | null): boolean {
  if (!sender || typeof sender !== 'string') return false;
  const angleMatch = sender.match(/<([^>]+)>/);
  const cleanEmail = (angleMatch ? angleMatch[1] : sender).trim().toLowerCase();
  const domain = cleanEmail.includes('@') ? cleanEmail.split('@')[1] : cleanEmail;
  if (!domain) return false;

  return AUTHORIZED_BANK_EMAIL_DOMAINS.some(
    (allowed) => domain === allowed || domain.endsWith(`.${allowed}`)
  );
}

/**
 * Extracts credited monetary amount (INR) from Indian bank SMS / email / UPI app text.
 */
export function extractCreditAmountInr(text: string): number | null {
  if (!text || typeof text !== 'string') return null;

  // Pattern 1: Prefix (Rs. 50.00, INR 50, ₹50.00)
  const prefixMatch = text.match(/(?:rs\.?|inr|₹)\s*([\d,]+(?:\.\d{1,2})?)/i);
  if (prefixMatch?.[1]) {
    const val = Number(prefixMatch[1].replace(/,/g, ''));
    if (Number.isFinite(val) && val > 0) return val;
  }

  // Pattern 2: Suffix (50.00 Rs, 50 INR)
  const suffixMatch = text.match(/([\d,]+(?:\.\d{1,2})?)\s*(?:rs\.?|inr|₹)/i);
  if (suffixMatch?.[1]) {
    const val = Number(suffixMatch[1].replace(/,/g, ''));
    if (Number.isFinite(val) && val > 0) return val;
  }

  // Pattern 3: Near credit keywords
  const creditProx = text.match(
    /(?:credited|received|deposit(?:ed)?|payment|upi\/cr)[\s\w:]*?([\d,]+(?:\.\d{1,2})?)/i
  );
  if (creditProx?.[1]) {
    const val = Number(creditProx[1].replace(/,/g, ''));
    if (Number.isFinite(val) && val > 0 && val < 10_000_000) return val;
  }

  return null;
}

/**
 * Extracts a 12-digit UPI UTR / RRN reference from Indian bank SMS or email text.
 */
export function extractUtrNumber(text: string): string | null {
  if (!text || typeof text !== 'string') return null;

  const explicitMatch = text.match(
    /(?:utr(?:\s*no\.?)?|ref(?:\s*no\.?|\s*num)?|txn(?:\s*id)?|rrn(?:\s*no\.?)?|upi\s*ref(?:erence)?|upi\/cr)[:\s#/=-]+(\d{12})\b/i
  );
  if (explicitMatch?.[1]) {
    return explicitMatch[1];
  }

  const standalone12 = text.match(/\b(\d{12})\b/);
  return standalone12?.[1] || null;
}

/**
 * Parses an incoming bank SMS, push notification, or bank email alert.
 * Returns null if the message is not a credit alert or lacks a valid positive amount.
 */
export function parseBankCreditAlert(input: {
  subject?: string;
  body?: string;
  from?: string;
  receivedAt?: string | Date;
}): ParsedBankCreditAlert | null {
  const combined = `${input.subject || ''} ${input.body || ''}`.trim();
  if (!combined) return null;

  const hasCreditKeyword = /(credited|received|deposited|payment\s+received|upi\/cr|added\s+to\s+your\s+a\/c)/i.test(
    combined
  );
  if (!hasCreditKeyword) return null;

  // Reject pure debit alerts
  const hasDebitOnly =
    /(debited|withdrawn|spent|sent\s+rs|paid\s+rs)/i.test(combined) &&
    !/(credited|received|deposited)/i.test(combined);
  if (hasDebitOnly) return null;

  const amountInr = extractCreditAmountInr(combined);
  if (!amountInr) return null;

  const utrNumber = extractUtrNumber(combined);
  const vpaMatch = combined.match(
    /(?:from|by)\s+([a-zA-Z0-9.\-_]{2,100}@[a-zA-Z0-9.\-_]{2,64})/i
  );

  let observedAt = new Date().toISOString();
  if (input.receivedAt) {
    const dt = new Date(input.receivedAt);
    if (!Number.isNaN(dt.getTime())) {
      observedAt = dt.toISOString();
    }
  }

  return {
    amountInr,
    utrNumber,
    senderVpa: vpaMatch?.[1]?.replace(/[.,;]+$/, ''),
    observedAt,
    isAuthorizedBankDomain: isAuthorizedBankEmailSender(input.from),
    rawSnippet: combined.replace(/\s+/g, ' ').slice(0, 260),
  };
}

export interface ParsedStatementCredit {
  utrNumber: string;
  amountInr: number;
  rawLine: string;
}

/**
 * Parses pasted/uploaded bank passbook CSV or text lines (HDFC, SBI, ICICI, Axis,
 * PhonePe/GPay merchant history) and extracts every 12-digit UTR credit line.
 */
export function parseStatementCredits(rawText: string): ParsedStatementCredit[] {
  if (!rawText || typeof rawText !== 'string') return [];

  const results = new Map<string, ParsedStatementCredit>();
  const lines = rawText.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Find all 12-digit UTR candidates on the line
    const utrMatches = line.match(/\b\d{12}\b/g);
    if (!utrMatches || utrMatches.length === 0) continue;

    // Skip lines that explicitly mark a debit without credit
    const looksLikeDebit =
      /\b(dr|debit|debited|withdrawn|withdrawal)\b/i.test(line) &&
      !/\b(cr|credit|credited|received|deposit)\b/i.test(line);
    if (looksLikeDebit) continue;

    // Extract INR amount from currency tokens or numeric columns (avoid treating the 12-digit UTR itself as amount)
    const lineWithoutUtrs = line.replace(/\b\d{12}\b/g, ' ');
    let amountInr = extractCreditAmountInr(lineWithoutUtrs);

    if (!amountInr) {
      // CSV numeric columns (e.g. `50`, `50.00`, `1,050.00`)
      const cols = lineWithoutUtrs.split(/[,;\t|]/);
      for (const col of cols) {
        const cleaned = col.replace(/[₹"'\s,]/g, '');
        if (/^\d{1,6}(?:\.\d{1,2})?$/.test(cleaned)) {
          const val = Number(cleaned);
          if (val > 0 && val < 1_000_000) {
            amountInr = val;
            break;
          }
        }
      }
    }

    if (!amountInr || amountInr <= 0) continue;

    for (const utr of utrMatches) {
      if (!results.has(utr)) {
        results.set(utr, {
          utrNumber: utr,
          amountInr,
          rawLine: line.slice(0, 200),
        });
      }
    }
  }

  return Array.from(results.values());
}
