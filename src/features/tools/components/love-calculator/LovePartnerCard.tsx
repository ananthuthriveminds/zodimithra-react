import React from 'react';
import { useTranslation } from 'react-i18next';

interface LovePartnerData {
    name: string;
    gender: 'male' | 'female' | '';
}

interface LovePartnerCardProps {
    title: string;
    data: LovePartnerData;
    onChange: (data: LovePartnerData) => void;
}

export default function LovePartnerCard({ title, data, onChange }: LovePartnerCardProps) {
    const { t } = useTranslation();
    return (
        <div className="card-shadow rounded-3xl p-5 z-10 relative">
            <h2 className="text-lg font-body text-[#2D126B] pb-4">{title}</h2>

            <div className="space-y-4">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-[#0A0A0A] font-medium">{t('tools.loveCalculator.fullName')}</label>
                    <input
                        type="text"
                        style={{ textTransform: "capitalize" }}
                        placeholder={t('tools.loveCalculator.namePlaceholder')}
                        className="w-full h-10 px-4 rounded-xl bg-[#ececec] outline-none text-[15px] focus:border-[#D4AF37]"
                        value={data.name}
                        onChange={(e) => onChange({ ...data, name: e.target.value })}
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-[#0A0A0A] font-medium">{t('tools.loveCalculator.gender')}</label>
                    <div className="flex gap-3">
                        <div
                            onClick={() => onChange({ ...data, gender: 'male' })}
                            className={`px-8 py-2 flex items-center justify-center rounded-xl text-[14px] font-medium transition-all ${data.gender === 'male'
                                ? 'bg-[#2D126B] text-white'
                                : 'bg-white border border-[#2D126B] text-[#2D126B]'
                                }`}
                        >{t('tools.loveCalculator.male')}</div>
                        <div
                            onClick={() => onChange({ ...data, gender: 'female' })}
                            className={`px-6 py-2 flex items-center justify-center rounded-xl text-[14px] font-medium transition-all ${data.gender === 'female'
                                ? 'bg-[#2D126B] text-white'
                                : 'bg-white border border-[#2D126B] text-[#2D126B]'
                                }`}
                        >{t('tools.loveCalculator.female')}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
