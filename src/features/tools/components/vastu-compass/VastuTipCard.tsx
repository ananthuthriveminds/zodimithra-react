import React from 'react';
import { useTranslation } from 'react-i18next';
import bulbIcon from '@/assets/tools/tabler_bulb.png';

interface VastuTipCardProps {
    roomId: string;
    tip: string;
}

export default function VastuTipCard({ roomId, tip }: VastuTipCardProps) {
    const { t } = useTranslation();
    const localizedTip = t(`tools.vastuTips.${roomId}`, { defaultValue: tip });

    return (
        <div className="p-[16px_20px] mx-auto flex flex-col gap-[9.4px]" style={{ width: '348px', maxWidth: '100%' }}>
            <p className="font-body font-semibold text-[#2D126B] text-lg flex items-center gap-1">
                <img src={bulbIcon} className='w-5 h-5' /> {t('tools.vastuTipCard.title')}
            </p>
            <p className="font-body font-normal text-black text-[11.1px] leading-4.5">
                {localizedTip}
            </p>
        </div>
    );
}
