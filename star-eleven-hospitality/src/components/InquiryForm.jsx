import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, AlertCircle, LoaderCircle, Upload } from 'lucide-react'

const shared = {
  fullName: { label: 'Full name', required: true },
  phone: { label: 'Phone number', required: true, type: 'tel', pattern: /^[+\d][\d\s()-]{7,18}$/, help: 'Enter a valid phone number.' },
  email: { label: 'Email', required: true, type: 'email', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, help: 'Enter a valid email address.' },
}
const employerFields = {
  fullName: shared.fullName, companyName: { label: 'Company name', required: true }, businessEmail: { ...shared.email, label: 'Business email' }, phone: shared.phone,
  industry: { label: 'Industry', required: true, type: 'select', options: ['Hotels and Resorts', 'Restaurants and Catering', 'Corporate Offices', 'Retail', 'Warehousing and Logistics', 'Manufacturing', 'Hospitals and Institutions', 'Events and Banquets', 'Other'] },
  roles: { label: 'Required job roles', required: true }, workers: { label: 'Number of workers', required: true, type: 'number', min: 1 }, location: { label: 'Work location', required: true },
  employmentType: { label: 'Employment type', required: true, type: 'select', options: ['Permanent', 'Temporary', 'Contract', 'Not decided'] }, joiningDate: { label: 'Expected joining date', type: 'date' }, message: { label: 'Additional details', type: 'textarea' },
}
const candidateFields = {
  fullName: shared.fullName, phone: shared.phone, email: shared.email, city: { label: 'Current city', required: true }, desiredRole: { label: 'Desired role', required: true },
  experience: { label: 'Experience level', required: true, type: 'select', options: ['Fresher', 'Less than 1 year', '1–3 years', '3–5 years', '5+ years'] }, preferredLocation: { label: 'Preferred work location', required: true },
  availability: { label: 'Availability', required: true, type: 'select', options: ['Immediately', 'Within 15 days', 'Within 30 days', 'More than 30 days'] }, resume: { label: 'Resume', type: 'file' }, message: { label: 'Additional details', type: 'textarea' },
}
const contactFields = { fullName: shared.fullName, email: shared.email, phone: shared.phone, subject: { label: 'Subject', required: true }, message: { label: 'Message', required: true, type: 'textarea' } }

