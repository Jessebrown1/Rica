import { useEffect, useState } from 'react';
import { BRAND } from '../data/site';

const KEY = 'ricas-splash-seen';
const DURATION = 3000; // ms the splash stays up

const alreadySeen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
};

/** Short branded loading screen, shown once per visit. */
export default function SplashScreen() {
  const [stage, setStage] = useState(() => (alreadySeen() ? 'gone' : 'show'));

  useEffect(() => {
    if (stage !== 'show') return;
    try {
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    document.body.classList.add('no-scroll');
    const t1 = setTimeout(() => setStage('leave'), DURATION);
    const t2 = setTimeout(() => {
      setStage('gone');
      document.body.classList.remove('no-scroll');
    }, DURATION + 800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.classList.remove('no-scroll');
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (stage === 'gone') return null;

  return (
    <div className={`splash ${stage === 'leave' ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="splash__glow" />
      <div className="splash__content">
        <span className="splash__script">Rica&rsquo;s</span>
        <span className="splash__caps">Collections</span>
        <span className="splash__tag">{BRAND.tagline}</span>
        <span className="splash__bar">
          <i />
        </span>
      </div>
    </div>
  );
}
