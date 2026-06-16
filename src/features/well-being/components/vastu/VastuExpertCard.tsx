import { CircleCheckBig } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { MEDIA_URL } from '@/config/api';
import guestImg from '@/assets/common/guest.jpg';
import fallback from '@/assets/shared/fallback.png';

interface VastuExpertCardProps {
    pandit: any;
}

export default function VastuExpertCard({ pandit }: VastuExpertCardProps) {
    const { t } = useTranslation();
    if (!pandit) return null;

    return (
        <div className="bg-white rounded-xl p-4 flex items-center gap-4 mb-4"
            style={{
                boxShadow: '0 4px 20px rgba(107, 79, 59, 0.08), 0 2px 8px rgba(0, 0, 0, 0.02)'
            }}>
            <div className="w-[64px] h-[64px] bg-[#f0e8df] rounded-full flex items-center justify-center overflow-hidden flex-shrink-0 border-2 border-[#EBB863]/20">
                {pandit.image ? (
                    <img src={`${MEDIA_URL}/${pandit.image}`} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = fallback; }} />
                ) : (
                    <img src={guestImg} alt="" className="w-full h-full object-cover" />
                )}
            </div>
            <div className="flex-grow">
                <h4 className="font-header font-bold text-[18px] text-[#2A0B07] mb-0.5">{pandit.name}</h4>
                <p className="text-[#824E30] font-header font-medium text-[13px]">{pandit?.role ?? t('vastu.detail.expert.defaultRole')}</p>
            </div>
            {
                pandit?.is_verified && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-[#4A7D5B]/10 text-[#4A7D5B] rounded-full text-[12px] font-header font-semibold shrink-0">
                        <CircleCheckBig size={14} />
                        {t('vastu.detail.expert.verified')}
                    </div>
                )
            }
        </div>
    );
}
