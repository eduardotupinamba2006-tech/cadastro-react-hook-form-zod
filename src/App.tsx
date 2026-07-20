import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { formSchema, STEP_FIELDS } from './schema';
import type { FormData } from './schema';
import { StepIndicator } from './components/StepIndicator';
import { Step1PersonalInfo } from './components/Step1PersonalInfo';
import { Step2Address } from './components/Step2Address';
import { Step3Account } from './components/Step3Account';
import './App.css';

const STEPS = [Step1PersonalInfo, Step2Address, Step3Account];

function App() {
  const [step, setStep] = useState(0);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const methods = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '', email: '', birthDate: '',
      cep: '', street: '', city: '', state: '',
      username: '', password: '', confirmPassword: '',
    },
  });

  async function handleNext() {
    const valid = await methods.trigger(STEP_FIELDS[step]);
    if (valid) setStep(s => Math.min(s + 1, STEPS.length - 1));
  }

  function handleBack() {
    setStep(s => Math.max(s - 1, 0));
  }

  function onSubmit(data: FormData) {
    setSubmittedData(data);
  }

  if (submittedData) {
    return (
      <div className="page">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h1>Cadastro concluído!</h1>
          <p>Bem-vindo(a), <strong>{submittedData.name}</strong>.</p>
          <div className="summary">
            <div><span>E-mail</span><strong>{submittedData.email}</strong></div>
            <div><span>Cidade</span><strong>{submittedData.city} - {submittedData.state}</strong></div>
            <div><span>Usuário</span><strong>{submittedData.username}</strong></div>
          </div>
        </div>
      </div>
    );
  }

  const StepComponent = STEPS[step];

  return (
    <div className="page">
      <header>
        <h1>📝 Cadastro em 3 etapas</h1>
        <p>Formulário construído com <strong>React Hook Form</strong> + <strong>Zod</strong> — validação por etapa antes de avançar.</p>
      </header>

      <StepIndicator currentStep={step} />

      <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(onSubmit)} className="signup-form">
          <StepComponent />

          <div className="form-actions">
            {step > 0 && <button type="button" className="btn-secondary" onClick={handleBack}>Voltar</button>}
            {step < STEPS.length - 1 ? (
              <button type="button" className="btn-primary" onClick={handleNext}>Próximo</button>
            ) : (
              <button type="submit" className="btn-primary">Concluir cadastro</button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
}

export default App;
