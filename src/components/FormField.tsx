import { useFormContext } from 'react-hook-form';
import type { FormData } from '../schema';

interface Props {
  name: keyof FormData;
  label: string;
  type?: string;
  placeholder?: string;
}

export function FormField({ name, label, type = 'text', placeholder }: Props) {
  const { register, formState: { errors } } = useFormContext<FormData>();
  const error = errors[name];

  return (
    <label className="form-field">
      <span>{label}</span>
      <input type={type} placeholder={placeholder} {...register(name)} className={error ? 'has-error' : ''} />
      {error && <span className="error-msg">{error.message as string}</span>}
    </label>
  );
}
