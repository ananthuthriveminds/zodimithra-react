import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import fallback from '@/assets/shared/fallback.png';
import { useNativeApp } from '@/context/NativeAppContext';

interface PoojaCardProps {
    pooja: any;
}

export default function PoojaCard({ pooja }: PoojaCardProps) {
    const navigate = useNavigate();
    const { t } = useTranslation();
    const { showPayments } = useNativeApp();

    return (
        <div className="bg-white rounded-[24px] pb-4 overflow-hidden flex flex-col shadow-[0_4px_20px_rgba(45,17,13,0.08)] border border-border-light/50"
            onClick={() => navigate(`/well-being/epooja/${pooja.id}`)}>
            <div className="h-[160px] w-full bg-[#f0e8df] relative">
                {pooja.image && (
                    <img src={`${MEDIA_URL}/${pooja.image}`} alt={pooja.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                )}
            </div>
            <div className="p-3 flex flex-col grow">
                <p className="font-header font-bold text-sm leading-tight text-[#0A0A0A] mb-3 line-clamp-2">
                    {t(`epooja.items.${pooja.slug}`, { defaultValue: pooja.name })}
                </p>
                <div className="flex items-center justify-between gap-2">
                    {showPayments ? (
                        <span className="font-header font-bold text-[#0A0A0A] text-sm">₹{Number(pooja.price).toLocaleString('en-IN')}/-</span>
                    ) : (
                        <span />
                    )}
                    <button className="px-3 py-1 rounded-full border border-solid border-[#2D126B] text-[#2D126B] text-xs font-header font-semibold transition-all active:scale-95">
                        {t('epooja.list.book')}
                    </button>
                </div>
            </div>
        </div>
    );
}

