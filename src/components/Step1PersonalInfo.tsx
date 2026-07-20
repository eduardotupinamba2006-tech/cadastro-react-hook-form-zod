import { FormField } from './FormField';

export function Step1PersonalInfo() {
  return (
    <div className="step-panel">
      <h2>Dados pessoais</h2>
      <FormField name="name" label="Nome completo" placeholder="Ex: Maria Souza" />
      <FormField name="email" label="E-mail" type="email" placeholder="voce@email.com" />
      <FormField name="birthDate" label="Data de nascimento" type="date" />
    </div>
  );
}
