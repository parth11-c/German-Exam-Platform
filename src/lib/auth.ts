import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { getDb, hashPassword, mapUserRow, verifyPassword } from '@/lib/db';
import type { SafeUser } from '@/types/exam';

const SESSION_COOKIE = 'telc_session';
const SESSION_TTL_DAYS = 14;

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

export async function createUserSession(userId: string): Promise<string> {
  const db = getDb();
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(rawToken);
  const id = `sess-${crypto.randomUUID()}`;
  const now = new Date();
  const expires = new Date(now.getTime() + SESSION_TTL_DAYS * 86400 * 1000);

  db.prepare(
    'INSERT INTO sessions (id, user_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(id, userId, tokenHash, expires.toISOString(), now.toISOString());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, rawToken, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    expires,
    secure: process.env.FORCE_SECURE_COOKIE === '1',
  });

  return rawToken;
}

export async function destroyCurrentSession(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE)?.value;
  if (rawToken) {
    const db = getDb();
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(rawToken));
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE)?.value;
  if (!rawToken) return null;

  const db = getDb();
  const tokenHash = hashToken(rawToken);
  const row = db
    .prepare(
      `SELECT u.*
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ?
         AND datetime(s.expires_at) > datetime('now')
       LIMIT 1`
    )
    .get(tokenHash) as Record<string, unknown> | undefined;

  if (!row) {
    db.prepare(
      "DELETE FROM sessions WHERE token_hash = ? AND datetime(expires_at) <= datetime('now')"
    ).run(tokenHash);
    return null;
  }

  return mapUserRow(row);
}

export function authenticateUser(email: string, password: string): SafeUser | null {
  const db = getDb();
  const row = db
    .prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?) LIMIT 1')
    .get(email.trim()) as Record<string, unknown> | undefined;

  if (!row) return null;
  if (!verifyPassword(password, String(row.password_hash))) return null;
  return mapUserRow(row);
}

export function registerCandidateUser(
  name: string,
  email: string,
  password: string
): { user?: SafeUser; error?: string } {
  const db = getDb();
  const existing = db
    .prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(?)')
    .get(email.trim());

  if (existing) {
    return { error: 'Diese E-Mail-Adresse ist bereits registriert.' };
  }

  const id = `user-${crypto.randomUUID().slice(0, 12)}`;
  const numSuffix = Math.floor(1000 + Math.random() * 9000);
  const candidateNumber = `DE-B1-${new Date().getFullYear()}-${numSuffix}`;
  const now = new Date().toISOString();

  db.prepare(
    'INSERT INTO users (id, email, name, candidate_number, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(
    id,
    email.trim().toLowerCase(),
    name.trim(),
    candidateNumber,
    hashPassword(password),
    'candidate',
    now
  );

  const row = db
    .prepare('SELECT * FROM users WHERE id = ?')
    .get(id) as Record<string, unknown>;
  return { user: mapUserRow(row) };
}
