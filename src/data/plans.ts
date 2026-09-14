export type PlanDefinition = {
    id: 'free' | 'pro' | 'team' | 'enterprise';
    name: string;
    price: string;
    cadence?: string;
    description: string;
    features: readonly string[];
    recommended?: boolean;
};

export const PLAN_CATALOG = [
    {
        id: 'free',
        name: 'FREE',
        price: '₺0',
        description: 'A simple way to try QuizStrike with your audience.',
        features: [
            'Up to 20 participants',
            '5 active quizzes',
            'QuizStrike-branded experience',
        ],
    },
    {
        id: 'pro',
        name: 'PRO',
        price: '₺249',
        cadence: '/ month',
        description: 'For educators who run engaging sessions regularly.',
        features: [
            'Up to 100 participants',
            'Unlimited quizzes',
            'Advanced game settings',
        ],
    },
    {
        id: 'team',
        name: 'TEAM',
        price: '₺799',
        cadence: '/ month',
        description: 'A branded workspace for teams and growing organizations.',
        features: [
            'Up to 300 participants',
            '5 manager seats',
            'Custom subdomain and branding',
            'Sponsor messages',
        ],
        recommended: true,
    },
    {
        id: 'enterprise',
        name: 'ENTERPRISE',
        price: '₺2.499+',
        cadence: '/ month',
        description: 'Flexible infrastructure for large-scale experiences.',
        features: [
            '1,000+ participants',
            'Extended seat capacity',
            'SSO and API support',
            'Full brand management',
        ],
    },
] as const satisfies readonly PlanDefinition[];
