'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';
import { useT } from '@/lib/i18n/LocaleProvider';
import { CANTONS, DIALECTS, REGIONS, RELIGIONS } from '@/lib/constants';

type Filters = {
  minAge: number;
  maxAge: number;
  cantons: string[];
  originRegions: string[];
  dialects: string[];
  religions: string[];
};

export function FilterPanel({ initial }: { initial: Filters }) {
  const { t } = useT();
  const router = useRouter();
  const [state, setState] = useState<Filters>(initial);
  const [saving, setSaving] = useState(false);

  function toggle<K extends 'cantons' | 'originRegions' | 'dialects' | 'religions'>(
    key: K,
    value: string
  ) {
    setState((s) => {
      const has = s[key].includes(value);
      return { ...s, [key]: has ? s[key].filter((v) => v !== value) : [...s[key], value] };
    });
  }

  async function save() {
    setSaving(true);
    try {
      await fetch('/api/filters', {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(state),
      });
      router.push('/swipe');
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  function reset() {
    setState({ minAge: 18, maxAge: 60, cantons: [], originRegions: [], dialects: [], religions: [] });
  }

  return (
    <main className="flex flex-1 flex-col gap-6 px-5 py-4">
      <section>
        <h3 className="label">
          {t('filters.ageRange')}: {state.minAge}–{state.maxAge}
        </h3>
        <div className="space-y-2">
          <input
            type="range"
            min={18}
            max={70}
            value={state.minAge}
            onChange={(e) => {
              const v = Number(e.target.value);
              setState((s) => ({ ...s, minAge: Math.min(v, s.maxAge) }));
            }}
            className="w-full accent-flag-red"
          />
          <input
            type="range"
            min={18}
            max={70}
            value={state.maxAge}
            onChange={(e) => {
              const v = Number(e.target.value);
              setState((s) => ({ ...s, maxAge: Math.max(v, s.minAge) }));
            }}
            className="w-full accent-flag-red"
          />
        </div>
      </section>

      <Group
        title={t('filters.regions')}
        options={REGIONS}
        selected={state.originRegions}
        onToggle={(v) => toggle('originRegions', v)}
        labelFor={(v) => t(`region.${v}`)}
      />

      <Group
        title={t('filters.dialects')}
        options={DIALECTS}
        selected={state.dialects}
        onToggle={(v) => toggle('dialects', v)}
        labelFor={(v) => t(`dialect.${v}`)}
      />

      <Group
        title={t('filters.religions')}
        options={RELIGIONS}
        selected={state.religions}
        onToggle={(v) => toggle('religions', v)}
        labelFor={(v) => t(`religion.${v}`)}
      />

      <Group
        title={t('filters.cantons')}
        options={CANTONS}
        selected={state.cantons}
        onToggle={(v) => toggle('cantons', v)}
        labelFor={(v) => t(`canton.${v}`)}
        compact
      />

      <div className="mt-auto flex gap-2 pt-4">
        <button onClick={reset} className="btn-ghost flex-1">
          {t('filters.reset')}
        </button>
        <button onClick={save} disabled={saving} className="btn-primary flex-1">
          {saving ? t('common.loading') : t('filters.save')}
        </button>
      </div>
    </main>
  );
}

function Group<T extends string>({
  title,
  options,
  selected,
  onToggle,
  labelFor,
  compact,
}: {
  title: string;
  options: readonly T[];
  selected: string[];
  onToggle: (v: T) => void;
  labelFor: (v: T) => string;
  compact?: boolean;
}) {
  return (
    <section>
      <h3 className="label">{title}</h3>
      <div className={clsx('flex flex-wrap gap-1.5', compact && 'max-h-44 overflow-y-auto')}>
        {options.map((v) => {
          const active = selected.includes(v);
          return (
            <button
              key={v}
              type="button"
              onClick={() => onToggle(v)}
              className={clsx('chip', compact && 'text-xs', active && 'chip-active')}
            >
              {labelFor(v)}
            </button>
          );
        })}
      </div>
    </section>
  );
}
