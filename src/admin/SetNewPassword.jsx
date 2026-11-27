import { useState } from 'react';
import { Lock, KeyRound, ArrowRight, Loader2, AlertTriangle, Check } from 'lucide-react';
import { LoginShell, Field, Reveal } from './AdminLogin';

/** 0–4 rough strength score: length, mixed case, numbers, symbols. */
const strength = (pw) => {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 4);
};
const LABELS = ['Too short', 'Weak', 'Okay', 'Good', 'Strong'];

/** Shown after the owner opens a password-reset email link. */
export default function SetNewPassword({ db, onDone }) {
  const [pw, setPw] = useState('');
  const [confirm, setConfirm] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(0);
  const [busy, setBusy] = useState(false);
  const score = pw ? strength(pw) : 0;

  const submit = async (e) => {
    e.preventDefault();
    const fail = (msg) => {
      setError(msg);
      setShake((n) => n + 1);
    };
    if (pw.length < 8) return fail('Use at least 8 characters.');
    if (pw !== confirm) return fail('The two passwords don’t match.');
    setBusy(true);
    setError('');
    try {
      const session = await db.updatePassword(pw);
      onDone(session);
    } catch (err) {
      fail(
        /session|expired|invalid/i.test(err.message)
          ? 'This reset link has expired. Go back to sign in and request a new one.'
          : err.message
      );
      setBusy(false);
    }
  };

  return (
    <LoginShell>
      <form className="lg__card" onSubmit={submit} noValidate>
        <div className={shake ? (shake % 2 ? 'lg__shake' : 'lg__shake lg__shake--alt') : ''}>
          <div className="lg__badge">
            <KeyRound size={22} />
          </div>
          <h2 className="lg__title">Choose a new password</h2>
          <p className="lg__sub">You’ll use it to sign in to the owner dashboard from now on.</p>

          <Field icon={Lock} label="New password">
            <input
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="At least 8 characters"
              autoFocus
            />
            <Reveal show={show} setShow={setShow} />
          </Field>
          {pw && (
            <div className={`lg__strength s${score}`} aria-live="polite">
              <span className="lg__strength-bar">
                <i />
                <i />
                <i />
                <i />
              </span>
              {LABELS[score]}
            </div>
          )}

          <Field icon={Check} label="Confirm new password">
            <input
              type={show ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Type it again"
            />
          </Field>

          {error && (
            <p className="lg__error" role="alert">
              <AlertTriangle size={15} /> {error}
            </p>
          )}

          <button className="lg__submit" disabled={busy}>
            {busy ? (
              <>
                <Loader2 size={18} className="spin" /> Saving…
              </>
            ) : (
              <>
                Save and sign in <ArrowRight size={18} className="lg__arrow" />
              </>
            )}
          </button>
        </div>
      </form>
    </LoginShell>
  );
}
