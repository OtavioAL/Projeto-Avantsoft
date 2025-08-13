import z from 'zod';

export const signInSchema = z.object({
  email: z.string().email({ message: 'Email inválido' }),
  password: z.string().min(6, { message: 'Senha inválida' }),
  remember: z.boolean().optional(),
});
export type SignInForm = z.infer<typeof signInSchema>;
