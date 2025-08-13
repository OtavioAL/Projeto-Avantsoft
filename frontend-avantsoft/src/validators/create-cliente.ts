import { z } from 'zod';

const MIN_DATE = new Date('1900-01-01');

export const createClientSchema = z.object({
  name: z.string().trim().min(3, 'O nome deve ter pelo menos 3 caracteres'),
  email: z.string().trim().email('E-mail inválido'),
  date: z
    .string()
    .refine((v) => !Number.isNaN(new Date(v).getTime()), 'Data inválida')
    .refine((v) => new Date(v) >= MIN_DATE, 'Data muito antiga')
    .refine((v) => new Date(v) <= new Date(), 'Data não pode ser no futuro'),
});

export type CreateClientForm = z.infer<typeof createClientSchema>;
