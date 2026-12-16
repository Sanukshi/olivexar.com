import { useState } from 'react';
import { contactPage } from '../data/contact';
import { Icon } from './ui';

const empty = { name: '', email: '', company: '', role: '', agents: '', message: '' };
const field = 'mt-1.5 block min-h-[48px] w-full rounded-2xl border bg-surface px-4 py-3 text-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30';

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid work email.';
  if (!v.company.trim()) e.company = 'Please enter your company.';
  if (!v.role) e.role = 'Please choose your role.';
  if (!v.agents) e.agents = 'Please choose a range.';
  if (v.message.trim().length < 10) e.message = 'Please tell us a little more (10+ characters).';
  return e;
}

export default function ContactForm() {
  const { form } = contactPage;
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => setValues((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    // TODO: send `values` to the backend (e.g. POST /api/contact) once available.
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-center rounded-card border border-line bg-white p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white"><Icon name="Check" className="h-7 w-7" /></span>
        <h2 className="mt-5 font-display text-2xl font-bold">Request received</h2>
        <p className="mt-2 max-w-sm text-muted">{form.success}</p>
        <button type="button" className="btn-outline-dark mt-6" onClick={() => { setValues(empty); setSent(false); }}>Send another</button>
      </div>
    );
  }

  const F = ({ name, label, children }) => (
    <div>
      <label htmlFor={`f-${name}`} className="text-sm font-medium">{label} <span className="text-accent-deep" aria-hidden="true">*</span></label>
      {children}
      {errors[name] && <p id={`f-${name}-err`} className="mt-1 text-xs text-red-700">{errors[name]}</p>}
    </div>
  );
  const a11y = (name) => ({
    id: `f-${name}`, name, value: values[name], onChange, required: true,
    'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `f-${name}-err` : undefined,
    className: `${field} ${errors[name] ? 'border-red-600' : 'border-line'}`,
  });

  return (
    <form id="demo" noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="rounded-card border border-line bg-white p-6 md:p-8">
      <h2 id="form-title" className="font-display text-2xl font-bold">{form.title}</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {F({ name: 'name', label: 'Full name', children: <input type="text" autoComplete="name" {...a11y('name')} /> })}
        {F({ name: 'email', label: 'Work email', children: <input type="email" autoComplete="email" {...a11y('email')} /> })}
        {F({ name: 'company', label: 'Company', children: <input type="text" autoComplete="organization" {...a11y('company')} /> })}
        {F({ name: 'role', label: 'Role', children: (
          <select {...a11y('role')}><option value="">Select your role</option>{form.roles.map((r) => <option key={r}>{r}</option>)}</select>
        ) })}
        <div className="sm:col-span-2">
          {F({ name: 'agents', label: 'Number of agents', children: (
            <select {...a11y('agents')}><option value="">Select a range</option>{form.agents.map((r) => <option key={r}>{r}</option>)}</select>
          ) })}
        </div>
        <div className="sm:col-span-2">
          {F({ name: 'message', label: 'Message', children: <textarea rows={5} {...a11y('message')} /> })}
        </div>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">Send request <Icon name="ArrowRight" className="h-4 w-4" /></button>
    </form>
  );
}
