// Short messages shown in the corner of the screen (replaces browser alert popups).
import React, { createContext, useCallback, useContext, useRef, useState } from 'react';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const ToastContext = createContext(() => {});

// Usage: const notify = useToast(); notify('Saved'); notify('Failed', 'error');
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const notify = useCallback((text, type = 'success') => {
    const id = ++nextId.current;
    // A message that is already on screen is not shown twice
    setToasts((list) =>
      list.some((toast) => toast.text === text) ? list : [...list, { id, text, type }]
    );
    // Each message disappears on its own
    setTimeout(() => setToasts((list) => list.filter((toast) => toast.id !== id)), 4000);
  }, []);

  return (
    <ToastContext.Provider value={notify}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast toast-${toast.type}`}>
            {toast.type === 'error' ? <FiAlertCircle /> : <FiCheckCircle />}
            <span>{toast.text}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
