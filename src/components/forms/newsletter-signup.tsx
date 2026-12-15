"use client";

import { FormEvent, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { SpamTrapFields } from "@/components/forms/spam-trap-fields";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { subscribeSchema } from "@/lib/validations/subscribe";
import {
  NEWSLETTER_SUCCESS_MESSAGE,
  NEWSLETTER_UNAVAILABLE_MESSAGE,
} from "@/lib/newsletter";

type NewsletterSignupProps = {
  variant?: "compact" | "full";
  /** Set false when the page already has a matching hero heading. */
  showHeading?: boolean;
  className?: string;
};

type FieldErrors = {
  firstName?: string;
  lastName?: string;
  email?: string;
};

const inputClassName =
  "w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent";

const compactInputClassName =
  "w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent";

export function NewsletterSignup({
  variant = "full",
  showHeading = true,
  className,
}: NewsletterSignupProps) {
  const id = useId();
  const pathname = usePathname() || "/";
  const compact = variant === "compact";

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const firstNameId = `${id}-first-name`;
  const lastNameId = `${id}-last-name`;
  const emailId = `${id}-email`;
  const errorId = `${id}-error`;
  const firstNameErrorId = `${id}-first-name-error`;
  const lastNameErrorId = `${id}-last-name-error`;
  const emailErrorId = `${id}-email-error`;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setFieldErrors({});

    const form = event.currentTarget;
    const formData = new FormData(form);

    const local = subscribeSchema.safeParse({
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      email: formData.get("email"),
    });
    if (!local.success) {
      const errors = local.error.flatten().fieldErrors;
      setFieldErrors({
        firstName: errors.firstName?.[0],
        lastName: errors.lastName?.[0],
        email: errors.email?.[0],
      });
      setStatus("error");
      setMessage(
        errors.firstName?.[0] ||
          errors.lastName?.[0] ||
          errors.email?.[0] ||
          "Please check your details and try again."
      );
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string; message?: string; errors?: Record<string, string[]> }
        | null;

      if (response.status === 503) {
        setStatus("error");
        setMessage(NEWSLETTER_UNAVAILABLE_MESSAGE);
        return;
      }

      if (!response.ok) {
        const errors = data?.errors ?? {};
        setFieldErrors({
          firstName: errors.firstName?.[0],
          lastName: errors.lastName?.[0],
          email: errors.email?.[0],
        });
        setStatus("error");
        setMessage(
          data?.error ||
            "Something went wrong. Please check your details and try again."
        );
        return;
      }

      setStatus("success");
      setMessage(data?.message || NEWSLETTER_SUCCESS_MESSAGE);
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "We couldn't reach RiseUp just now. Check your connection and try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-xl border border-accent/30 bg-accent/5 p-6 text-center",
          compact && "p-4",
          className
        )}
        role="status"
        aria-live="polite"
      >
        <p className={cn("font-semibold text-white", compact ? "text-sm" : "text-lg")}>
          {message || NEWSLETTER_SUCCESS_MESSAGE}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        compact &&
          "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-start md:gap-10",
        className
      )}
    >
      {showHeading && (
        <div className={cn(compact ? "mb-4 md:mb-0" : "mb-8 text-center")}>
          <h2
            className={cn(
              "font-bold text-white",
              compact ? "text-lg" : "text-3xl md:text-4xl"
            )}
          >
            Stay in the loop
          </h2>
          <p
            className={cn(
              "text-muted-foreground",
              compact ? "mt-1 text-sm" : "mx-auto mt-3 max-w-xl text-lg"
            )}
          >
            Get RiseUp news, registration dates, and events in your inbox.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={cn(compact ? "space-y-4" : "space-y-6")}
        noValidate
      >
        <SpamTrapFields />
        <input type="hidden" name="source" value={pathname} />

        {status === "error" && message && (
          <div
            id={errorId}
            role="alert"
            className="rounded-lg bg-red-500/10 p-4 text-sm text-red-400"
          >
            {message}
          </div>
        )}

        <div
          className={cn(
            compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-6 sm:grid-cols-2"
          )}
        >
          <div>
            <label
              htmlFor={firstNameId}
              className={cn(
                "mb-2 block font-medium text-white/60",
                compact ? "text-xs" : "text-sm"
              )}
            >
              First name <span className="text-accent">*</span>
            </label>
            <input
              id={firstNameId}
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              maxLength={100}
              placeholder="First name"
              aria-invalid={fieldErrors.firstName ? true : undefined}
              aria-describedby={
                fieldErrors.firstName ? firstNameErrorId : undefined
              }
              className={compact ? compactInputClassName : inputClassName}
            />
            {fieldErrors.firstName && (
              <p id={firstNameErrorId} className="mt-1 text-sm text-red-400">
                {fieldErrors.firstName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={lastNameId}
              className={cn(
                "mb-2 block font-medium text-white/60",
                compact ? "text-xs" : "text-sm"
              )}
            >
              Last name <span className="text-accent">*</span>
            </label>
            <input
              id={lastNameId}
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              maxLength={100}
              placeholder="Last name"
              aria-invalid={fieldErrors.lastName ? true : undefined}
              aria-describedby={
                fieldErrors.lastName ? lastNameErrorId : undefined
              }
              className={compact ? compactInputClassName : inputClassName}
            />
            {fieldErrors.lastName && (
              <p id={lastNameErrorId} className="mt-1 text-sm text-red-400">
                {fieldErrors.lastName}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor={emailId}
              className={cn(
                "mb-2 block font-medium text-white/60",
                compact ? "text-xs" : "text-sm"
              )}
            >
              Email <span className="text-accent">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@email.com"
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={fieldErrors.email ? emailErrorId : undefined}
              className={compact ? compactInputClassName : inputClassName}
            />
            {fieldErrors.email && (
              <p id={emailErrorId} className="mt-1 text-sm text-red-400">
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size={compact ? "md" : "lg"}
          disabled={status === "submitting"}
          className={cn(compact ? "w-full sm:w-auto" : "w-full font-semibold")}
        >
          {status === "submitting" ? "Signing you up..." : "Sign me up"}
        </Button>
      </form>
    </div>
  );
}
