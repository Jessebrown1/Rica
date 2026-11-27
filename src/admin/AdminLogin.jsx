import { useState } from 'react';
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Loader2, ShieldCheck,
  ShoppingBag, ImagePlus, Trophy, AlertTriangle, KeyRound, MailCheck,
} from 'lucide-react';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import InstallAppButton from '../components/InstallAppButton';

const FEATURES = [
  { icon: ShoppingBag, title: 'Track every order', text: 'WhatsApp checkouts land here, ready to confirm.' },
  { icon: ImagePlus, title: 'Upload products', text: 'Snap a photo, set a price — it’s live in the shop.' },
  { icon: Trophy, title: 'Know your best sellers', text: 'See what customers buy most, week by week.' },
];

export default function AdminLogin({ db, onSignedIn }) {
  const isPin = db.authKind === 'pin';
  const [pin, setPin] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(0);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState('signin'); // 'signin' | 'forgot' | 'sent'

  const submit = async (e) => {
    e.preventDefault();
    if (isPin ? !pin : !email || !password) {
      setError(isPin ? 'Enter your PIN.' : 'Enter your email and password.');
      setShake((n) => n + 1);
      return;
    }
    setBusy(true);
    setError('');
    try {
      const session = await db.signIn(isPin ? { pin } : { email: email.trim().toLowerCase(), password });
      onSignedIn(session);
    } catch (err) {
      const msg = err.message || 'Could not sign in';
      setError(/invalid login|invalid credentials/i.test(msg) ? 'That email and password don’t match. Please try again.' : msg);
      setShake((n) => n + 1);
      setBusy(false);
    }
  };

  const sendReset = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter the email you sign in with.');
      setShake((n) => n + 1);
      return;
    }
    setBusy(true);
    setError('');
    try {
      await db.requestPasswordReset(email.trim().toLowerCase());
      setMode('sent');
    } catch (err) {
      setError(
        /rate limit|too many/i.test(err.message)
          ? 'Too many reset emails were sent. Please wait an hour and try again.'
          : err.message || 'Could not send the reset email'
      );
      setShake((n) => n + 1);
    } finally {
      setBusy(false);
    }
  };

  const onKey = (e) => setCaps(e.getModifierState?.('CapsLock') || false);

  if (mode !== 'signin') {
    return (
      <LoginShell>
        <form className="lg__card" onSubmit={sendReset} noValidate>
          <div className={shake ? (shake % 2 ? 'lg__shake' : 'lg__shake lg__shake--alt') : ''}>
            {mode === 'sent' ? (
              <>
                <div className="lg__badge lg__badge--ok">
                  <MailCheck size={22} />
                </div>
                <h2 className="lg__title">Check your email</h2>
                <p className="lg__sub">
                  If <strong>{email.trim().toLowerCase()}</strong> is an owner login, a reset link is on its way. Open
                  it on this device to choose a new password.
                </p>
                <p className="lg__note">Can’t find it? Check your spam or promotions folder.</p>
              </>
            ) : (
              <>
                <div className="lg__badge">
                  <KeyRound size={22} />
                </div>
                <h2 className="lg__title">Reset password</h2>
                <p className="lg__sub">Enter your owner email and we’ll send you a link to choose a new password.</p>
                <Field icon={Mail} label="Email">
                  <input
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoFocus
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
                      <Loader2 size={18} className="spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send reset link <ArrowRight size={18} className="lg__arrow" />
                    </>
                  )}
                </button>
              </>
            )}
            <button
              type="button"
              className="lg__textbtn"
              onClick={() => {
                setMode('signin');
                setError('');
              }}
            >
              <ArrowLeft size={15} /> Back to sign in
            </button>
          </div>
        </form>
      </LoginShell>
    );
  }

  return (
    <LoginShell>
      <form className="lg__card" onSubmit={submit} noValidate>
        <div className={shake ? (shake % 2 ? 'lg__shake' : 'lg__shake lg__shake--alt') : ''}>
          <div className="lg__badge">
            <ShieldCheck size={22} />
          </div>
          <h2 className="lg__title">Welcome back</h2>
          <p className="lg__sub">Sign in to manage products, orders and sales.</p>

          {isPin ? (
            <Field icon={KeyRound} label="PIN">
              <input
                type={show ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="current-password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="Enter your PIN"
                autoFocus
              />
              <Reveal show={show} setShow={setShow} />
            </Field>
          ) : (
            <>
              <Field icon={Mail} label="Email">
                <input
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoFocus
                />
              </Field>
              <Field icon={Lock} label="Password">
                <input
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyUp={onKey}
                  onKeyDown={onKey}
                  placeholder="Your password"
                />
                <Reveal show={show} setShow={setShow} />
              </Field>
            </>
          )}

          {!isPin && db.canResetPassword && (
            <button
              type="button"
              className="lg__forgot"
              onClick={() => {
                setMode('forgot');
                setError('');
              }}
            >
              Forgot password?
            </button>
          )}

          {caps && !error && (
            <p className="lg__hint">
              <AlertTriangle size={14} /> Caps Lock is on
            </p>
          )}
          {error && (
            <p className="lg__error" role="alert">
              <AlertTriangle size={15} /> {error}
            </p>
          )}

          <button className="lg__submit" disabled={busy}>
            {busy ? (
              <>
                <Loader2 size={18} className="spin" /> Signing in…
              </>
            ) : (
              <>
                Sign in <ArrowRight size={18} className="lg__arrow" />
              </>
            )}
          </button>

          <div className="lg__divider">
            <span>or</span>
          </div>
          <InstallAppButton
            className="lg__install"
            title="Install Rica’s Admin"
            subtitle="Manage the shop from your home screen"
          />

          <p className="lg__secure">
            <Lock size={12} />
            {isPin ? 'Demo mode · saved on this device only' : 'Private owner access · secured sign-in'}
          </p>
        </div>
      </form>
    </LoginShell>
  );
}

/** Shared background + brand story for the sign-in screens. */
export function LoginShell({ children }) {
  return (
    <div className="lg">
      <div className="lg__bg" aria-hidden="true" />
      <div className="lg__tint" aria-hidden="true" />

      <div className="lg__topbar">
        <a className="lg__back" href="/">
          <ArrowLeft size={16} /> Back to shop
        </a>
        <ThemeToggle />
      </div>

      <section className="lg__story">
        <Logo variant="light" onClick={(e) => e.preventDefault()} />
        <p className="lg__kicker">Owner dashboard</p>
        <h1 className="lg__headline">
          Your shop,
          <br />
          <em>beautifully</em> managed.
        </h1>
        <ul className="lg__features">
          {FEATURES.map(({ icon: Icon, title, text }, i) => (
            <li key={title} style={{ '--i': i }}>
              <span className="lg__fi">
                <Icon size={18} />
              </span>
              <div>
                <strong>{title}</strong>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="lg__copy">© {new Date().getFullYear()} Rica&rsquo;s Collections</p>
      </section>

      {children}
    </div>
  );
}

export function Field({ icon: Icon, label, children }) {
  return (
    <label className="lg__field">
      <span className="lg__label">{label}</span>
      <span className="lg__control">
        <Icon size={17} className="lg__icon" />
        {children}
      </span>
    </label>
  );
}

export function Reveal({ show, setShow }) {
  return (
    <button
      type="button"
      className="lg__eye"
      onClick={() => setShow((s) => !s)}
      aria-label={show ? 'Hide password' : 'Show password'}
    >
      {show ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  );
}
