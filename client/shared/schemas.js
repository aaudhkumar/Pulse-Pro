import { z } from "zod";

const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

const expiresAtWithinOneYear = (val) => {
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return false;
  const now = new Date();
  const maxDate = new Date(now.getTime() + ONE_YEAR_MS);
  return d > now && d <= maxDate;
};

export const registerSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username too long")
    .regex(/^[a-zA-Z0-9_]+$/, "Only alphanumeric and underscores allowed"),
  email: z.string().email("Invalid email format").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain an uppercase letter")
    .regex(/[0-9]/, "Must contain a number"),
});

export const loginSchema = z.object({
  identifier: z.string().min(1, "Identifier is required"),
  password: z.string().min(1, "Password is required"),
});

const optionSchema = z.object({
  text: z.string().min(1, "Option text cannot be empty").max(200),
  uid: z.string().optional(),
});

const questionSchema = z.object({
  text: z.string().min(2, "Question is too short").max(500),
  isMandatory: z.boolean().default(true),
  options: z
  .array(optionSchema)
  .min(3, "Minimum 3 options required"),
});

export const pollSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100),
  description: z.string().max(1000).optional(),
  questions: z
    .array(questionSchema)
    .min(1, "Poll must have at least one question"),
  settings: z.object({
    isAnonymous: z.boolean().default(false),
    requireAuth: z.boolean().default(true),
    expiresAt: z.string().refine(expiresAtWithinOneYear, {
      message: "Expiry must be in the future and within one year",
    }),
  }),
});

const createPollFormQuestionSchema = z.object({
  text: z.string().min(2, "Question is too short").max(500),
  isMandatory: z.boolean().default(true),
  options: z
  .array(optionSchema)
  .min(3, "Each question needs at least 3 options"),
});

export const createPollFormSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters").max(100),
  description: z.string().max(1000).optional(),
  questions: z
    .array(createPollFormQuestionSchema)
    .min(1, "Poll must have at least one question"),
  settings: z.object({
    isAnonymous: z.boolean().default(false),
    requireAuth: z.boolean().default(true),
    expiresAt: z
      .string()
      .min(1, "Expiry is required")
      .refine(expiresAtWithinOneYear, {
        message: "Expiry must be in the future and within one year",
      }),
  }),
});

export const voteSchema = z.object({
  answers: z
    .array(
      z.object({
        questionId: z.string().min(1, "Question ID is required"),
        optionId: z.string().min(1, "Option ID is required"),
      }),
    )
    .min(1, "You must answer at least one question"),
});
