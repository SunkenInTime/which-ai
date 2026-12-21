"use client";

import { useId, useState, type FormEvent } from "react";

type SignupProps = {
  /** Text on the submit button. */
  action: string;
  /** Shown in place of the form once an address has been entered. */
  done: string;
  className?: string;
  labelClassName?: string;
  inputClassName?: string;
  buttonClassName?: string;
  doneClassName?: string;
};

/**
 * Email form shared by all five designs; each one brings its own styles.
 * There is no backend yet: submitting only flips local state. Send the address
 * from `onSubmit` when there is somewhere to send it.
 */
export function Signup({
  action,
  done,
  className,
  labelClassName,
  inputClassName,
  buttonClassName,
  doneClassName,
}: SignupProps) {
  const id = useId();
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div aria-live="polite">
      {sent ? (
        <p className={doneClassName}>{done}</p>
      ) : (
        <form className={className} onSubmit={onSubmit}>
          <label className={labelClassName} htmlFor={id}>
            Your email
          </label>
          <input
            className={inputClassName}
            id={id}
            type="email"
            name="email"
            autoComplete="email"
            required
          />
          <button className={buttonClassName} type="submit">
            {action}
          </button>
        </form>
      )}
    </div>
  );
}
