import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/** variant: 'circle' (header button) | 'switch' (row toggle for menus) */
export default function ThemeToggle({ variant = 'circle', className = '' }) {
  const { isDark, toggleTheme } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  if (variant === 'switch') {
    return (
      <button
        role="switch"
        aria-checked={isDark}
        aria-label={label}
        className={`theme-switch ${isDark ? 'is-dark' : ''} ${className}`}
        onClick={toggleTheme}
      >
        <span className="theme-switch__knob">{isDark ? <Moon size={14} /> : <Sun size={14} />}</span>
      </button>
    );
  }

  return (
    <button
      className={`circle-btn circle-btn--white theme-btn ${isDark ? 'is-dark' : ''} ${className}`}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <Sun size={20} className="theme-btn__sun" />
      <Moon size={19} className="theme-btn__moon" />
    </button>
  );
}
