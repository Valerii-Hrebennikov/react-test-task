import React, { useMemo, useState } from "react";
import "./Input.css";

type InputBaseProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "onChange" | "value"
>;

export type InputProps = InputBaseProps & {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "password" | "number";
  clearable?: boolean;
  error?: string;
  helperText?: string;
};

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <path
          fill="currentColor"
          d="M12 5c-7.6 0-10 7-10 7s2.4 7 10 7 10-7 10-7-2.4-7-10-7Zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z"
        />
      ) : (
        <path
          fill="currentColor"
          d="M2 12s2.4-7 10-7c2.1 0 3.9.5 5.4 1.3l1.7-1.7 1.4 1.4-2 2c1.9 1.6 3 4 3 4s-2.4 7-10 7c-2.1 0-3.9-.5-5.4-1.3l-1.7 1.7-1.4-1.4 2-2C3.1 14.4 2 12 2 12Zm10 5c5.2 0 7.2-4.3 7.9-5-.3-.4-.8-1.3-1.6-2.1l-2.1 2.1a4 4 0 0 1-5.1 5.1l-2.1 2.1c.8.4 1.8.8 3 .8Zm-4.9-6.5 2.3-2.3A4 4 0 0 1 14 8.9l2.3-2.3C15 6.2 13.6 6 12 6 6.8 6 4.8 10.3 4.1 11c.3.4.8 1.3 1.6 2.1l1.4-1.4Z"
        />
      )}
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M18.3 5.7a1 1 0 0 0-1.4 0L12 10.6 7.1 5.7a1 1 0 1 0-1.4 1.4L10.6 12l-4.9 4.9a1 1 0 1 0 1.4 1.4l4.9-4.9 4.9 4.9a1 1 0 0 0 1.4-1.4L13.4 12l4.9-4.9a1 1 0 0 0 0-1.4Z"
      />
    </svg>
  );
}

export const Input: React.FC<InputProps> = ({
  label,
  value,
  onChange,
  type = "password",
  clearable = false,
  error,
  helperText,
  disabled,
  ...rest
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const actualType = useMemo(() => {
    if (type !== "password") return type;
    return showPassword ? "text" : "password";
  }, [type, showPassword]);

  const canClear = clearable && !disabled && value.length > 0;
  const isPassword = type === "password";

  return (
    <div className="ui-input">
      {label && <label className="ui-input__label">{label}</label>}

      <div
        className={[
          "ui-input__field",
          error ? "ui-input__field--error" : "",
          disabled ? "ui-input__field--disabled" : "",
        ].join(" ")}
      >
        <input
          {...rest}
          className="ui-input__native"
          type={actualType}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        />

        <div className="ui-input__actions">
          {canClear && (
            <button
              type="button"
              className="ui-input__iconbtn"
              aria-label="Clear input"
              onClick={() => onChange("")}
            >
              <XIcon />
            </button>
          )}

          {isPassword && (
            <button
              type="button"
              className="ui-input__iconbtn"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((v) => !v)}
            >
              <EyeIcon open={showPassword} />
            </button>
          )}
        </div>
      </div>

      {error ? (
        <div className="ui-input__meta ui-input__meta--error">{error}</div>
      ) : helperText ? (
        <div className="ui-input__meta">{helperText}</div>
      ) : null}
    </div>
  );
};