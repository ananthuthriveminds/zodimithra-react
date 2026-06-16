import { useTranslation } from 'react-i18next';

interface DhyanaDescriptionProps {
    mode: 'guided' | 'unguided';
}

export default function DhyanaDescription({ mode }: DhyanaDescriptionProps) {
    const { t } = useTranslation();
    return (
        <div className="mx-4 mt-6 p-4 rounded-2xl bg-white border-[0.8px] border-[#2D126B] flex flex-col items-start">
            <p className="text-xs text-[#0A0A0A] font-sans font-medium leading-5 text-left mb-3">
                {t(`dhyana.description.${mode}`)}
            </p>
            <div className="flex gap-2 items-center">
                <div className="px-3 py-[3.3px] rounded-full text-[11px] font-sans font-medium text-[#0A0A0A] bg-[#2D126B1A]">
                    {t('dhyana.labels.bgMusic')}
                </div>
                {
                    mode === "guided" && <div className="px-3 py-[3.3px] rounded-full text-[11px] font-sans font-medium text-[#2D126B] bg-[#2D126B1A] ">
                        {t('dhyana.labels.vocalGuide')}
                    </div>
                }
            </div>
        </div>
    );
}
