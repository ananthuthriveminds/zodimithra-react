import { Star, User } from 'lucide-react';
import fallback from '@/assets/shared/fallback.png';
import type { Healer } from '@/types/well-being/healing-types';

import { useNavigate } from 'react-router-dom';
import { formatPlays } from '@/utils/common-utils';
import { useTranslation } from 'react-i18next';
import { useNativeApp } from '@/context/NativeAppContext';

interface HealerProps {
    healer: Healer;
}

export default function HealerCard({ healer }: HealerProps) {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { showPayments } = useNativeApp();

    const handleBook = () => {
        navigate(`/well-being/book/healing/${healer.id}`);
    };

    return (
        <div
            className="rounded-4xl card-shadow overflow-hidden flex flex-col w-full mb-4"
        >
            {/* Top Cover Section */}
            <div className="h-[180px] w-full relative">
                <img
                    src={healer.cover_image || healer.image}
                    alt={healer.name}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = fallback; }}
                />
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col">
                <div className="flex items-center justify-between pb-1">
                    <h3 className="text-lg font-header font-bold text-[#0A0A0A] capitalize">
                        {healer.name}
                    </h3>
                    {/* Rating Badge */}
                    {healer?.rating !== undefined && healer?.rating !== null ? (
                        <div className="bg-[#2D126B] rounded-full px-3 py-1 flex items-center gap-1.5 shadow-sm shrink-0">
                            <Star size={14} className="fill-[#FFB800] text-[#FFB800]" />
                            <span className="text-[13px] font-bold text-white">{healer.rating}</span>
                        </div>
                    ) : null}
                </div>

                {
                    healer.services.length > 0 && (
                        <p className="text-sm font-medium text-[#0A0A0A] font-header pb-2">
                            {healer.services.map(s => s.name).join(' · ')}
                        </p>
                    )
                }

                {/* Info Row: Languages + Exp */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                        {healer.languages.map((lang) => (
                            <span key={lang} className="text-[#0A0A0A] text-xs font-header font-medium">
                                {lang}
                            </span>
                        ))}
                        <span className="text-[#0A0A0A] text-xs font-header font-medium">
                            {t('wellBeing.healingPage.healerCard.experience', { years: healer.experience })}
                        </span>
                    </div>
                    {showPayments && healer.session_price != null && (
                        <span className="text-text-primary text-[18px] font-bold shrink-0">
                            ₹{healer.session_price}
                        </span>
                    )}
                </div>

                {/* Bottom Footer Actions */}
                <div className="flex items-center justify-between pt-4">
                    <div className="flex items-center gap-2 text-text-primary">
                        <User size={18} strokeWidth={1.5} />
                        <span className="text-sm font-header font-medium">{t('wellBeing.healingPage.healerCard.sessions', { count: formatPlays(Number(healer.total_sessions)) })}</span>
                    </div>
                    <button
                        onClick={handleBook}
                        className="bg-[#2D126B] text-white px-4 py-2 rounded-2xl text-sm font-header font-bold shadow-md active:scale-95 transition-all"
                    >
                        {t('wellBeing.healingPage.healerCard.bookSession')}
                    </button>
                </div>
            </div>
        </div>
    );
}
