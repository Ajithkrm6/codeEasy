// Ready to use but not linked from anywhere. Open it at #login, #register or #forgot-password.
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useForgotPassword, useLogin, useRegister } from '../api/auth.js';
import MiniFlow from '../components/MiniFlow.jsx';
import { Button, Field, Logo } from '../components/ui/index.jsx';

const email = z.string().trim().min(1, 'Enter your email').pipe(z.email('Enter an email like name@example.com'));
export const loginSchema = z.object({ email, password: z.string().min(1, 'Enter your password') });
export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email,
  password: z.string().min(8, 'Use at least 8 characters').max(72, 'Use at most 72 characters').regex(/\d/, 'Add at least one number'),
  confirm: z.string().min(1, 'Type the password again'),
}).refine(d => d.password === d.confirm, { path: ['confirm'], message: 'The two passwords are different' });
export const forgotSchema = z.object({ email });

const MODES = {
  login: { title: 'Welcome back', text: 'Sign in to pick up where you stopped.', button: 'Sign in', schema: loginSchema, values: { email: '', password: '' } },
  register: { title: 'Create your account', text: 'Keep your progress on every device.', button: 'Create account', schema: registerSchema, values: { name: '', email: '', password: '', confirm: '' } },
  'forgot-password': { title: 'Reset your password', text: 'We will email you a link to choose a new one.', button: 'Send reset link', schema: forgotSchema, values: { email: '' } },
};
const LINK = 'inline-flex min-h-11 items-center font-medium text-brand underline-offset-4 hover:underline';

export default function Auth({ mode }) {
  const m = MODES[mode];
  const actions = { login: useLogin(), register: useRegister(), 'forgot-password': useForgotPassword() };
  const action = actions[mode];
  const [visible, setVisible] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(m.schema), defaultValues: m.values, mode: 'onTouched' });
  const field = name => ({ ...register(name), error: errors[name]?.message });
  const submit = handleSubmit(({ confirm, ...body }) => action.mutate(body, { onSuccess: () => { if (mode !== 'forgot-password') location.hash = ''; } }));
  const type = visible ? 'text' : 'password';
  const toggle = <button type="button" onClick={() => setVisible(!visible)} className="-my-3 min-h-11 px-1 font-medium text-brand">{visible ? 'Hide' : 'Show'}</button>;

  return (
    <div className="grid min-h-screen min-[900px]:grid-cols-2">
      <main className="flex flex-col bg-surface p-6 sm:p-10">
        <a href="#" className="self-start"><Logo /></a>
        <div className="m-auto w-full max-w-sm py-10">
          <h1 className="text-3xl font-semibold">{m.title}</h1>
          <p className="mt-2 text-mute">{m.text}</p>
          <form noValidate onSubmit={submit} className="mt-7 space-y-4">
            {mode === 'register' && <Field label="Name" autoComplete="name" {...field('name')} />}
            <Field label="Email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" {...field('email')} />
            {mode !== 'forgot-password' && <Field label="Password" type={type} action={toggle} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} hint={mode === 'register' ? 'At least 8 characters with a number' : undefined} {...field('password')} />}
            {mode === 'register' && <Field label="Confirm password" type={type} autoComplete="new-password" {...field('confirm')} />}
            {action.isError && <p role="alert" className="rounded-lg bg-bad-soft px-3.5 py-2.5 text-[15px] text-bad">{action.error.message}</p>}
            {action.isSuccess && mode === 'forgot-password' && <p role="status" className="rounded-lg bg-ok-soft px-3.5 py-2.5 text-[15px] text-ok">If that email has an account, a reset link is on its way.</p>}
            <Button type="submit" disabled={action.isPending} className="w-full">{action.isPending ? 'One moment' : m.button}</Button>
          </form>
          <div className="mt-4 text-[15px]">
            {mode === 'login' && <><a href="#forgot-password" className={LINK}>Forgot your password?</a><p className="text-mute">New here? <a href="#register" className={LINK}>Create an account</a></p></>}
            {mode !== 'login' && <p className="text-mute">{mode === 'register' ? 'Already have an account?' : 'Remembered it?'} <a href="#login" className={LINK}>Sign in</a></p>}
          </div>
        </div>
      </main>
      <aside className="relative isolate hidden flex-col justify-center gap-12 overflow-hidden bg-[#1b1850] p-12 text-white min-[900px]:flex">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(80%_70%_at_100%_0%,#4f46e5,transparent_65%),radial-gradient(70%_60%_at_20%_110%,#0284c7,transparent_65%)]" />
        <MiniFlow stops={[['Your code', 'price * qty'], ['total', '300'], ['Console', '300']]} />
        <p className="mx-auto max-w-sm text-center text-2xl/snug font-medium text-balance">Watch every value move, then write the code yourself.</p>
      </aside>
    </div>
  );
}
