import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Band, PageHeader } from '@/components/ui/section-heading'
import { labMetadata } from '@/data/realmData'
import { cn } from '@/lib/utils'

type Fields = { name: string; email: string; affiliation: string; message: string }
type Errors = Partial<Record<'name' | 'email', string>>

const EMPTY: Fields = { name: '', email: '', affiliation: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (!f.name.trim()) e.name = 'Please enter your name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  return e
}

const fieldClass =
  'w-full rounded-sm border border-input bg-white px-3 py-2.5 text-base text-foreground focus:border-navy aria-invalid:border-destructive'

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

/** There is no backend: on submit it opens the visitor's email app with the message filled in. */
function ContactForm() {
  const uid = useId()
  const [fields, setFields] = useState<Fields>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({})
  const [sent, setSent] = useState(false)
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    affiliation: `${uid}-affiliation`,
    message: `${uid}-message`,
  }

  const set = (key: keyof Fields) => (value: string) => {
    const next = { ...fields, [key]: value }
    setFields(next)
    if (touched[key]) setErrors(validate(next))
  }
  const blur = (key: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors(validate(fields))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    setTouched({ name: true, email: true })
    const first = (['name', 'email'] as const).find((k) => found[k])
    if (first) {
      document.getElementById(ids[first])?.focus()
      return
    }
    const subject = `[${labMetadata.acronym}] Message from ${fields.name.trim()}`
    const lines = [`Name: ${fields.name.trim()}`, `Email: ${fields.email.trim()}`]
    if (fields.affiliation.trim()) lines.push(`Affiliation: ${fields.affiliation.trim()}`)
    if (fields.message.trim()) lines.push('', fields.message.trim())
    const body = lines.join('\n')
    window.location.href = `mailto:${labMetadata.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const errorProps = (key: 'name' | 'email') =>
    touched[key] && errors[key]
      ? { 'aria-invalid': true as const, 'aria-describedby': `${ids[key]}-error` }
      : { 'aria-invalid': false as const }

  if (sent) {
    return (
      <div role="status" className="flex flex-col gap-3 py-4">
        <p className="font-semibold">Your email app should now be open with the message.</p>
        <p className="leading-relaxed text-muted-foreground">
          If it didn't open, write to{' '}
          <a href={`mailto:${labMetadata.contactEmail}`} className="link break-all">
            {labMetadata.contactEmail}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setFields(EMPTY)
            setErrors({})
            setTouched({})
            setSent(false)
          }}
          className="link self-start cursor-pointer"
        >
          Start again
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id={ids.name} label="Name" error={touched.name ? errors.name : undefined}>
          <input
            id={ids.name}
            name="name"
            autoComplete="name"
            className={fieldClass}
            value={fields.name}
            onChange={(e) => set('name')(e.target.value)}
            onBlur={blur('name')}
            {...errorProps('name')}
          />
        </Field>
        <Field id={ids.email} label="Email" error={touched.email ? errors.email : undefined}>
          <input
            id={ids.email}
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            value={fields.email}
            onChange={(e) => set('email')(e.target.value)}
            onBlur={blur('email')}
            {...errorProps('email')}
          />
        </Field>
      </div>
      <Field id={ids.affiliation} label="Organisation" optional>
        <input
          id={ids.affiliation}
          name="affiliation"
          autoComplete="organization"
          className={fieldClass}
          value={fields.affiliation}
          onChange={(e) => set('affiliation')(e.target.value)}
        />
      </Field>
      <Field id={ids.message} label="Message" optional>
        <textarea
          id={ids.message}
          name="message"
          rows={4}
          className={cn(fieldClass, 'resize-y')}
          value={fields.message}
          onChange={(e) => set('message')(e.target.value)}
        />
      </Field>
      <button type="submit" className="btn btn-navy self-start">
        Open in my email app
      </button>
      <p className="text-sm text-muted-foreground">This page does not send anything itself. You can edit the email before sending.</p>
    </form>
  )
}

export function ContactPage() {
  const mailto = `mailto:${labMetadata.contactEmail}`

  return (
    <>
      <PageHeader title="Contact us" intro="Write to us by email or with the form below." />
      <Band tone="grey">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.5fr]">
          <section aria-labelledby="address-title" className="card self-start overflow-hidden">
            <div className="bg-linear-to-br from-navy to-navy-2 px-6 py-5">
              <h2 id="address-title" className="text-xl font-semibold text-white">
                REALM, BITS Pilani
              </h2>
            </div>
            <dl className="flex flex-col gap-5 p-6">
              <div>
                <dt className="eyebrow">Address</dt>
                <dd className="mt-1">
                  <address className="not-italic">
                    {labMetadata.department}
                    <br />
                    {labMetadata.institution}
                    <br />
                    {labMetadata.location}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Email</dt>
                <dd className="mt-1">
                  <a href={mailto} className="link break-all">
                    {labMetadata.contactEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Institute</dt>
                <dd className="mt-1">
                  <a href={labMetadata.institutionUrl} target="_blank" rel="noopener noreferrer" className="link">
                    bits-pilani.ac.in
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          <section id="contact" aria-labelledby="contact-title" className="card p-6 md:p-8">
            <p className="eyebrow">Get in touch</p>
            <h2 id="contact-title" className="mt-1 mb-6 text-2xl font-bold">
              Send us a message
            </h2>
            <ContactForm />
          </section>
        </div>
      </Band>
    </>
  )
}
