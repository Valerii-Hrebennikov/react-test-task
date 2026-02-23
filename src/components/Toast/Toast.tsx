import React, { useEffect, useMemo, useRef } from "react";
import "./Toast.css";

export type ToastType = "success" | "error" | "warning" | "info";

export type ToastProps = {
  open: boolean;
  message: string;
  type?: ToastType;
  duration?: number; // ms
  closable?: boolean;
  title?: string;
  onClose?: () => void;
};

export const Toast: React.FC<ToastProps> = ({
  open,
  message,
  type = "info",
  duration = 3000,
  closable = true,
  title,
  onClose,
}) => {
  const timerRef = useRef<number | null>(null);

  const typeLabel = useMemo(() => {
    switch (type) {
      case "success":
        return "Success";
      case "error":
        return "Error";
      case "warning":
        return "Warning";
      default:
        return "Info";
    }
  }, [type]);

  useEffect(() => {
    if (!open) return;

    if (timerRef.current) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      onClose?.();
    }, duration);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [open, duration, onClose]);

  return (
    <div className="ui-toast__viewport" aria-live="polite" aria-atomic="true">
      <div
        className={[
          "ui-toast",
          `ui-toast--${type}`,
          open ? "ui-toast--open" : "ui-toast--closed",
        ].join(" ")}
        role="status"
      >
        <div className="ui-toast__bar" aria-hidden="true" />
        <div className="ui-toast__content">
          <div className="ui-toast__header">
            <div className="ui-toast__title">
              {title ?? typeLabel}
            </div>
            {closable && (
              <button
                type="button"
                className="ui-toast__close"
                aria-label="Close toast"
                onClick={() => onClose?.()}
              >
                ✕
              </button>
            )}
          </div>
          <div className="ui-toast__message">{message}</div>
        </div>
      </div>
    </div>
  );
};