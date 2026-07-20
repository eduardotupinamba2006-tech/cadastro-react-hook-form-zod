# Cadastro Multi-etapas — React Hook Form + Zod

Formulário de cadastro em 3 etapas (dados pessoais, endereço e conta) com validação por schema, construído com **React Hook Form** para o gerenciamento do formulário e **Zod** para as regras de validação.

## Como funciona

- **`schema.ts`** define um único `z.object({...})` com todos os campos das 3 etapas, incluindo um `.refine()` que compara `password` e `confirmPassword` — a mensagem de erro desse `refine` é atribuída ao campo `confirmPassword` via `path: ['confirmPassword']`.
- **`zodResolver(formSchema)`** conecta o schema do Zod ao `useForm` do React Hook Form: toda vez que um campo é validado, é o Zod (não o React Hook Form) quem decide se o valor é válido e qual mensagem de erro mostrar.
- **Validação por etapa**: em vez de validar o formulário inteiro de uma vez, o botão "Próximo" chama `methods.trigger(STEP_FIELDS[step])` — isso valida **apenas os campos da etapa atual** contra o schema completo, e só avança se todos passarem. Isso permite formulários longos sem sobrecarregar o usuário com erros de campos que ele ainda nem viu.
- **`FormProvider`** + **`useFormContext()`** evitam ter que passar `register` e `errors` como props manualmente para cada `FormField` — qualquer componente dentro do `FormProvider` acessa o mesmo estado do formulário diretamente.
- `register(name)` conecta cada `<input>` ao React Hook Form **sem re-renderizar o componente a cada tecla digitada** (diferente de um `useState` por campo) — o RHF usa refs não controlados por padrão, o que o torna mais performático em formulários grandes.

## Funcionalidades
- 3 etapas com indicador de progresso visual
- Validação de e-mail, CEP (regex), idade mínima e senha/confirmação
- Impede avançar de etapa com campos inválidos
- Tela de sucesso com resumo dos dados ao concluir

## Tecnologias
- React + TypeScript
- React Hook Form
- Zod + `@hookform/resolvers`

## Como rodar
```bash
npm install
npm run dev
```
