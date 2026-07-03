import Image from "next/image";
import { ShieldCheck } from "lucide-react";

import { RegistrationForm } from "@/components/RegistrationForm";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_8%,rgba(16,185,129,0.18),transparent_28rem),radial-gradient(circle_at_88%_18%,rgba(4,120,87,0.12),transparent_24rem),linear-gradient(135deg,#f8fbf9_0%,#eef8f2_46%,#ffffff_100%)] px-4 py-6 sm:px-6 lg:px-8">
      <section className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full animate-[fadeIn_700ms_ease-out] items-stretch gap-5 lg:grid-cols-[0.4fr_0.6fr]">
          <aside className="relative flex min-h-[340px] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(145deg,#031a12_0%,#064e3b_48%,#01100b_100%)] p-6 text-white shadow-[0_28px_80px_rgba(6,78,59,0.35)] ring-1 ring-white/10 sm:p-8 lg:min-h-full">
            <div className="absolute -left-16 top-8 h-48 w-48 rounded-full bg-emerald-300/20 blur-3xl" />
            <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-lime-200/10 blur-3xl" />
            <div className="absolute left-8 right-8 top-12 h-px bg-gradient-to-r from-transparent via-emerald-200/45 to-transparent" />
            <div className="absolute inset-x-10 bottom-10 h-32 rounded-full bg-emerald-500/10 blur-2xl" />
            <div className="absolute right-8 top-8 h-28 w-28 rounded-full border border-white/10" />
            <div className="absolute bottom-12 left-8 h-20 w-20 rotate-45 rounded-2xl border border-emerald-200/10 bg-white/[0.03]" />

            <div className="relative z-10 flex w-full flex-col items-center justify-center text-center">
              <div className="flex h-44 w-44 items-center justify-center rounded-[1.5rem] bg-white p-4 shadow-[0_22px_65px_rgba(0,0,0,0.35)] ring-1 ring-emerald-100/80 sm:h-52 sm:w-52">
                <Image
                  src="/logo.jpeg"
                  alt="Riley Green"
                  width={208}
                  height={208}
                  priority
                  sizes="(min-width: 1024px) 208px, 176px"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2 className="mt-8 text-3xl font-semibold leading-tight tracking-normal text-white sm:text-4xl">
                Riley Green Registration
              </h2>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/10 px-4 py-2 text-sm font-medium text-emerald-50 shadow-lg shadow-emerald-950/20 backdrop-blur">
                <ShieldCheck className="h-4 w-4 text-emerald-200" aria-hidden="true" />
                Secure Registration
              </div>

              <div className="mt-5 max-w-sm text-sm leading-6 text-emerald-50/85">
                <p className="font-semibold text-white">Secure Registration</p>
                <p className="mt-2">
                  Your information is securely transmitted and processed. Please
                  complete the form carefully.
                </p>
              </div>
            </div>
          </aside>

          <div className="rounded-[1.75rem] bg-white/95 px-5 py-6 shadow-[0_24px_70px_rgba(15,23,42,0.12)] ring-1 ring-emerald-950/10 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_86px_rgba(6,78,59,0.16)] sm:px-8 sm:py-8 lg:px-10">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Riley Green Registration
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                Complete your registration
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Enter your details below to submit your secure registration.
              </p>
            </div>

            <RegistrationForm />
          </div>
        </div>
      </section>
    </main>
  );
}
