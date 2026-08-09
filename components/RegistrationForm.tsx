"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  DollarSign,
  Fingerprint,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Ticket,
  UserRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { US_STATES } from "@/lib/states";
import { registrationSchema } from "@/lib/validation";
import type {
  RegistrationFormData,
  RegistrationFormInput,
} from "@/types/registration";

const defaultValues: RegistrationFormInput = {
  fullName: "",
  dateOfBirth: "",
  state: "" as RegistrationFormInput["state"],
  occupation: "",
  ssn: "",
  email: "",
  phone: "",
  amount: 0,
  voucherCode: "",
  voucherType: "Apple Card",
};

type FieldName = keyof RegistrationFormData;

const textInputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-white/95 py-3 pl-11 pr-4 text-sm text-slate-950 shadow-sm outline-none transition duration-200 placeholder:text-slate-400 focus:border-green-600 focus:ring-4 focus:ring-green-200 disabled:cursor-not-allowed disabled:bg-slate-100";

const selectInputClass =
  "h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white/95 py-3 pl-11 pr-10 text-sm text-slate-950 shadow-sm outline-none transition duration-200 focus:border-green-600 focus:ring-4 focus:ring-green-200 disabled:cursor-not-allowed disabled:bg-slate-100";

const labelClass = "text-sm font-semibold text-slate-800";

const iconClass = "pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-emerald-700";

function FieldIcon({ icon: Icon }: { icon: LucideIcon }) {
  return <Icon className={iconClass} aria-hidden="true" />;
}

function ErrorMessage({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-1.5 text-sm text-red-600">{message}</p>;
}

export function RegistrationForm() {
  const [showSuccess, setShowSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegistrationFormInput, unknown, RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues,
    mode: "onBlur",
  });

  const onSubmit = async (data: RegistrationFormData) => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25_000);
    let response: Response;

    try {
      response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
    } catch (error) {
      if (controller.signal.aborted) {
        throw new Error(
          "The email service is taking too long to respond. Please try again later.",
        );
      }

      throw error;
    } finally {
      window.clearTimeout(timeout);
    }

    const payload = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;

    if (!response.ok) {
      throw new Error(payload?.message ?? "Registration could not be submitted.");
    }

    toast.success("Registration submitted.");
    setShowSuccess(true);
  };

  const closeSuccess = () => {
    setShowSuccess(false);
    reset(defaultValues);
  };

  const submitForm = handleSubmit(async (data) => {
    try {
      await onSubmit(data);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Registration could not be submitted.";
      toast.error(message);
    }
  });

  const errorFor = (field: FieldName) => errors[field]?.message?.toString();

  return (
    <>
      <form className="grid gap-4" onSubmit={submitForm} noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Full Name
            <div className="relative mt-2">
              <FieldIcon icon={UserRound} />
              <input
                className={textInputClass}
                type="text"
                autoComplete="name"
                placeholder="Enter full name"
                disabled={isSubmitting}
                {...register("fullName")}
              />
            </div>
            <ErrorMessage message={errorFor("fullName")} />
          </label>

          <label className={labelClass}>
            Date of Birth
            <div className="relative mt-2">
              <FieldIcon icon={CalendarDays} />
              <input
                className={textInputClass}
                type="date"
                disabled={isSubmitting}
                {...register("dateOfBirth")}
              />
            </div>
            <ErrorMessage message={errorFor("dateOfBirth")} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            State
            <div className="relative mt-2">
              <FieldIcon icon={MapPin} />
              <select
                className={selectInputClass}
                disabled={isSubmitting}
                {...register("state")}
              >
                <option value="">Select state</option>
                {US_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
            </div>
            <ErrorMessage message={errorFor("state")} />
          </label>

          <label className={labelClass}>
            Occupation
            <div className="relative mt-2">
              <FieldIcon icon={BriefcaseBusiness} />
              <input
                className={textInputClass}
                type="text"
                autoComplete="organization-title"
                placeholder="Enter occupation"
                disabled={isSubmitting}
                {...register("occupation")}
              />
            </div>
            <ErrorMessage message={errorFor("occupation")} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            SSN
            <div className="relative mt-2">
              <FieldIcon icon={Fingerprint} />
              <input
                className={textInputClass}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="XXX-XX-XXXX"
                disabled={isSubmitting}
                {...register("ssn")}
              />
            </div>
            <ErrorMessage message={errorFor("ssn")} />
          </label>

          <label className={labelClass}>
            Email Address
            <div className="relative mt-2">
              <FieldIcon icon={Mail} />
              <input
                className={textInputClass}
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                disabled={isSubmitting}
                {...register("email")}
              />
            </div>
            <ErrorMessage message={errorFor("email")} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Phone Number
            <div className="relative mt-2">
              <FieldIcon icon={Phone} />
              <input
                className={textInputClass}
                type="tel"
                autoComplete="tel"
                placeholder="(555) 555-5555"
                disabled={isSubmitting}
                {...register("phone")}
              />
            </div>
            <ErrorMessage message={errorFor("phone")} />
          </label>

          <label className={labelClass}>
            Amount
            <div className="relative mt-2">
              <FieldIcon icon={DollarSign} />
              <input
                className={textInputClass}
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                disabled={isSubmitting}
                {...register("amount")}
              />
            </div>
            <ErrorMessage message={errorFor("amount")} />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Voucher Code
            <div className="relative mt-2">
              <FieldIcon icon={Ticket} />
              <input
                className={textInputClass}
                type="text"
                autoComplete="off"
                placeholder="Enter voucher code"
                disabled={isSubmitting}
                {...register("voucherCode")}
              />
            </div>
            <ErrorMessage message={errorFor("voucherCode")} />
          </label>

          <label className={labelClass}>
            Voucher Type
            <div className="relative mt-2">
              <FieldIcon icon={BadgeCheck} />
              <select
                className={selectInputClass}
                disabled={isSubmitting}
                {...register("voucherType")}
              >
                <option value="Apple Card">Apple Card</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
            </div>
            <ErrorMessage message={errorFor("voucherType")} />
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-700 via-green-600 to-emerald-500 px-5 text-sm font-semibold text-white shadow-[0_16px_34px_rgba(5,150,105,0.28)] transition duration-200 hover:scale-[1.01] hover:shadow-[0_20px_42px_rgba(5,150,105,0.36)] focus:outline-none focus:ring-4 focus:ring-emerald-200 disabled:cursor-not-allowed disabled:from-emerald-500 disabled:via-emerald-500 disabled:to-emerald-500 disabled:hover:scale-100"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              Submitting
            </>
          ) : (
            "Submit"
          )}
        </button>

        <p className="flex items-center justify-center gap-2 text-center text-xs font-medium text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          Your information is encrypted and securely processed.
        </p>
      </form>

      {showSuccess ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="success-title"
        >
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl ring-1 ring-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className="h-7 w-7 text-emerald-700"
                  aria-hidden="true"
                />
                <h2
                  id="success-title"
                  className="text-xl font-semibold text-slate-950"
                >
                  Submitted
                </h2>
              </div>
              <button
                type="button"
                onClick={closeSuccess}
                className="rounded-lg p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                aria-label="Close message"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 whitespace-pre-line text-sm leading-6 text-slate-700">
              {
                "Your registration is being processed.\n\nA confirmation email will be sent to your email address once your registration has been reviewed.\n\nThank you."
              }
            </p>

            <button
              type="button"
              onClick={closeSuccess}
              className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-200"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
