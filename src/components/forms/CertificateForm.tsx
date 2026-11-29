'use client'

import { useTranslations } from 'next-intl'
import { useActionState, useId, useState } from 'react'

import { type CertificateFormState, submitCertificate } from '@/app/(frontend)/[locale]/volunteering/actions'
import { cn } from '@/lib/utils'

import { buttonClasses } from '../ui/Button'
import { Check, FileText, Upload } from '../ui/Icons'

type Opportunity = { id: number; title: string }

const input =
  'block w-full rounded-xl border-0 bg-white px-4 py-3 text-[15px] text-navy-950 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-accent-500 focus:outline-none'

export function CertificateForm({ opportunities }: { opportunities: Opportunity[] }) {
  const t = useTranslations('volunteering.form')
  const [state, action, pending] = useActionState<CertificateFormState, FormData>(submitCertificate, { status: 'idle' })
  const [fileName, setFileName] = useState<string | null>(null)
  const id = useId()

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center rounded-2xl bg-emerald-50 p-10 text-center ring-1 ring-emerald-200">
        <span className="grid size-14 place-items-center rounded-full bg-emerald-600 text-white">
          <Check width={28} />
        </span>
        <p className="mt-5 text-lg font-semibold text-emerald-900">{t('success')}</p>
      </div>
    )
  }

  const field = (name: string) => `${id}-${name}`

  return (
    <form action={action} className="grid gap-5" noValidate={false}>
      {/* Honeypot for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
        <Field label={t('studentName')} htmlFor={field('name')} required>
          <input id={field('name')} name="studentName" required maxLength={120} autoComplete="name" className={input} />
        </Field>
        <Field label={t('grade')} htmlFor={field('grade')} required>
          <input id={field('grade')} name="grade" required maxLength={20} placeholder={t('gradePlaceholder')} className={input} />
        </Field>
      </div>

      {opportunities.length > 0 && (
        <Field label={t('opportunity')} htmlFor={field('opportunity')}>
          <select id={field('opportunity')} name="opportunity" className={input} defaultValue="">
            <option value="">{t('opportunityNone')}</option>
            {opportunities.map((o) => (
              <option key={o.id} value={o.id}>
                {o.title}
              </option>
            ))}
          </select>
        </Field>
      )}

      <Field label={t('activity')} htmlFor={field('activity')} required>
        <input id={field('activity')} name="activity" required maxLength={200} placeholder={t('activityPlaceholder')} className={input} />
      </Field>

      <div className="grid gap-5 sm:grid-cols-[1fr_110px_170px]">
        <Field label={t('organization')} htmlFor={field('org')}>
          <input id={field('org')} name="organization" maxLength={200} className={input} />
        </Field>
        <Field label={t('hours')} htmlFor={field('hours')}>
          <input id={field('hours')} name="hours" type="number" min={0} max={1000} inputMode="numeric" className={input} />
        </Field>
        <Field label={t('issueDate')} htmlFor={field('date')}>
          <input id={field('date')} name="issueDate" type="date" className={input} />
        </Field>
      </div>

      <Field label={t('contact')} htmlFor={field('contact')} hint={t('contactHint')}>
        <input id={field('contact')} name="contact" maxLength={100} autoComplete="tel" className={input} />
      </Field>

      <Field label={t('file')} htmlFor={field('file')} hint={t('fileHint')} required>
        <label
          htmlFor={field('file')}
          className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-slate-300 bg-white px-5 py-5 transition-colors hover:border-accent-500 hover:bg-navy-50"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-navy-900 text-white">{fileName ? <FileText /> : <Upload />}</span>
          <span className={cn('truncate text-[15px]', fileName ? 'font-medium text-navy-900' : 'text-slate-500')}>{fileName ?? t('file')}</span>
        </label>
        <input
          id={field('file')}
          name="file"
          type="file"
          required
          accept="application/pdf,image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
        />
      </Field>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
        <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 rounded border-slate-300 accent-navy-900" />
        {t('consent')}
      </label>

      {state.status === 'error' && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
          {t(`errors.${state.error}`)}
        </p>
      )}

      <button type="submit" disabled={pending} className={buttonClasses('primary', 'lg', 'w-full sm:w-auto sm:justify-self-start')}>
        {pending ? t('submitting') : t('submit')}
      </button>
    </form>
  )
}

function Field({ label, htmlFor, hint, required, children }: { label: string; htmlFor: string; hint?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}
