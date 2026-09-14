import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, Crown, Sparkles, Trophy, X, Zap } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useAuth } from '@/hooks';
import { PLAN_CATALOG } from '@/data/plans';
import { cn } from '@/utils/cn';

interface SubscriptionPromoProps {
    onExplore: () => void;
}

const PROMO_VERSION = 'v1';

interface SubscriptionPromoDialogProps extends SubscriptionPromoProps {
    userId: string;
}

const SubscriptionPromoDialog = ({ onExplore, userId }: SubscriptionPromoDialogProps) => {
    const storageKey = `quizstrike:plans-promo:${PROMO_VERSION}:${userId}`;
    const [isOpen, setIsOpen] = useState(() => {
        try {
            return localStorage.getItem(storageKey) !== 'dismissed';
        } catch {
            return true;
        }
    });
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
                try {
                    localStorage.setItem(storageKey, 'dismissed');
                } catch {
                    // The dialog still closes when storage is unavailable.
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, storageKey]);

    const dismiss = () => {
        try {
            localStorage.setItem(storageKey, 'dismissed');
        } catch {
            // Closing the announcement must not depend on local storage.
        }
        setIsOpen(false);
    };

    const handleExplore = () => {
        dismiss();
        onExplore();
    };

    if (typeof document === 'undefined') return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-5"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) dismiss();
                    }}
                >
                    <motion.section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="subscription-promo-title"
                        aria-describedby="subscription-promo-description"
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
                        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                        className="relative max-h-[94dvh] w-full overflow-y-auto rounded-t-[2rem] border border-[color-mix(in_srgb,var(--role-primary),transparent_45%)] bg-card shadow-[0_28px_90px_-24px_rgba(0,0,0,0.72)] sm:max-w-5xl sm:rounded-[2rem]"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                        >
                            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--role-primary),transparent_76%)] blur-3xl" />
                            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[color-mix(in_srgb,var(--role-secondary),transparent_82%)] blur-3xl" />
                            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[var(--role-secondary)] via-[var(--role-primary)] to-[var(--role-secondary)]" />
                        </div>

                        <button
                            ref={closeButtonRef}
                            type="button"
                            onClick={dismiss}
                            className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-light bg-page/90 text-secondary shadow-sm transition hover:rotate-6 hover:border-[color-mix(in_srgb,var(--role-primary),transparent_45%)] hover:text-role-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-role-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:right-6 sm:top-6"
                            aria-label="Close subscription plans announcement"
                        >
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <div className="relative grid gap-7 px-5 pb-6 pt-16 sm:px-8 sm:pb-8 sm:pt-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10 lg:px-10 lg:py-10">
                            <div className="flex flex-col justify-center">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-role-primary text-primary-oposite shadow-[0_10px_28px_-10px_var(--role-primary)]">
                                        <Trophy className="h-6 w-6" aria-hidden="true" />
                                    </span>
                                    <span className="rounded-full border border-[color-mix(in_srgb,var(--role-primary),transparent_45%)] bg-[color-mix(in_srgb,var(--role-primary),transparent_86%)] px-3 py-1.5 text-xs font-black tracking-[0.18em] text-role-primary">
                                        COMING SOON
                                    </span>
                                </div>

                                <h2
                                    id="subscription-promo-title"
                                    className="font-['Titan_One',sans-serif] text-3xl font-normal leading-[1.08] text-primary sm:text-4xl"
                                >
                                    Level up your QuizStrike experience
                                </h2>
                                <p
                                    id="subscription-promo-description"
                                    className="mt-4 max-w-lg text-sm leading-relaxed text-secondary sm:text-base"
                                >
                                    Subscription plans are warming up. Preview the packages now and find the right power-up for your next quiz.
                                </p>

                                <div className="mt-5 flex items-center gap-2 rounded-2xl border border-light bg-page/80 px-4 py-3 text-sm text-secondary">
                                    <Zap className="h-5 w-5 shrink-0 text-role-primary" aria-hidden="true" />
                                    <span><strong className="text-primary">Preview only:</strong> no payment will be collected.</span>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleExplore}
                                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-role-primary px-6 text-sm font-black uppercase tracking-[0.1em] text-primary-oposite shadow-[0_14px_30px_-14px_var(--role-primary)] transition hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-role-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:w-fit"
                                >
                                    Preview plans
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Subscription plan preview">
                                {PLAN_CATALOG.map((plan, index) => (
                                    <motion.div
                                        key={plan.id}
                                        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.12 + index * 0.06, duration: 0.3 }}
                                        className={cn(
                                            'relative flex min-h-36 flex-col rounded-2xl border bg-page/90 p-4 sm:min-h-40 sm:p-5',
                                            plan.recommended
                                                ? 'border-[color-mix(in_srgb,var(--role-primary),transparent_20%)] shadow-[0_16px_35px_-24px_var(--role-primary)]'
                                                : 'border-light'
                                        )}
                                    >
                                        {plan.recommended && (
                                            <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-role-primary text-primary-oposite" title="Recommended">
                                                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                                                <span className="sr-only">Recommended</span>
                                            </span>
                                        )}
                                        <span className="text-[0.65rem] font-black tracking-[0.18em] text-tertiary">
                                            {plan.name}
                                        </span>
                                        <div className="mt-2 flex flex-wrap items-end gap-1">
                                            <span className="text-2xl font-black leading-none text-role-primary sm:text-3xl">{plan.price}</span>
                                            {plan.cadence && <span className="text-[0.65rem] font-bold text-tertiary">/ mo</span>}
                                        </div>
                                        <div className="mt-auto flex items-start gap-1.5 pt-3 text-[0.68rem] font-semibold leading-snug text-secondary sm:text-xs">
                                            {plan.recommended ? (
                                                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-role-primary" aria-hidden="true" />
                                            ) : (
                                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-role-primary" aria-hidden="true" />
                                            )}
                                            <span>{plan.features[0]}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

const SubscriptionPromo = ({ onExplore }: SubscriptionPromoProps) => {
    const { user } = useAuth();

    if (!user?.id) return null;

    return <SubscriptionPromoDialog key={user.id} userId={user.id} onExplore={onExplore} />;
};

export default SubscriptionPromo;
