
"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";
import { CalendarCheck, GraduationCap } from "lucide-react";

import { programs, getProgramBySlug } from "@/data/programs";
import { siteConfig } from "@/data/site-config";
import { useCountry } from "@/components/CountryProvider";
import { countryPricingConfig, formatPrice, getCountryName } from "@/data/countries";
import { track } from "@vercel/analytics";

const experienceOptions = [
  "Beginner",
  "Student",
  "IT or networking experience",
  "Cybersecurity experience",
  "Career changer",
];

type EnrollmentFormProps = {
  program?: string;
  intent?: "enroll" | "consultation";
};

function EnrollmentFormInner({ program: requestedProgram, intent }: EnrollmentFormProps) {
  const initialProgram =
    requestedProgram && getProgramBySlug(requestedProgram)
      ? requestedProgram
      : programs[0].slug;

  const isConsultation = intent === "consultation";

  const [experience, setExperience] = useState("Beginner");
  const [programSlug, setProgramSlug] = useState(initialProgram);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);
  const [goal, setGoal] = useState(
    isConsultation
      ? `I would like to book a free consultation about the ${
          getProgramBySlug(initialProgram)?.title ?? "career accelerator programs"
        }.`
      : ""
  );

  const selectedProgram = getProgramBySlug(programSlug) ?? programs[0];
  const { country } = useCountry();
  const countryPricing = countryPricingConfig[country];
  const optionPriceLabel =
    countryPricing.introductoryPrice != null
      ? formatPrice(countryPricing.introductoryPrice, countryPricing.currency)
      : "Contact for pricing";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (busy) return;

    const form = event.currentTarget;
    const values = new FormData(form);

    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    const contactNumber = String(values.get("contactNumber") || "").trim();
    const goalText = String(values.get("goal") || "").trim();
    const website = String(values.get("website") || "").trim();

    setBusy(true);
    setStatus("");
    setSuccess(false);

    try {
      track(isConsultation ? "consultation_submitted" : "enrollment_submitted", {
        program: selectedProgram.slug,
        country,
      });

      const response = await fetch("/api/enroll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          contactNumber,
          experienceLevel: experience,
          programSlug: selectedProgram.slug,
          programTitle: selectedProgram.title,
          intent: isConsultation ? "consultation" : "enrollment",
          goal: goalText,
          website,
          selectedCountry: country,
        }),
      });

      const result = await response.json();

      if (!response.ok || result.success !== true) {
        throw new Error(result.error || "We couldn't submit your request.");
      }

      form.reset();
      setExperience("Beginner");
      setProgramSlug(programs[0].slug);
      setGoal("");
      setSuccess(true);

      setStatus(
        isConsultation
          ? "Thank you! Your consultation request has been received. We will reach out shortly to schedule your free consultation."
          : "Thank you! Your enrollment inquiry has been received. We will follow up with program details, terms, and next steps."
      );
    } catch (error) {
      setSuccess(false);

      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setBusy(false);
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-ink " +
    "placeholder:text-muted outline-none transition focus:border-brand-bright " +
    "focus:ring-1 focus:ring-brand-bright";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-2xl border border-line bg-panel p-6 shadow-card sm:p-8"
    >
      <div className="mb-7">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyanx">
          {isConsultation ? (
            <>
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Free consultation request
            </>
          ) : (
            <>
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Program enrollment inquiry
            </>
          )}
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
          {isConsultation ? "Book your free consultation" : "Start your enrollment"}
        </h2>

        <p className="mt-2 text-sm leading-6 text-mist">
          {isConsultation
            ? "Tell us about your background and goals. We will contact you to schedule a free, no-obligation consultation."
            : "Tell us about your background. We will contact you with program details, terms, and next steps. No payment is collected through this form."}
        </p>

        <div className="mt-4 rounded-xl border border-line bg-surface p-4">
          <p className="text-sm font-semibold text-ink">
            Program: <span className="text-cyanx">{selectedProgram.title}</span>
          </p>
          <p className="mt-1 text-xs leading-5 text-mist">
            {selectedProgram.duration} · Selected country: {getCountryName(country)} ·{" "}
            {countryPricing.introductoryPrice != null ? (
              <>
                Regular price {formatPrice(countryPricing.regularPrice ?? 0, countryPricing.currency)} ·{" "}
                Introductory price{" "}
                <strong className="text-ink">
                  {formatPrice(countryPricing.introductoryPrice, countryPricing.currency)}
                </strong>{" "}
                (save {formatPrice(countryPricing.savings ?? 0, countryPricing.currency)})
              </>
            ) : (
              <>India pricing is being finalized — our team will confirm current INR pricing with you.</>
            )}
          </p>
        </div>
      </div>

      {/* Honeypot field for basic bot detection */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label htmlFor="enroll-website">Leave this field empty</label>
        <input
          id="enroll-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-5">
        <div>
          <label
            htmlFor="enroll-name"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            Full name *
          </label>
          <input
            id="enroll-name"
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={100}
            required
            placeholder="Enter your full name"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="enroll-email"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            Email address *
          </label>
          <input
            id="enroll-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={254}
            required
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="enroll-contact"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            Contact number
          </label>
          <input
            id="enroll-contact"
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={25}
            placeholder="+1 555 123 4567"
            pattern="[+]?[0-9 ()().-]{7,25}"
            title="Enter a valid contact number, including country code if applicable."
            className={fieldClass}
          />
          <p className="mt-2 text-xs text-muted">
            Optional. Include your country code.
          </p>
        </div>

        <div>
          <label
            htmlFor="enroll-program"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            Program *
          </label>
          <select
            id="enroll-program"
            name="programSlug"
            value={programSlug}
            onChange={(event) => setProgramSlug(event.target.value)}
            required
            className={fieldClass}
          >
            {programs.map((program) => (
              <option key={program.slug} value={program.slug}>
                {program.title} — {program.duration} — {optionPriceLabel}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enroll-experience"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            Experience level *
          </label>
          <select
            id="enroll-experience"
            name="experienceLevel"
            value={experience}
            onChange={(event) => setExperience(event.target.value)}
            required
            className={fieldClass}
          >
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enroll-goal"
            className="mb-2 block text-sm font-medium text-[#D7DEEA]"
          >
            What is your main goal or question?
          </label>
          <textarea
            id="enroll-goal"
            name="goal"
            rows={3}
            maxLength={500}
            placeholder="Tell us about your learning or career goals."
            value={goal}
            onChange={(event) => setGoal(event.target.value)}
            className={`${fieldClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="btn-primary w-full"
        >
          {busy
            ? "Submitting..."
            : isConsultation
              ? "Request Free Consultation"
              : "Submit Enrollment Inquiry"}
        </button>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-4 text-sm leading-6 ${
              success
                ? "border-cyanx/30 bg-cyanx/[0.06] text-[#BFEFF8]"
                : "border-amber-400/30 bg-amber-400/[0.06] text-amber-200"
            }`}
          >
            <p>{status}</p>
          </div>
        )}

        <p className="text-xs leading-5 text-muted">
          By submitting this form, you agree to be contacted about your
          inquiry. Your details will be used to respond to your request. Please
          do not submit passwords or payment information.{" "}
          <Link
            href="/privacy-policy"
            className="text-cyanx underline underline-offset-4 hover:text-cyanx-soft"
          >
            Privacy Policy
          </Link>
        </p>

        <p className="border-t border-line pt-4 text-xs leading-5 text-muted">
          Prefer email? Reach us directly at{" "}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-cyanx underline underline-offset-4"
          >
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </div>
    </form>
  );
}

export default function EnrollmentForm(props: EnrollmentFormProps) {
  return <EnrollmentFormInner {...props} />;
}
