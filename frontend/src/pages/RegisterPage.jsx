import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthShell from '../components/AuthShell.jsx';
import FormField from '../components/FormField.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { buttonClass, inputClass } from '../lib/ui.js';
import { getErrorMessage, getFieldErrors } from '../services/api.js';

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters';
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) errors.email = 'Enter a valid email address';
  if (form.password.length < 8) errors.password = 'Password must be at least 8 characters';
  else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
    errors.password = 'Password must include a letter and a number';
  if (form.confirm !== form.password) errors.confirm = 'Passwords do not match';
  return errors;
}

export default function RegisterPage() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = validate(form);
    setErrors(next);
    setFormError('');
    if (Object.keys(next).length) return;

    setSubmitting(true);
    try {
      const user = await register({ name: form.name.trim(), email: form.email.trim(), password: form.password });
      toast.success(`Welcome, ${user.name.split(' ')[0]}`);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setErrors(getFieldErrors(error));
      setFormError(getErrorMessage(error, 'Could not create account'));
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      description="Start tracking applications and interviews in one place."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary underline-offset-4 hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {formError && (
          <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {formError}
          </p>
        )}
        <FormField id="name" label="Full name" error={errors.name}>
          <input autoComplete="name" className={inputClass} value={form.name} onChange={set('name')} maxLength={60} />
        </FormField>
        <FormField id="email" label="Email" error={errors.email}>
          <input type="email" autoComplete="email" className={inputClass} value={form.email} onChange={set('email')} placeholder="you@example.com" />
        </FormField>
        <FormField id="password" label="Password" error={errors.password} hint="At least 8 characters, with a letter and a number">
          <input type="password" autoComplete="new-password" className={inputClass} value={form.password} onChange={set('password')} maxLength={128} />
        </FormField>
        <FormField id="confirm" label="Confirm password" error={errors.confirm}>
          <input type="password" autoComplete="new-password" className={inputClass} value={form.confirm} onChange={set('confirm')} maxLength={128} />
        </FormField>
        <button type="submit" disabled={submitting} className={buttonClass('primary', 'md', 'mt-2 w-full')}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>
    </AuthShell>
  );
}
