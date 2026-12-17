import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { useId } from "react";

const FIELD_BASE =
  "w-full rounded-xl border-2 border-cream-200 bg-white px-3.5 py-2.5 text-[0.95rem] text-ink-900 " +
  "placeholder:text-ink-300 transition-colors hover:border-ink-300 focus:border-teal-500 focus:outline-none";

interface FieldWrapProps {
  label: string;
  hint?: string;
  error?: string;
  children: (id: string, describedBy?: string) => ReactNode;
}

export function Field({ label, hint, error, children }: FieldWrapProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-ink-700">
        {label}
      </label>
      {children(id, describedBy)}
      {error && (
        <p id={errorId} className="text-xs font-semibold text-danger-500">
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="text-xs text-ink-500">
          {hint}
        </p>
      )}
    </div>
  );
}

export function TextInput({
  id,
  className = "",
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { id: string }) {
  return <input id={id} className={`${FIELD_BASE} ${className}`} {...rest} />;
}

export function SelectInput({
  id,
  className = "",
  children,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & { id: string }) {
  return (
    <select id={id} className={`${FIELD_BASE} ${className}`} {...rest}>
      {children}
    </select>
  );
}
