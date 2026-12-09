import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Copy, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import emailjs from '@emailjs/browser';
import { portfolio } from '../../data/portfolio';
import { Reveal } from '../ui/Reveal';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Enter a valid email address.'),
  reason: z.string().min(1, 'Choose a reason for contacting me.'),
  message: z.string().min(20, 'Share at least 20 characters.'),
  website: z.string().max(0),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState('IST --:--');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', reason: '', message: '', website: '' },
  });

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date()) + ' IST',
      );
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);

  async function submit(data: FormData) {
    try {
      const SERVICE_ID = 'service_s76m18q';
      const TEMPLATE_ID = 'template_9rgr318';
      const PUBLIC_KEY = 'LU_DfnuKId-Ox_s3I';

      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          reason: data.reason,
          message: data.message,
        },
        PUBLIC_KEY
      );

      toast.success('Message sent successfully!');
      reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please try again later.');
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(portfolio.person.email);
    setCopied(true);
    toast.success('Email copied');
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="contact" className="section contact-section" data-theme="dark">
      <div className="contact-fragments" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="section-shell contact">
        <Reveal className="contact-intro">
          <p className="eyebrow">06 / CONTACT</p>
          <h2>LET’S CONNECT ABOUT FRONTEND OPPORTUNITIES.</h2>
          <p>
            Share the role, application, or frontend challenge you have in mind. I’ll respond by
            email with the next step.
          </p>
          <div className="availability">
            <i />
            <span>{portfolio.person.availability}</span>
          </div>
          <div className="email-row">
            <a href={`mailto:${portfolio.person.email}`}>{portfolio.person.email}</a>
            <button onClick={copy} aria-label="Copy email">
              {copied ? <Check /> : <Copy />}
            </button>
          </div>
          <div className="contact-socials">
            {portfolio.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
            <a
              href="/Resume/Yash_Pratap_Singh_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Yash Pratap Singh résumé in a new tab"
            >
              View résumé ↗
            </a>
          </div>
          <div className="local-time mono">
            <span>LOCAL TIME / INDIA</span>
            <strong>{time}</strong>
          </div>
        </Reveal>
        <Reveal className="form-wrap">
          <div className="form-chrome mono">
            <span>NEW_OPPORTUNITY.JSON</span>
            <span>READY</span>
          </div>
          <form onSubmit={handleSubmit(submit)} noValidate>
            <div className="field-row">
              <Field label="Your name" error={errors.name?.message}>
                <input {...register('name')} autoComplete="name" placeholder="Alex Morgan" />
              </Field>
              <Field label="Email address" error={errors.email?.message}>
                <input
                  {...register('email')}
                  type="email"
                  autoComplete="email"
                  placeholder="alex@company.com"
                />
              </Field>
            </div>
            <Field label="Reason for contact" error={errors.reason?.message}>
              <select {...register('reason')} defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                {portfolio.contact.reasons.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </Field>
            <Field label="Message" error={errors.message?.message}>
              <textarea
                {...register('message')}
                rows={5}
                placeholder="Share the role, collaboration, or frontend work you would like to discuss…"
              />
            </Field>
            <input
              {...register('website')}
              className="honeypot"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <button className="button submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'} <Send />
            </button>
            <p className="form-note">
              This message will be sent directly to my inbox securely.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}