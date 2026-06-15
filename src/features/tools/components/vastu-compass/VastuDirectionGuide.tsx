import React from 'react';
import type { RoomConfig } from './VastuCompassConfig';
import { useTranslation } from 'react-i18next';

interface VastuDirectionGuideProps {
    activeRoom: RoomConfig;
}

export default function VastuDirectionGuide({ activeRoom }: VastuDirectionGuideProps) {
    const { t } = useTranslation();

    return (
        <div className="p-[16px_20px] mx-auto" style={{ width: '348px', maxWidth: '100%' }}>
            <div className="flex items-center pb-2">
                <span className="font-body font-semibold text-sm tracking-[0.2px] text-[#2D126B]">
                    ✦ Direction Guide — {activeRoom.label}
                </span>
            </div>

            <div className="flex flex-col">
                {/* Auspicious */}
                <div className="flex items-center justify-between py-[8px_0px_8px] min-h-10">
                    <span className="font-body font-semibold text-xs text-[#008000] flex items-center gap-1">
                        ✓ Auspicious
                    </span>
                    <span className="font-body font-normal text-[10px] text-black text-right max-w-40">
                        {activeRoom.auspicious.map(r => `${r.min}° – ${r.max}° (${r.label})`).join(', ')}
                    </span>
                </div>

                {/* Neutral */}
                <div className="flex items-center justify-between py-2 min-h-8">
                    <span className="font-body font-semibold text-xs text-[#633806] flex items-center gap-1">
                        ~ Neutral
                    </span>
                    <span className="font-body font-normal text-[10px] text-black text-right max-w-40">
                        {activeRoom.neutral.map(r => `${r.min}° – ${r.max}° (${r.label})`).join(', ')}
                    </span>
                </div>

                {/* Avoid */}
                <div className="flex items-center justify-between py-2 min-h-8">
                    <span className="font-body font-semibold text-xs text-[#BD1F1F] flex items-center gap-1">
                        ✕ Avoid
                    </span>
                    <span className="font-body font-normal text-[10px] text-black text-right max-w-40">
                        {activeRoom.avoid.map(r => `${r.min}° – ${r.max}°`).join(', ')}
                    </span>
                </div>

                {/* Summary Boxes */}
                <div className="flex items-center justify-center gap-2 pt-2 mt-1">
                    <div className="flex-1 bg-[#EAF3DE] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-5.5">
                        <span className="font-body font-semibold text-xs text-[#008000] text-center">
                            {activeRoom.auspicious.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                    <div className="flex-1 bg-[#FAEEDA] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-5.5">
                        <span className="font-body font-semibold text-xs text-[#633806] text-center">
                            {activeRoom.neutral.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                    <div className="flex-1 bg-[#FCEBEB] rounded-[6px] p-[5px_4px] flex items-center justify-center min-h-5.5">
                        <span className="font-body font-semibold text-xs text-[#BD1F1F] text-center">
                            {activeRoom.avoid.map(r => r.label).join(' · ')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
