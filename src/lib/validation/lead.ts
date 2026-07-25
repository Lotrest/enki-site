import { z } from "zod";

export const applicantTypes = [
  { value: "individual", label: "Физическое лицо" },
  { value: "company", label: "Юридическое лицо" },
] as const;

export const leadFormSchema = z.object({
  applicantType: z.enum(["individual", "company"]),
  name: z.string().trim().min(2, "Введите имя"),
  phone: z
    .string()
    .trim()
    .min(10, "Введите корректный номер телефона")
    .regex(/^[+()0-9\s-]+$/, "Введите корректный номер телефона"),
  email: z.union([z.literal(""), z.string().trim().email("Введите корректный email")]).optional(),
  company: z.string().trim().optional(),
  inn: z.string().trim().optional(),
  message: z.string().trim().optional(),
  serviceSlug: z.string().trim().optional(),
  consent: z.literal(true, {
    message: "Необходимо согласие на обработку персональных данных",
  }),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
