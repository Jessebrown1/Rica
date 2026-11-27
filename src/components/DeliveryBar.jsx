import { useCallback, useEffect, useRef, useState } from 'react';
import { Truck, ChevronRight, X } from 'lucide-react';
import { DELIVERY } from '../data/site';
import { nextDeliveryLabel } from '../utils/delivery';

const CLOSED_KEY = 'ricas-delivery-bar-closed';
const SHOW_MS = 12000; // how long the bar stays each time
const AWAY_MS = 45000; // how long it's gone before the truck brings it back
const DRIVE_MS = 1500; // drive-off animation (matches CSS)
const COLLAPSE_MS = 550; // fold away / unfold (matches CSS)
const ARRIVE_MS = 2000; // truck arrival + words unloading (matches CSS)

const closedThisVisit = () => {
  try {
    return sessionStorage.getItem(CLOSED_KEY) === '1';
  } catch {
    return false;
  }
};

/**
 * "Deliveries are made only on Saturdays" bar.
 * Cycle:  show → truck drives off pushing the words → folds away
 *         → (after AWAY_MS) unfolds → truck drives in and "unloads" the words → show …
 * Pressing ✕ plays the drive-off and keeps it away for the rest of the visit.
 *
 * stages: show | driving | folding | away | unfolding | arriving
 */
export default function DeliveryBar({ onMore }) {
  const [stage, setStage] = useState(() => (closedThisVisit() ? 'off' : 'show'));
  const [drive, setDrive] = useState(0);
  const innerRef = useRef(null);
  const stopped = useRef(false);

  const measure = () => {
    const inner = innerRef.current;
    if (inner) setDrive(inner.clientWidth - 40);
  };

  const leave = useCallback(
    (closeForVisit = false) => {
      if (stage !== 'show') return;
      if (closeForVisit) {
        stopped.current = true;
        try {
          sessionStorage.setItem(CLOSED_KEY, '1');
        } catch {
          /* ignore */
        }
      }
      measure();
      setStage('driving');
    },
    [stage]
  );

  // timeline
  useEffect(() => {
    const next = {
      show: ['driving', SHOW_MS],
      driving: ['folding', DRIVE_MS],
      folding: [stopped.current ? 'off' : 'away', COLLAPSE_MS],
      away: ['unfolding', AWAY_MS],
      unfolding: ['arriving', COLLAPSE_MS],
      arriving: ['show', ARRIVE_MS],
    }[stage];
    if (!next) return;
    const [to, ms] = next;
    const t = setTimeout(() => {
      if (to === 'driving') measure();
      if (to === 'arriving') measure();
      setStage(to);
    }, ms);
    return () => clearTimeout(t);
  }, [stage]);

  if (stage === 'off') return null;

  const cls = {
    show: '',
    driving: 'is-driving',
    folding: 'is-driving is-collapsed',
    away: 'is-collapsed is-away',
    unfolding: 'is-waiting',
    arriving: 'is-arriving',
  }[stage];

  return (
    <div className={`delivery-bar ${cls}`} style={{ '--drive': `${drive}px` }} role="note" aria-hidden={stage === 'away'}>
      <div className="delivery-bar__clip">
        <div className="delivery-bar__inner" ref={innerRef}>
          <span className="delivery-bar__icon" aria-hidden="true">
            <Truck size={16} />
          </span>
          <p onClick={onMore}>
            <strong>{DELIVERY.message}</strong>
            <span className="delivery-bar__next"> Next delivery: {nextDeliveryLabel()}</span>
          </p>
          <div className="delivery-bar__actions">
            <button className="delivery-bar__more" onClick={onMore}>
              Details <ChevronRight size={14} />
            </button>
            <button className="delivery-bar__close" onClick={() => leave(true)} aria-label="Close delivery notice">
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
