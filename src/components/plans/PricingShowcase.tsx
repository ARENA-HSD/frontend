import { Check, Clock3, Crown, LockKeyhole, Sparkles, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PLAN_CATALOG } from '@/data/plans';
import { cn } from '@/utils/cn';

const PricingShowcase = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative isolate min-h-full overflow-hidden rounded-[1.5rem] border border-light bg-card px-3 py-6 shadow-sm sm:rounded-[2rem] sm:px-7 sm:py-8 lg:px-8 lg:py-10 2xl:px-10">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--role-primary),transparent_84%)] blur-3xl"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[color-mix(in_srgb,var(--role-secondary),transparent_86%)] blur-3xl"
            />

            <div className="relative mx-auto max-w-[92rem]">
                <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--role-primary),transparent_55%)] bg-[color-mix(in_srgb,var(--role-primary),transparent_88%)] px-4 py-2 text-xs font-black tracking-[0.2em] text-role-primary">
                        <Clock3 className="h-4 w-4" aria-hidden="true" />
                        COMING SOON
                    </div>
                    <div className="mb-4 flex items-center justify-center gap-3">
                        <Trophy className="hidden h-9 w-9 text-role-primary sm:block" aria-hidden="true" />
                        <h1 className="font-['Titan_One',sans-serif] text-3xl font-normal leading-[1.08] text-primary sm:text-4xl xl:text-5xl">
                            Subscription plans are coming soon
                        </h1>
                    </div>
                    <p className="mx-auto max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
                        Pick your future power-up. Plans are on display for preview only—no payment is collected today.
                    </p>
                </header>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 2xl:grid-cols-4 2xl:items-stretch">
                    {PLAN_CATALOG.map((plan, index) => (
                        <div
                            key={plan.id}
                            className={cn('h-full', plan.recommended && '2xl:-translate-y-4')}
                        >
                            <motion.article
                                initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                                animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
                                transition={{ duration: 0.42, delay: index * 0.08, ease: 'easeOut' }}
                                className={cn(
                                    'relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border bg-page p-5 transition-[border-color,box-shadow] duration-300 sm:p-6 md:min-h-[30rem] 2xl:min-h-[32rem]',
                                    plan.recommended
                                        ? 'border-[color-mix(in_srgb,var(--role-primary),transparent_20%)] shadow-[0_18px_45px_-24px_var(--role-primary)]'
                                        : 'border-light shadow-sm hover:border-[color-mix(in_srgb,var(--role-primary),transparent_55%)]'
                                )}
                            >
                                {plan.recommended && (
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-transparent via-[var(--role-primary)] to-transparent"
                                    />
                                )}

                                <div className="mb-5 flex items-start justify-between gap-4 sm:mb-7">
                                    <div>
                                        <span className="text-xs font-black tracking-[0.22em] text-tertiary">
                                            TIER {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <h2 className="mt-2 text-2xl font-black tracking-tight text-primary">
                                            {plan.name}
                                        </h2>
                                    </div>
                                    <div
                                        className={cn(
                                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border',
                                            plan.recommended
                                                ? 'border-[color-mix(in_srgb,var(--role-primary),transparent_45%)] bg-role-primary text-primary-oposite'
                                                : 'border-light bg-card text-role-primary'
                                        )}
                                    >
                                        {plan.recommended ? (
                                            <Crown className="h-5 w-5" aria-hidden="true" />
                                        ) : (
                                            <Sparkles className="h-5 w-5" aria-hidden="true" />
                                        )}
                                    </div>
                                </div>

                                {plan.recommended && (
                                    <span className="mb-4 w-fit rounded-full bg-role-primary px-3 py-1 text-xs font-black uppercase tracking-wider text-primary-oposite">
                                        Recommended
                                    </span>
                                )}

                                <div className="mb-5 flex min-h-14 items-end gap-2">
                                    <span className="text-4xl font-black tracking-tight text-role-primary sm:text-5xl">
                                        {plan.price}
                                    </span>
                                    {plan.cadence && (
                                        <span className="pb-1 text-sm font-bold text-tertiary">
                                            {plan.cadence}
                                        </span>
                                    )}
                                </div>

                                <p className="mb-6 text-sm leading-relaxed text-secondary md:min-h-16">
                                    {plan.description}
                                </p>

                                <ul className="mb-8 space-y-3" aria-label={`${plan.name} plan features`}>
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3 text-sm font-medium text-primary">
                                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--role-primary),transparent_84%)] text-role-primary">
                                                <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                                            </span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    type="button"
                                    disabled
                                    aria-disabled="true"
                                    className={cn(
                                        'mt-auto inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border px-4 text-sm font-black uppercase tracking-[0.12em] opacity-75',
                                        plan.recommended
                                            ? 'border-transparent bg-role-primary text-primary-oposite'
                                            : 'border-light bg-card text-secondary'
                                    )}
                                >
                                    <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                                    Coming Soon
                                </button>
                            </motion.article>
                        </div>
                    ))}
                </div>

                <div className="mt-7 flex flex-col items-center justify-between gap-3 rounded-2xl border border-light bg-page px-4 py-4 text-center sm:flex-row sm:px-5 sm:text-left">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color-mix(in_srgb,var(--role-primary),transparent_84%)] text-role-primary">
                            <LockKeyhole className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                            <p className="font-bold text-primary">Preview mode only</p>
                            <p className="text-sm text-secondary">Checkout and plan selection will unlock in a future release.</p>
                        </div>
                    </div>
                    <span className="rounded-full border border-light bg-card px-4 py-2 text-xs font-black tracking-[0.16em] text-tertiary">
                        BILLING V2
                    </span>
                </div>
            </div>
        </section>
    );
};

export default PricingShowcase;
