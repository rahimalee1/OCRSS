"use client";

import { useId, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

type Option = [value: string, label: string];
interface Common { name: string; label: string; hint?: string; span?: string }

function Wrap({ id, label, required, hint, span = "c6", children }: {
  id: string; label: string; required?: boolean; hint?: string; span?: string; children: ReactNode;
}) {
  return (
    <div className={`field ${span}`}>
      <label htmlFor={id}>
        {label}
        {required && <span className="font-normal text-crimson"> (required)</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="text-sm soft">{hint}</p>}
    </div>
  );
}

export function Text({ name, label, hint, span, ...rest }: Common & ComponentProps<"input">) {
  const id = useId();
  return (
    <Wrap id={id} label={label} hint={hint} span={span} required={rest.required}>
      <input id={id} name={name} type="text" className="input" aria-describedby={hint ? `${id}-hint` : undefined} {...rest} />
    </Wrap>
  );
}

export function Area({ name, label, hint, span, ...rest }: Common & ComponentProps<"textarea">) {
  const id = useId();
  return (
    <Wrap id={id} label={label} hint={hint} span={span} required={rest.required}>
      <textarea id={id} name={name} rows={3} className="input" aria-describedby={hint ? `${id}-hint` : undefined} {...rest} />
    </Wrap>
  );
}

export function Select({ name, label, hint, span, options }: Common & { options: Option[] }) {
  const id = useId();
  return (
    <Wrap id={id} label={label} hint={hint} span={span}>
      <select id={id} name={name} className="input" defaultValue="" aria-describedby={hint ? `${id}-hint` : undefined}>
        <option value="">Choose one</option>
        {options.map(([value, text]) => (
          <option key={value} value={value}>{text}</option>
        ))}
      </select>
    </Wrap>
  );
}

/** Uses the signed-in account's email when there is one, so confirmations reach the right person. */
export function Email({ span, label = "Email" }: { span?: string; label?: string }) {
  const id = useId();
  const { data: session } = useSession();
  const fixed = session?.user?.email ?? "";
  const [value, setValue] = useState("");
  return (
    <Wrap id={id} label={label} span={span} required hint={fixed ? "This is the email you signed in with." : undefined}>
      <input
        id={id}
        name="email"
        type="email"
        required
        autoComplete="email"
        className="input"
        value={fixed || value}
        readOnly={Boolean(fixed)}
        onChange={(e) => setValue(e.target.value)}
        aria-describedby={fixed ? `${id}-hint` : undefined}
      />
    </Wrap>
  );
}

export function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="mt-8 border-t border-line pt-6 first:mt-0 first:border-0 first:pt-0">
      <legend className="display d4 float-left mb-5 w-full">{title}</legend>
      <div className="form-grid clear-both">{children}</div>
    </fieldset>
  );
}

export const YES_NO: Option[] = [["yes", "Yes"], ["no", "No"]];
export const GENDERS: Option[] = [
  ["female", "Female"], ["male", "Male"], ["other", "Other"], ["preferNotSay", "Prefer not to say"],
];

/** Posts every named field as JSON, the shape the existing API routes expect. */
export function usePost(url: string, thanks: string, onDone?: () => void) {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setError(null);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error);
      }
      form.reset();
      toast.success(thanks);
      onDone?.();
    } catch (err: any) {
      setError(err?.message || "That did not go through. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };
  return { sending, error, onSubmit };
}

export function Submit({ sending, error, idle, busy }: { sending: boolean; error: string | null; idle: string; busy: string }) {
  return (
    <div className="mt-8">
      <p role="alert" className={error ? "mb-4 rounded-xl bg-[#fbe4e9] px-4 py-3 font-medium text-error" : "sr-only"}>{error}</p>
      <button type="submit" disabled={sending} className="btn btn-solid w-full sm:w-auto">{sending ? busy : idle}</button>
    </div>
  );
}
