'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from './Icon';
import { useLocale } from './LocaleProvider';
import { PageHeading } from './PageHeading';
import { Reveal } from './Reveal';
import { site, type Dict } from '@/lib/data';
import type { IconName } from '@/lib/icons';

type Form = { name: string; email: string; company: string; message: string };
const EMPTY: Form = { name: '', email: '', company: '', message: '' };

function validate(f: Form, t: Dict) {
  const e: Partial<Record<'name' | 'email' | 'message', string>> = {};
  if (f.name.trim().length < 2) e.name = t.eName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = t.eEmail;
  if (f.message.trim().length < 10) e.message = t.eMessage;
  return e;
}

const channelCls = 'flex flex-wrap items-start gap-4 rounded-lg border border-line bg-glass p-6 transition-shadow duration-300 hover:shadow-md';
// min-h-11: these are standalone actions, so they get a full 44px touch target
const linkCls = 'inline-flex min-h-11 items-center gap-1.5 hover:underline';
const inputCls = 'box-border h-10 w-full rounded-md bg-bg px-3 py-2 font-[inherit] text-sm text-fg outline-none transition-[box-shadow,border-color] focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-bg';

function Channel({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className={channelCls}>
      <span className="grid size-12 flex-none place-items-center rounded-full bg-pri10">
        <Icon name={icon} size={22} />
      </span>
      {/* basis-40 (10rem): at large text sizes the text column drops under the icon instead of being squeezed */}
      <div className="flex min-w-0 flex-1 basis-40 flex-col gap-1">
        <h3 className="m-0 text-lg leading-[1.4] font-semibold">{title}</h3>
        {children}
      </div>
    </div>
  );
}

function ChannelLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${linkCls} text-sm font-medium`}>
      {children}
      <Icon name="arrowRight" size={14} />
    </a>
  );
}

function CopyEmail() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
    } catch {
      return; // permission denied or insecure context: the address stays visible beside the button
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button onClick={copy} className={`${linkCls} cursor-pointer`}>
      <Icon name={copied ? 'check' : 'copy'} size={14} />
      {copied ? t.copied : t.copy}
    </button>
  );
}

function ContactForm() {
  const { t } = useLocale();
  const [form, setForm] = useState<Form>(EMPTY);
  const [tried, setTried] = useState(false);
  const errs = tried ? validate(form, t) : {};

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (Object.keys(validate(form, t)).length) return;
    const name = form.name.trim();
    const company = form.company.trim();
    const body = `${form.message.trim()}\n\n${name} <${form.email.trim()}>${company ? `\n${t.mailCompany}: ${company}` : ''}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`${t.mailSubject}: ${name}`)}&body=${encodeURIComponent(body)}`;
  };

  const field = (k: 'name' | 'email' | 'message') => ({
    id: `cf-${k}`,
    name: k,
    value: form[k],
    onChange: set(k),
    'aria-invalid': !!errs[k],
    'aria-describedby': errs[k] ? `cf-${k}-err` : undefined,
  });
  const border = (k: 'name' | 'email' | 'message') => (errs[k] ? 'border-danger' : 'border-line');
  const label = (k: 'name' | 'email' | 'message') => `text-sm leading-none font-medium ${errs[k] ? 'text-danger' : 'text-fg'}`;
  const error = (k: 'name' | 'email' | 'message') =>
    errs[k] && <span id={`cf-${k}-err`} className="text-sm font-medium text-danger">{errs[k]}</span>;

  return (
    <>
      <div className="mb-6">
        <h3 className="m-0 text-2xl leading-[1.3] font-bold tracking-[-0.025em]">{t.formTitle}</h3>
        <p className="mt-2 text-mut">{t.formDesc}</p>
      </div>
      <form onSubmit={submit} noValidate className="flex flex-col gap-6">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="cf-name" className={label('name')}>{t.fName}</label>
            <input {...field('name')} type="text" placeholder={t.phName} className={`${inputCls} border ${border('name')}`} />
            {error('name')}
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="cf-email" className={label('email')}>{t.fEmail}</label>
            <input {...field('email')} type="text" placeholder={t.phEmail} className={`${inputCls} border ${border('email')}`} />
            {error('email')}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-company" className="text-sm leading-none font-medium">{t.fCompany}</label>
          <input id="cf-company" name="company" type="text" value={form.company} onChange={set('company')} placeholder={t.phCompany} className={`${inputCls} border border-line`} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="cf-message" className={label('message')}>{t.fMessage}</label>
          <textarea {...field('message')} placeholder={t.phMessage} className={`${inputCls} min-h-[150px] resize-y border leading-normal ${border('message')}`} />
          {error('message')}
        </div>
        <div className="flex flex-col gap-3">
          <button type="submit" className="btn btn-pri h-10 w-full cursor-pointer justify-center">
            <Icon name="send" />
            {t.submit}
          </button>
          <p className="m-0 text-center text-xs text-mut">{t.formHint}</p>
        </div>
      </form>
    </>
  );
}

export function ContactView() {
  const { t } = useLocale();

  return (
    <>
      <PageHeading title={t.contactTitle} desc={t.contactDesc} />
      <section className="px-6 pt-4 pb-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-12">
          <Reveal className="flex flex-col gap-8">
            <div>
              <h2 className="m-0 text-3xl leading-[1.2] font-bold tracking-[-0.025em]">{t.talkTitle}</h2>
              <p className="mt-2 text-lg leading-[1.6] text-mut">{t.talkDesc}</p>
            </div>
            <div className="flex flex-col gap-4">
              <Channel icon="mail" title="Email">
                <p className="m-0 [overflow-wrap:anywhere] text-mut">{site.email}</p>
                <div className="flex flex-wrap gap-x-5 text-sm font-medium">
                  <CopyEmail />
                  <a href={`mailto:${site.email}`} className={linkCls}>
                    {t.sendMail}
                    <Icon name="arrowRight" size={14} />
                  </a>
                </div>
              </Channel>
              <Channel icon="linkedin" title="LinkedIn">
                <p className="m-0 [overflow-wrap:anywhere] text-mut">{site.name}</p>
                <ChannelLink href={site.linkedin}>{t.viewProfile}</ChannelLink>
              </Channel>
              <Channel icon="github" title="GitHub">
                <p className="m-0 [overflow-wrap:anywhere] text-mut">github.com/{site.githubUser}</p>
                <ChannelLink href={site.github}>{t.viewRepos}</ChannelLink>
              </Channel>
              <Channel icon="pin" title={t.location}>
                <p className="m-0 [overflow-wrap:anywhere] text-mut">{site.location}</p>
              </Channel>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="rounded-lg border border-line bg-bg p-8 shadow-sm">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
