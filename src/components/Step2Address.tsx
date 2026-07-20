import { FormField } from './FormField';

export function Step2Address() {
  return (
    <div className="step-panel">
      <h2>Endereço</h2>
      <FormField name="cep" label="CEP" placeholder="00000-000" />
      <FormField name="street" label="Endereço" placeholder="Rua, número" />
      <div className="field-row">
        <FormField name="city" label="Cidade" placeholder="Sua cidade" />
        <FormField name="state" label="Estado (UF)" placeholder="SP" />
      </div>
    </div>
  );
}