export default function InquiryForm({ type }) {
  const fields = type === 'employer' ? employerFields : type === 'candidate' ? candidateFields : contactFields
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const reduce = useReducedMotion()
  const endpoint = import.meta.env.VITE_FORMS_API_URL
  const validate = () => {
    const next = {}
    Object.entries(fields).forEach(([key, field]) => { const value = values[key]; if (field.required && !String(value || '').trim()) next[key] = `${field.label} is required.`; else if (value && field.pattern && !field.pattern.test(value)) next[key] = field.help; else if (field.type === 'number' && value && Number(value) < field.min) next[key] = `Enter ${field.min} or more.` })
    if (!values.consent) next.consent = 'Consent is required to continue.'
    setErrors(next); return Object.keys(next).length === 0
  }
  const submit = async (event) => {
    event.preventDefault(); setStatus('idle'); if (values.website) return; if (!validate()) { setStatus('invalid'); return }
    setStatus('loading')
    if (!endpoint) { await new Promise(r => setTimeout(r, 500)); setStatus('demo'); return }
    try {
      const payload = new FormData(event.currentTarget)
      const response = await fetch(endpoint, { method: 'POST', body: payload })
      if (!response.ok) throw new Error('Request failed')
      setStatus('success'); setValues({}); event.currentTarget.reset()
    } catch { setStatus('failure') }
  }
  const update = (event) => { const { name, value, checked, type: inputType, files } = event.target; setValues(v => ({ ...v, [name]: inputType === 'checkbox' ? checked : inputType === 'file' ? files?.[0]?.name || '' : value })); setErrors(e => ({ ...e, [name]: undefined })) }
  return <form onSubmit={submit} noValidate className="rounded-3xl border border-stone-200 bg-white p-5 shadow-soft sm:p-8" aria-describedby="form-mode-note">
    <div id="form-mode-note" className="mb-7 flex gap-3 rounded-xl border border-gold/30 bg-beige/60 p-4 text-sm leading-6 text-ink/75"><AlertCircle className="mt-0.5 shrink-0 text-gold-dark" size={19} /><p><strong>Demo submission mode:</strong> this form validates locally but does not transmit or store your information until a secure form API is configured.</p></div>
    <div className="grid gap-5 sm:grid-cols-2">{Object.entries(fields).map(([name, field]) => <FormField key={name} name={name} field={field} value={values[name] || ''} error={errors[name]} onChange={update} />)}</div>
    <div className="sr-only" aria-hidden="true"><label htmlFor={`${type}-website`}>Website</label><input id={`${type}-website`} name="website" tabIndex="-1" autoComplete="off" onChange={update} /></div>
    <div className="mt-6"><label className="flex cursor-pointer items-start gap-3 text-sm leading-6"><input type="checkbox" name="consent" checked={Boolean(values.consent)} onChange={update} className="mt-1 h-5 w-5 rounded border-stone-300 accent-gold-dark" /><span>I consent to the use of these details to review and coordinate this {type === 'employer' ? 'staffing request' : type === 'candidate' ? 'profile' : 'enquiry'}. I understand this demo does not submit data.</span></label>{errors.consent && <p className="error" role="alert">{errors.consent}</p>}</div>
    <motion.button whileHover={reduce ? {} : { y: -2 }} whileTap={reduce ? {} : { scale: .98 }} disabled={status === 'loading'} className="btn-primary mt-7 min-w-48 disabled:cursor-wait disabled:opacity-70" type="submit">{status === 'loading' && <LoaderCircle className="animate-spin" size={18} />}{type === 'employer' ? 'Review manpower request' : type === 'candidate' ? 'Review my profile' : 'Review enquiry'}</motion.button>
    <AnimatePresence mode="wait">{status === 'demo' && <Feedback key="demo" icon={CheckCircle2} tone="gold" text="Your entries passed validation. Nothing was sent or stored because this website is in demo mode." />}{status === 'success' && <Feedback key="success" icon={CheckCircle2} tone="green" text="Your information was submitted successfully." />}{status === 'failure' && <Feedback key="failure" icon={AlertCircle} tone="red" text="Submission could not be completed. Please try again or use the configured business contact details." />}{status === 'invalid' && <Feedback key="invalid" icon={AlertCircle} tone="red" text="Please correct the highlighted fields and try again." />}</AnimatePresence>
  </form>
}

function FormField({ name, field, value, error, onChange }) {
  const id = `field-${name}`
  const common = { id, name, value, onChange, className: 'field', 'aria-invalid': Boolean(error), 'aria-describedby': error ? `${id}-error` : undefined }
  return <div className={field.type === 'textarea' || field.type === 'file' ? 'sm:col-span-2' : ''}><label className="label" htmlFor={id}>{field.label}{field.required && <span className="text-red-700" aria-hidden="true"> *</span>}</label>
    {field.type === 'select' ? <select {...common}><option value="">Select an option</option>{field.options.map(o => <option key={o}>{o}</option>)}</select> : field.type === 'textarea' ? <textarea {...common} rows="4" /> : field.type === 'file' ? <label className="mt-2 flex min-h-24 cursor-pointer items-center justify-center gap-3 rounded-xl border border-dashed border-stone-300 bg-ivory px-4 text-center text-sm text-slate hover:border-gold"><Upload size={20} /><span>{value || 'Choose a PDF, DOC or DOCX resume'}</span><input id={id} name={name} type="file" accept=".pdf,.doc,.docx" onChange={onChange} className="sr-only" /></label> : <input {...common} type={field.type || 'text'} min={field.min} />}
    {error && <p id={`${id}-error`} className="error" role="alert">{error}</p>}</div>
}

function Feedback({ icon: Icon, tone, text }) { const colors = tone === 'red' ? 'border-red-200 bg-red-50 text-red-800' : tone === 'green' ? 'border-green-200 bg-green-50 text-green-800' : 'border-gold/30 bg-beige text-ink'; return <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite" className={`mt-5 flex gap-3 rounded-xl border p-4 text-sm ${colors}`}><Icon size={19} className="shrink-0" />{text}</motion.div> }
