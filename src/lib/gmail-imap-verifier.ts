import tls from 'node:tls';
import {
  ParsedBankCreditAlert,
  parseBankCreditAlert,
} from './bank-alert-parser';

export interface GmailVerifierConfig {
  configured: boolean;
  user?: string;
  host: string;
  port: number;
}

export function getGmailVerifierConfig(): GmailVerifierConfig {
  const user = process.env.BANK_GMAIL_USER?.trim();
  const pass = process.env.BANK_GMAIL_APP_PASSWORD?.trim();
  const host = process.env.BANK_IMAP_HOST?.trim() || 'imap.gmail.com';
  const port = Number(process.env.BANK_IMAP_PORT || 993);

  return {
    configured: Boolean(user && pass),
    user: user || undefined,
    host,
    port: Number.isFinite(port) && port > 0 ? port : 993,
  };
}

function escapeImapString(val: string): string {
  return `"${val.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

function decodeMimeText(raw: string): string {
  // Decode any base64 MIME segments if present
  let expanded = raw.replace(
    /Content-Transfer-Encoding:\s*base64[\s\S]*?\r?\n\r?\n([A-Za-z0-9+/=\r\n]{24,}?)(?=\r?\n--|\r?\n\))/gi,
    (_, b64) => {
      try {
        return `\n${Buffer.from(b64.replace(/\s+/g, ''), 'base64').toString('utf8')}\n`;
      } catch {
        return '';
      }
    }
  );
  // Decode quoted-printable soft line breaks and hex escapes
  expanded = expanded.replace(/=\r?\n/g, '');
  expanded = expanded.replace(/=([0-9A-Fa-f]{2})/g, (_, hex) => {
    try {
      return String.fromCharCode(parseInt(hex, 16));
    } catch {
      return '';
    }
  });
  return expanded.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function formatImapSinceDate(daysAgo: number): string {
  const dt = new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000);
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${dt.getUTCDate()}-${months[dt.getUTCMonth()]}-${dt.getUTCFullYear()}`;
}

class SimpleImapClient {
  private socket: tls.TLSSocket | null = null;
  private buffer = '';
  private tagCounter = 1;

  async connect(host: string, port: number, timeoutMs = 6000): Promise<void> {
    await new Promise<void>((resolve, reject) => {
      const sock = tls.connect({ host, port, rejectUnauthorized: true }, () => {
        sock.setTimeout(timeoutMs);
        resolve();
      });
      this.socket = sock;
      sock.on('error', reject);
      sock.on('timeout', () => reject(new Error('IMAP socket timeout')));
    });

    // Wait for server greeting (* OK ...)
    await this.readUntilLine((line) => /^\* (OK|PREAUTH)/i.test(line));
  }

  private readUntilLine(predicate: (line: string) => boolean, timeoutMs = 6000): Promise<string> {
    return new Promise((resolve, reject) => {
      const sock = this.socket;
      if (!sock) return reject(new Error('Not connected'));

      const fullCollected: string[] = [];
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error('IMAP response timeout'));
      }, timeoutMs);

      const onData = (chunk: Buffer) => {
        this.buffer += chunk.toString('utf8');
        while (true) {
          const idx = this.buffer.indexOf('\r\n');
          if (idx === -1) break;
          const line = this.buffer.slice(0, idx);
          this.buffer = this.buffer.slice(idx + 2);
          fullCollected.push(line);
          if (predicate(line)) {
            cleanup();
            resolve(fullCollected.join('\n'));
            return;
          }
        }
      };

      const onError = (err: Error) => {
        cleanup();
        reject(err);
      };

      const cleanup = () => {
        clearTimeout(timer);
        sock.off('data', onData);
        sock.off('error', onError);
      };

      sock.on('data', onData);
      sock.on('error', onError);
    });
  }

  async command(cmd: string): Promise<string> {
    if (!this.socket) throw new Error('IMAP not connected');
    const tag = `A${String(this.tagCounter++).padStart(4, '0')}`;
    this.socket.write(`${tag} ${cmd}\r\n`);
    const resp = await this.readUntilLine((line) => line.startsWith(`${tag} `));
    const statusLine = resp.split('\n').pop() || '';
    if (!new RegExp(`^${tag}\\s+OK`, 'i').test(statusLine)) {
      throw new Error(`IMAP command failed: ${statusLine}`);
    }
    return resp;
  }

  close(): void {
    try {
      this.socket?.end();
      this.socket?.destroy();
    } catch {
      // Ignore close error
    }
    this.socket = null;
  }
}

/**
 * Queries Gmail IMAP (read-only) for recent official bank emails matching
 * the submitted 12-digit UTR number and minimum INR amount.
 */
export async function findMatchingBankEmailInGmail(params: {
  utrNumber: string;
  minAmountInr: number;
}): Promise<{ matched: boolean; alert?: ParsedBankCreditAlert; error?: string }> {
  const cfg = getGmailVerifierConfig();
  const pass = process.env.BANK_GMAIL_APP_PASSWORD?.trim();
  if (!cfg.configured || !cfg.user || !pass) {
    return { matched: false };
  }

  const client = new SimpleImapClient();
  try {
    await client.connect(cfg.host, cfg.port, 5500);
    await client.command(`LOGIN ${escapeImapString(cfg.user)} ${escapeImapString(pass)}`);
    await client.command('EXAMINE INBOX');

    const sinceStr = formatImapSinceDate(3);
    const searchResp = await client.command(
      `SEARCH SINCE ${sinceStr} TEXT ${escapeImapString(params.utrNumber)}`
    );

    const searchLine = searchResp
      .split('\n')
      .find((l) => l.startsWith('* SEARCH'));
    const msgIds = searchLine
      ? searchLine
          .replace('* SEARCH', '')
          .trim()
          .split(/\s+/)
          .filter((id) => /^\d+$/.test(id))
          .slice(-5)
      : [];

    for (const id of msgIds.reverse()) {
      const fetchResp = await client.command(
        `FETCH ${id} (BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE)] BODY.PEEK[TEXT])`
      );
      const fromMatch = fetchResp.match(/^From:\s*(.+)$/im);
      const subjectMatch = fetchResp.match(/^Subject:\s*(.+)$/im);
      const dateMatch = fetchResp.match(/^Date:\s*(.+)$/im);

      const parsed = parseBankCreditAlert({
        from: fromMatch?.[1] || '',
        subject: subjectMatch?.[1] || '',
        body: decodeMimeText(fetchResp),
        receivedAt: dateMatch?.[1],
      });

      if (
        parsed &&
        parsed.isAuthorizedBankDomain &&
        parsed.utrNumber === params.utrNumber &&
        parsed.amountInr >= params.minAmountInr
      ) {
        await client.command('LOGOUT').catch(() => undefined);
        client.close();
        return { matched: true, alert: parsed };
      }
    }

    await client.command('LOGOUT').catch(() => undefined);
    client.close();
    return { matched: false };
  } catch (err) {
    client.close();
    return {
      matched: false,
      error: err instanceof Error ? err.message : 'IMAP lookup error',
    };
  }
}
