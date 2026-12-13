import { z } from 'zod';

export const loginSchema = z.object({
  email: z
    .email('Enter a valid email address')
    .toLowerCase()
    .endsWith('@stud.noroff.no', 'Use your stud.noroff.no email'),
  password: z.string().min(1, 'Enter your password'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
