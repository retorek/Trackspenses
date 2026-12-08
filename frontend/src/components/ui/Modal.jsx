// Dialog window built on the native <dialog> element (handles focus and the Escape key).
import React, { useEffect, useRef } from 'react';

export default function Modal({ title, children, actions, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-label={title}
      // Escape key: let React remove the dialog
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <h3>{title}</h3>
      {children}
      <div className="form-actions">{actions}</div>
    </dialog>
  );
}
