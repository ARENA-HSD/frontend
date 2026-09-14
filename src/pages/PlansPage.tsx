import { MainLayout, SEO, SubdomainLayout } from '@/components';
import PricingShowcase from '@/components/plans/PricingShowcase';

interface PlansPageProps {
    context: 'account' | 'organization';
}

const PlansPage = ({ context }: PlansPageProps) => {
    const content = (
        <>
            <SEO
                title="Plans & Pricing"
                description="Preview the QuizStrike subscription plans coming soon."
                noIndex
            />
            <PricingShowcase />
        </>
    );

    if (context === 'organization') {
        return <SubdomainLayout>{content}</SubdomainLayout>;
    }

    return <MainLayout>{content}</MainLayout>;
};

export default PlansPage;
