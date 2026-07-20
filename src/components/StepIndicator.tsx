import { STEP_LABELS } from '../schema';

interface Props {
  currentStep: number;
}

export function StepIndicator({ currentStep }: Props) {
  return (
    <div className="step-indicator">
      {STEP_LABELS.map((label, index) => (
        <div key={label} className={`step ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'done' : ''}`}>
          <span className="step-circle">{index < currentStep ? '✓' : index + 1}</span>
          <span className="step-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
