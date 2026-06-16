import { CheckCircle2, CircleCheckBig } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface EPoojaBenefitsProps {
    benefits: any[];
}

export default function EPoojaBenefits({ benefits }: EPoojaBenefitsProps) {
    const { t } = useTranslation();
    if (!benefits || benefits.length === 0) return null;

    return (
        <div className="my-6 card-shadow p-4 rounded-3xl">
            <h3 className="text-lg font-header text-[#0A0A0A] text-center mb-2">{t('epooja.detail.benefits')}</h3>
            <div className="space-y-3">
                {benefits.map((b: any, i: number) => (
                    <div key={i} className="flex gap-3 items-center p-1">
                        <div className=" relative">
                            <div className="w-6 h-6 bg-[#4A7D5B]/15 rounded-full flex items-center justify-center">
                                <CircleCheckBig size={14} className="text-[#4A7D5B]" />
                            </div>
                        </div>
                        <span className="text-sm font-header text-[#0A0A0A]/70 text-center leading-snug">{b.title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
