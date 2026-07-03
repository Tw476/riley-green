import { z } from "zod";

import { US_STATES } from "@/lib/states";

const requiredText = (label: string) =>
  z
    .string({ error: `${label} is required.` })
    .trim()
    .min(1, `${label} is required.`);

const phoneRegex =
  /^(?:\+1[\s.-]?)?(?:\([2-9]\d{2}\)|[2-9]\d{2})[\s.-]?[2-9]\d{2}[\s.-]?\d{4}$/;

const ssnRegex = /^(?!000|666|9\d{2})\d{3}-(?!00)\d{2}-(?!0000)\d{4}$/;

export const registrationSchema = z.object({
  fullName: requiredText("Full name").max(120, "Full name is too long."),
  dateOfBirth: requiredText("Date of birth").refine((value) => {
    const date = new Date(`${value}T00:00:00`);
    return !Number.isNaN(date.getTime()) && date < new Date();
  }, "Enter a valid date of birth."),
  state: z.enum(US_STATES, { error: "Select a state." }),
  occupation: requiredText("Occupation").max(120, "Occupation is too long."),
  ssn: requiredText("SSN").regex(ssnRegex, "Use SSN format XXX-XX-XXXX."),
  email: requiredText("Email address").email("Enter a valid email address."),
  phone: requiredText("Phone number").regex(
    phoneRegex,
    "Enter a valid U.S. phone number.",
  ),
  amount: z.coerce
    .number({ error: "Amount is required." })
    .positive("Amount must be greater than 0."),
  voucherCode: requiredText("Voucher code").max(
    120,
    "Voucher code is too long.",
  ),
  voucherType: z.literal("Apple Card"),
});
