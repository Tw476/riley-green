import type { z } from "zod";

import type { registrationSchema } from "@/lib/validation";

export type RegistrationFormData = z.infer<typeof registrationSchema>;
export type RegistrationFormInput = z.input<typeof registrationSchema>;
