import { FormField } from './FormField';

export function Step3Account() {
  return (
    <div className="step-panel">
      <h2>Conta</h2>
      <FormField name="username" label="Nome de usuário" placeholder="Ex: maria.souza" />
      <FormField name="password" label="Senha" type="password" placeholder="Mínimo 8 caracteres" />
      <FormField name="confirmPassword" label="Confirmar senha" type="password" placeholder="Repita a senha" />
    </div>
  );
}
