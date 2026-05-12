'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useT } from '@/lib/i18n/LocaleProvider';
import {
  CANTONS,
  DIALECTS,
  GENDERS,
  REGIONS,
  RELIGIONS,
  SEEKING,
  type Canton,
  type Dialect,
  type Gender,
  type Region,
  type Religion,
  type Seeking,
} from '@/lib/constants';
import { AppHeader } from './AppHeader';
import clsx from 'clsx';

type FormState = {
  name: string;
  age: number;
  gender: Gender;
  seekingGender: Seeking;
  canton: Canton | '';
  city: string;
  originRegion: Region | '';
  dialect: Dialect | '';
  religion: Religion | '';
  languages: string[];
  bio: string;
  photos: string[];
};

const DEFAULT_PHOTO = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=900&q=80';

export function OnboardingWizard() {
  const { t } = useT();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    age: 25,
    gender: 'm',
    seekingGender: 'f',
    canton: '',
    city: '',
    originRegion: '',
    dialect: '',
    religion: '',
    languages: ['sq', 'de'],
    bio: '',
    photos: [DEFAULT_PHOTO],
  });

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const step1Valid = form.name.trim().length > 1 && form.age >= 18 && form.age <= 100;
  const step2Valid = !!form.canton && !!form.originRegion;
  const photoUrls = form.photos.map((p) => p.trim()).filter((p) => p.startsWith('http'));

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/profiles', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...form,
          photos: photoUrls,
          dialect: form.dialect || null,
          religion: form.religion || null,
          city: form.city || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Fehler');
      router.push('/swipe');
      router.refresh();
    } catch (e: any) {
      setError(e.message ?? 'Fehler');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <AppHeader subtitle={t('onboarding.step', { n: step })} />
      <main className="flex flex-1 flex-col gap-6 px-5 pb-8 pt-2">
        <h2 className="font-display text-2xl font-bold">
          {step === 1 && t('onboarding.step1.title')}
          {step === 2 && t('onboarding.step2.title')}
          {step === 3 && t('onboarding.step3.title')}
        </h2>

        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="label">{t('onboarding.field.name')}</label>
              <input
                className="input"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                maxLength={40}
              />
            </div>
            <div>
              <label className="label">
                {t('onboarding.field.age')}: <span className="font-bold">{form.age}</span>
              </label>
              <input
                type="range"
                min={18}
                max={70}
                value={form.age}
                onChange={(e) => set('age', Number(e.target.value))}
                className="w-full accent-flag-red"
              />
            </div>
            <div>
              <label className="label">{t('onboarding.field.gender')}</label>
              <div className="flex gap-2">
                {GENDERS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => set('gender', g)}
                    className={clsx('chip', form.gender === g && 'chip-active')}
                  >
                    {t(`gender.${g}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">{t('onboarding.field.seeking')}</label>
              <div className="flex gap-2">
                {SEEKING.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => set('seekingGender', s)}
                    className={clsx('chip', form.seekingGender === s && 'chip-active')}
                  >
                    {t(`seeking.${s}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="label">{t('onboarding.field.canton')}</label>
              <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto">
                {CANTONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => set('canton', c)}
                    className={clsx('chip text-xs', form.canton === c && 'chip-active')}
                  >
                    {t(`canton.${c}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">{t('onboarding.field.city')}</label>
              <input
                className="input"
                value={form.city}
                onChange={(e) => set('city', e.target.value)}
                maxLength={60}
              />
            </div>
            <div>
              <label className="label">{t('onboarding.field.origin')}</label>
              <div className="flex flex-wrap gap-1.5">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => set('originRegion', r)}
                    className={clsx('chip', form.originRegion === r && 'chip-active')}
                  >
                    {t(`region.${r}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">{t('onboarding.field.dialect')}</label>
              <div className="flex flex-wrap gap-1.5">
                {DIALECTS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => set('dialect', form.dialect === d ? '' : d)}
                    className={clsx('chip', form.dialect === d && 'chip-active')}
                  >
                    {t(`dialect.${d}`)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label">{t('onboarding.field.religion')}</label>
              <div className="flex flex-wrap gap-1.5">
                {RELIGIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => set('religion', form.religion === r ? '' : r)}
                    className={clsx('chip', form.religion === r && 'chip-active')}
                  >
                    {t(`religion.${r}`)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="label">{t('onboarding.field.bio')}</label>
              <textarea
                className="input min-h-[120px] resize-none"
                value={form.bio}
                onChange={(e) => set('bio', e.target.value.slice(0, 500))}
                placeholder={t('onboarding.field.bio.placeholder')}
              />
            </div>
            <div>
              <label className="label">{t('onboarding.field.photos')}</label>
              <div className="space-y-2">
                {form.photos.map((url, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      className="input"
                      placeholder={t('onboarding.field.photos.placeholder')}
                      value={url}
                      onChange={(e) => {
                        const next = [...form.photos];
                        next[i] = e.target.value;
                        set('photos', next);
                      }}
                    />
                    {form.photos.length > 1 && (
                      <button
                        type="button"
                        onClick={() => set('photos', form.photos.filter((_, j) => j !== i))}
                        className="btn-ghost px-3"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                {form.photos.length < 6 && (
                  <button
                    type="button"
                    onClick={() => set('photos', [...form.photos, ''])}
                    className="btn-ghost w-full"
                  >
                    +
                  </button>
                )}
              </div>
            </div>
            {error && <p className="text-sm text-flag-red">{error}</p>}
          </div>
        )}

        <div className="mt-auto flex gap-2 pt-4">
          {step > 1 && (
            <button type="button" onClick={() => setStep(step - 1)} className="btn-ghost flex-1">
              {t('common.back')}
            </button>
          )}
          {step < 3 && (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              disabled={(step === 1 && !step1Valid) || (step === 2 && !step2Valid)}
              className="btn-primary flex-1"
            >
              {t('common.continue')}
            </button>
          )}
          {step === 3 && (
            <button
              type="button"
              onClick={submit}
              disabled={submitting || photoUrls.length === 0}
              className="btn-primary flex-1"
            >
              {submitting ? t('common.loading') : t('onboarding.submit')}
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
