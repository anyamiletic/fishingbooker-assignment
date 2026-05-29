import { z } from 'zod';

export const customerSchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required'),
  lastName: z.string().trim().min(1, 'Last name is required'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Enter a valid email'),
  phone: z
    .string()
    .trim()
    .min(7, 'Enter a valid phone number')
    .regex(/^[+\d][\d\s\-()]*$/, 'Phone number contains invalid characters'),
});

export const cardSchema = z.object({
  number: z
    .string()
    .transform((v) => v.replace(/\s/g, ''))
    .pipe(z.string().regex(/^\d{13,19}$/, 'Enter a valid card number')),
  holder: z.string().trim().min(1, 'Cardholder name is required'),
  expiry: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Use MM/YY format')
    .refine((v) => {
      const [mm, yy] = v.split('/').map((n) => Number(n));
      const now = new Date();
      const expYear = 2000 + yy;
      const expMonth = mm;
      const expEnd = new Date(expYear, expMonth, 0, 23, 59, 59);
      return expEnd >= now;
    }, 'Card expired'),
  cvc: z.string().regex(/^\d{3,4}$/, 'Enter the CVC'),
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
export type CardFormValues = z.infer<typeof cardSchema>;
