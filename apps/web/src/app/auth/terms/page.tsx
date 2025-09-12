import { TermsPage, generateTermsMetadata } from '@/pages/terms';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
    return generateTermsMetadata();
}

export default function Terms() {
    return <TermsPage />;
}
