import { useEffect, useState } from 'react';
import { Download, Share, PlusSquare, Smartphone } from 'lucide-react';
import { canPromptInstall, isIOS, isStandalone, promptInstall, subscribeInstall } from '../utils/pwa';

/**
 * "Install the app" card.
 * - Android / desktop Chrome & Edge: opens the native install prompt.
 * - iPhone / iPad: shows the Share → Add to Home Screen steps.
 * - Hidden when already running as an installed app.
 */
export default function InstallAppButton({
  className = '',
  style,
  title = 'Get the Rica\u2019s app',
  subtitle = 'Add to your home screen — free, no app store',
}) {
  const [, force] = useState(0);
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => subscribeInstall(() => force((n) => n + 1)), []);

  if (isStandalone()) return null;

  const native = canPromptInstall();
  const ios = isIOS();

  const onClick = async () => {
    if (native) await promptInstall();
    else setShowHelp((s) => !s);
  };

  return (
    <div className={`install ${className}`} style={style}>
      <button className="install__btn" onClick={onClick}>
        <span className="install__icon">
          <Smartphone size={20} />
        </span>
        <span className="install__text">
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </span>
        <Download size={18} className="install__arrow" />
      </button>

      {showHelp && (
        <div className="install__help">
          {ios ? (
            <ol>
              <li>
                Tap <Share size={15} /> <strong>Share</strong> at the bottom of Safari
              </li>
              <li>
                Choose <PlusSquare size={15} /> <strong>Add to Home Screen</strong>
              </li>
              <li>
                Tap <strong>Add</strong> — Rica&rsquo;s appears like an app
              </li>
            </ol>
          ) : (
            <ol>
              <li>
                Open your browser menu (<strong>⋮</strong> or <strong>⋯</strong>)
              </li>
              <li>
                Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>
              </li>
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
