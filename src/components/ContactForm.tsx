"use client";

import { useState, type FormEvent } from "react";
import { INTEREST_OPTIONS } from "@/data/site";

interface ContactFormProps {
  initialInterest?: string;
}

interface FormState {
  name: string;
  email: string;
  organisation: string;
  interest: string;
  application: string;
  phone: string;
  timeframe: string;
  consent: boolean;
  website: string;
}

const VALID_VALUES = new Set<string>(INTEREST_OPTIONS.map((o) => o.value));

export function ContactForm({ initialInterest }: ContactFormProps) {
  const defaultInterest =
    initialInterest && VALID_VALUES.has(initialInterest)
      ? initialInterest
      : "";

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organisation: "",
    interest: defaultInterest,
    application: "",
    phone: "",
    timeframe: "",
    consent: false,
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  function validateClient(data: FormState): Record<string, string> {
    const errors: Record<string, string> = {};
    if (data.name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
      errors.email = "Please enter a valid work email address.";
    }
    if (data.organisation.trim().length < 2) {
      errors.organisation = "Please enter your organisation name.";
    }
    if (!VALID_VALUES.has(data.interest)) {
      errors.interest = "Please select an area of interest.";
    }
    if (data.application.trim().length < 20) {
      errors.application =
        "Please provide at least 20 characters describing your application or engineering problem.";
    }
    if (!data.consent) {
      errors.consent =
        "Please confirm acknowledgement so we can review and respond to your enquiry.";
    }
    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage("");

    const clientErrors = validateClient(form);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setStatusMessage("Please check the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        id?: string;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        setStatus("error");
        setStatusMessage(
          payload?.error || "We couldn't submit your enquiry. Please try again."
        );
        return;
      }

      setStatus("success");
      setStatusMessage(payload.message || "Your enquiry has been received.");
      setReferenceId(payload.id ?? null);
      setForm({
        name: "",
        email: "",
        organisation: "",
        interest: defaultInterest,
        application: "",
        phone: "",
        timeframe: "",
        consent: false,
        website: "",
      });
    } catch {
      setStatus("error");
      setStatusMessage("We couldn't submit your enquiry. Please try again.");
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field blank</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-name">
            Full name<span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "err-name" : undefined}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          {fieldErrors.name && (
            <p id="err-name" className="field-error">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-email">
            Work email<span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "err-email" : undefined}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
          {fieldErrors.email && (
            <p id="err-email" className="field-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-org">
            Organisation<span className="req" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-org"
            name="organisation"
            type="text"
            required
            autoComplete="organization"
            value={form.organisation}
            aria-invalid={Boolean(fieldErrors.organisation)}
            aria-describedby={fieldErrors.organisation ? "err-org" : undefined}
            onChange={(e) =>
              setForm((f) => ({ ...f, organisation: e.target.value }))
            }
          />
          {fieldErrors.organisation && (
            <p id="err-org" className="field-error">
              {fieldErrors.organisation}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-interest">
            Area of interest<span className="req" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-interest"
            name="interest"
            required
            value={form.interest}
            aria-invalid={Boolean(fieldErrors.interest)}
            aria-describedby={fieldErrors.interest ? "err-interest" : undefined}
            onChange={(e) =>
              setForm((f) => ({ ...f, interest: e.target.value }))
            }
          >
            <option value="">Select an engineering area</option>
            {INTEREST_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors.interest && (
            <p id="err-interest" className="field-error">
              {fieldErrors.interest}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-phone">Phone (optional)</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          />
        </div>

        <div className="field">
          <label htmlFor="contact-timeframe">Target timeframe (optional)</label>
          <input
            id="contact-timeframe"
            name="timeframe"
            type="text"
            placeholder="e.g., Q2 evaluation, exploratory study"
            value={form.timeframe}
            onChange={(e) =>
              setForm((f) => ({ ...f, timeframe: e.target.value }))
            }
          />
        </div>

        <div className="field field--full">
          <label htmlFor="contact-application">
            Application and engineering scope
            <span className="req" aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-application"
            name="application"
            required
            placeholder="Describe the equipment, operating conditions, interfaces or validation objective you want to discuss."
            value={form.application}
            aria-invalid={Boolean(fieldErrors.application)}
            aria-describedby="hint-application err-application"
            onChange={(e) =>
              setForm((f) => ({ ...f, application: e.target.value }))
            }
          />
          <span id="hint-application" className="field-hint">
            Please do not include confidential design files, proprietary schematics
            or personal sensitive data in this initial enquiry.
          </span>
          {fieldErrors.application && (
            <p id="err-application" className="field-error">
              {fieldErrors.application}
            </p>
          )}
        </div>

        <div className="field field--full">
          <label className="checkbox-row" htmlFor="contact-consent">
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              checked={form.consent}
              aria-invalid={Boolean(fieldErrors.consent)}
              aria-describedby={fieldErrors.consent ? "err-consent" : undefined}
              onChange={(e) =>
                setForm((f) => ({ ...f, consent: e.target.checked }))
              }
            />
            <span>
              I acknowledge that PlantLens Technologies Private Limited will use
              the details submitted here solely to review my technical enquiry
              and follow up regarding a scoped evaluation.
            </span>
          </label>
          {fieldErrors.consent && (
            <p id="err-consent" className="field-error">
              {fieldErrors.consent}
            </p>
          )}
        </div>

        {status === "success" && (
          <div
            className="field field--full form-alert form-alert--success"
            role="status"
            aria-live="polite"
          >
            <strong>{statusMessage}</strong>
            <div style={{ marginTop: "6px", fontSize: "14px" }}>
              We will review your scope and identify an appropriate next step.
              {referenceId && (
                <span className="mono" style={{ display: "block", marginTop: "6px", fontSize: "12px" }}>
                  Reference ID: {referenceId}
                </span>
              )}
            </div>
          </div>
        )}

        {status === "error" && statusMessage && (
          <div
            className="field field--full form-alert form-alert--error"
            role="alert"
            aria-live="assertive"
          >
            {statusMessage}
          </div>
        )}

        <div className="field field--full" style={{ paddingTop: "6px" }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={status === "submitting"}
            style={{ alignSelf: "flex-start" }}
          >
            {status === "submitting" ? "Submitting enquiry..." : "Submit enquiry"}
          </button>
        </div>
      </div>
    </form>
  );
}
