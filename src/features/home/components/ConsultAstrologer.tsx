import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function ConsultAstrologer() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    return (
        <div className="mb-8">
            <button
                className="w-full font-button bg-[#2D126B] transition-colors text-text-light text-sm font-semibold py-3.5 rounded-4xl flex items-center justify-center gap-3 focus:outline-none"
                onClick={() => navigate('/astrology')}
            >
                <Phone size={18} />
                {t('home.consult')}
            </button>
        </div>
    );
}
