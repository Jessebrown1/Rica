import { useStore } from '../context/StoreContext';

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="toast-wrap" aria-live="polite">
      {toast && (
        <div className="toast" key={toast.key}>
          {toast.image && <img src={toast.image} alt="" />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
