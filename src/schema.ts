import { z } from 'zod';

export const formSchema = z
  .object({
    // Etapa 1 — Dados pessoais
    name: z.string().min(3, 'Informe seu nome completo'),
    email: z.string().email('E-mail inválido'),
    birthDate: z.string().refine(value => {
      if (!value) return false;
      const age = (Date.now() - new Date(value).getTime()) / (1000 * 60 * 60 * 24 * 365.25);
      return age >= 16;
    }, 'Você precisa ter pelo menos 16 anos'),

    // Etapa 2 — Endereço
    cep: z.string().regex(/^\d{5}-?\d{3}$/, 'CEP inválido (formato 00000-000)'),
    street: z.string().min(3, 'Informe o endereço'),
    city: z.string().min(2, 'Informe a cidade'),
    state: z.string().length(2, 'Use a sigla do estado (ex: SP)'),

    // Etapa 3 — Conta
    username: z.string().min(4, 'O usuário precisa ter pelo menos 4 caracteres'),
    password: z.string().min(8, 'A senha precisa ter pelo menos 8 caracteres'),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export type FormData = z.infer<typeof formSchema>;

export const STEP_FIELDS: Record<number, (keyof FormData)[]> = {
  0: ['name', 'email', 'birthDate'],
  1: ['cep', 'street', 'city', 'state'],
  2: ['username', 'password', 'confirmPassword'],
};

export const STEP_LABELS = ['Dados pessoais', 'Endereço', 'Conta'];
