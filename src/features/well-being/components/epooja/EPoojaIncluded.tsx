import { Sparkle, Sparkles } from "lucide-react";
import { useTranslation } from 'react-i18next';

interface EPoojaIncludedProps {
    includes: any[];
}

export default function EPoojaIncluded({ includes }: EPoojaIncludedProps) {
    const { t } = useTranslation();
    if (!includes || includes.length === 0) return null;

    return (
        <div className="my-6 card-shadow p-4 rounded-3xl">
            <h3 className="text-lg font-header text-[#0A0A0A] text-center mb-2">{t('epooja.detail.included')}</h3>
            <div className="bg-white rounded-xl p-5 space-y-4">
                {includes.map((inc: any, i: number) => (
                    <div key={i} className="flex gap-3 items-center">
                        <div className=" text-[#0A0A0A]">
                            <Sparkle size={14} fill="#0A0A0A" className="text-[#0A0A0A]" />
                        </div>
                        <span className="text-sm font-header text-[#0A0A0A]/70 text-center leading-snug">{inc.title}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
