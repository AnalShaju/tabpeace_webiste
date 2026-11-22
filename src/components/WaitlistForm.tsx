"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

declare global {
  interface Window {
    umami?: { track: (event: string) => void };
  }
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function track() {
  try {
    window.umami?.track("waitlist_signup");
  } catch {
    // Analytics must never break the form.
  }
}

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "").trim();

    // Honeypot: bots tick it, people never see it. Pretend it worked.
    if (data.get("botcheck")) {
      setStatus("success");
      return;
    }
    if (!emailPattern.test(email)) {
      setError("Enter a valid email address.");
      setStatus("error");
      return;
    }
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      if (process.env.NODE_ENV === "development") {
        console.error(
          "Waitlist: NEXT_PUBLIC_WEB3FORMS_KEY is missing. Add it to .env.local.",
        );
      }
      setError("Sign-up is unavailable right now. Please try again later.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          email,
          subject: "New TabPeace waitlist signup",
          from_name: "TabPeace waitlist",
          botcheck: "",
        }),
      });
      const json = await res.json();
      if (json?.success === true) {
        setStatus("success");
        track();
        return;
      }
      throw new Error("rejected");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className="w-full max-w-[480px] rounded-[14px] border-[3px] border-ink bg-card px-5 py-4 text-base font-bold shadow-hard-4"
      >
        You&apos;re on the list. Thanks!
      </p>
    );
  }

  const loading = status === "loading";
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="w-full max-w-[480px] text-left"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@email.com"
            disabled={loading}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "waitlist-error" : undefined}
            className="min-h-12 w-full rounded-[14px] border-[3px] border-ink bg-card px-4 text-base text-ink placeholder:text-muted focus:border-orange focus-visible:outline-none!"
          />
        </div>
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          className="sr-only"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-[14px] border-[3px] border-ink bg-orange px-5 text-base font-bold text-ink shadow-hard-4 focus-visible:outline-[3px] focus-visible:outline-offset-3 focus-visible:outline-focus enabled:motion-safe:hover:translate-x-[3px] enabled:motion-safe:hover:translate-y-[3px] enabled:motion-safe:hover:shadow-hard-2 motion-safe:transition-[transform,box-shadow] disabled:cursor-wait disabled:opacity-70 sm:px-6"
        >
          {loading ? "Adding..." : "Join the waitlist"}
        </button>
      </div>
      {status === "error" && (
        <p
          id="waitlist-error"
          role="alert"
          className="mt-2 text-sm font-semibold text-[#b42318]"
        >
          {error}
        </p>
      )}
    </form>
  );
}
