"use client";

import { useEffect, useRef, useState, type InputHTMLAttributes } from "react";

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

export interface DateInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "onChange" | "type" | "defaultValue"> {
  /** Date as YYYY-MM-DD, or "" when empty. */
  readonly value: string;
  /** Receives YYYY-MM-DD when the typed date is complete and valid, or "" when cleared or incomplete. */
  readonly onValueChange: (isoDate: string) => void;
}

function isoToDisplay(iso: string): string {
  const match = ISO_DATE.exec(iso);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : "";
}

function maskDigits(digits: string): string {
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function digitsToIso(digits: string): string {
  if (digits.length !== 8) return "";
  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4));
  const date = new Date(Date.UTC(year, month - 1, day));
  const isRealDate =
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  return isRealDate ? `${digits.slice(4)}-${digits.slice(2, 4)}-${digits.slice(0, 2)}` : "";
}

/**
 * Text date field shown as dd/mm/aaaa regardless of the browser locale, while
 * the value exchanged with the page logic stays in YYYY-MM-DD. A pasted ISO
 * date is accepted as well.
 */
export function DateInput({ value, onValueChange, className = "", ...inputProps }: DateInputProps) {
  const [text, setText] = useState(() => isoToDisplay(value));
  const lastEmitted = useRef(value);

  useEffect(() => {
    if (value === lastEmitted.current) return;
    lastEmitted.current = value;
    setText(isoToDisplay(value));
  }, [value]);

  function emit(isoDate: string) {
    if (isoDate === lastEmitted.current) return;
    lastEmitted.current = isoDate;
    onValueChange(isoDate);
  }

  function handleChange(raw: string) {
    if (ISO_DATE.test(raw)) {
      setText(isoToDisplay(raw));
      emit(raw);
      return;
    }
    const digits = raw.replace(/\D/g, "").slice(0, 8);
    setText(maskDigits(digits));
    emit(digitsToIso(digits));
  }

  return (
    <input
      {...inputProps}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      maxLength={10}
      value={text}
      onChange={(event) => handleChange(event.target.value)}
      className={`tabular-nums ${className}`.trim()}
    />
  );
}
