import { useTranslation } from 'react-i18next';

interface EPoojaAboutProps {
    description: string | null;
}

export default function EPoojaAbout({ description }: EPoojaAboutProps) {
    const { t } = useTranslation();
    return (
        <div className="my-6 card-shadow p-4 rounded-3xl">
            <h3 className="text-lg font-header text-[#0A0A0A] text-center mb-2">
                {t('epooja.detail.about')}
            </h3>
            <p className="text-xs font-header text-[#0A0A0A]/70 text-center leading-relaxed">
                {description}
            </p>
        </div>
    );
}
