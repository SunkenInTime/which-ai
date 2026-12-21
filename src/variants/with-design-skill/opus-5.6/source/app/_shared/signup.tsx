"use client";

import { useId, useState, type FormEvent } from "react";

type Status = "idle" | "invalid" | "done";

/**
 * Unstyled sign-up form shared by all five designs. There is no backend yet,
 * so a valid submission says so instead of pretending an email went out.
 */
export function Signup({
  className,
  fieldClassName,
  buttonClassName,
  messageClassName,
  label = "Your email address",
  button = "Start your first note",
}: {
  className?: string;
  fieldClassName?: string;
  buttonClassName?: string;
  messageClassName?: string;
  label?: string;
  button?: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(/^\S+@\S+\.\S+$/.test(email.trim()) ? "done" : "invalid");
  }

  return (
    <form className={className} onSubmit={submit} noValidate>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        className={fieldClassName}
        type="email"
        name="email"
        autoComplete="email"
        placeholder="name@example.com"
        value={email}
        aria-invalid={status === "invalid"}
        aria-describedby={`${id}-message`}
        onChange={(event) => {
          setEmail(event.target.value);
          setStatus("idle");
        }}
      />
      <button type="submit" className={buttonClassName}>
        {button}
      </button>
      <span
        id={`${id}-message`}
        className={messageClassName}
        aria-live="polite"
      >
        {status === "invalid" &&
          "That address isn’t complete. It should look like name@example.com."}
        {status === "done" &&
          "This page is a design preview, so nothing was sent. On the finished site, a sign-in link would be on its way."}
      </span>
    </form>
  );
}
