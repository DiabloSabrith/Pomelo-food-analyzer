import { AuthLayout } from '@/widgets/auth-layout';
import { NextPage } from 'next';

import terms from '../model/terms.json';

export const TermsPage: NextPage = () => {
    return (
        <AuthLayout 
            title="Условия использования" 
            isScrollable
        >
            <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
                {terms.map((term, index) => (
                    <section key={index}>
                        <h2 className="font-semibold text-gray-900 mb-2">
                            {index + 1}. {term.title}
                        </h2>
                        <p>{term.text}</p>
                    </section>
                ))}
            </div>
        </AuthLayout>
    );
};
