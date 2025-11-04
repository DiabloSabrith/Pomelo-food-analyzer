import { TermsPage, generateTermsMetadata } from '@/pages/terms';
import type { Metadata } from 'next';

export const dynamic = 'force-static';

export async function generateMetadata(): Promise<Metadata> {
    return generateTermsMetadata();
}

export default TermsPage;
