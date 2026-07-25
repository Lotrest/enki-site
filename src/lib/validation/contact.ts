import { z } from "zod";

const phoneField = z
  .string()
  .trim()
  .min(10, "Введите корректный номер телефона")
  .regex(/^[+()0-9\s-]+$/, "Введите корректный номер телефона");

export const chatFormSchema = z.object({
  name: z.string().trim().min(2, "Введите имя"),
  phone: phoneField,
});

export type ChatFormValues = z.infer<typeof chatFormSchema>;

export const feedbackFormSchema = z.object({
  name: z.string().trim().min(2, "Введите имя"),
  surname: z.string().trim().min(2, "Введите фамилию"),
  phone: phoneField,
  email: z.string().trim().email("Введите корректный email"),
  message: z.string().trim().min(1, "Опишите ваш вопрос или комментарий"),
  consent: z.literal(true, {
    message: "Необходимо согласие на обработку персональных данных",
  }),
});

export type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;
