import FavorIcon from "@/assets/cosmic/favor.png";
import NotFavorIcon from "@/assets/cosmic/not-favor.png";
import WheelerIcon from "@/assets/cosmic/wheeler.png";
import { nakshatraActivities } from '@/data/nakshatra-activities';
import { useTranslation } from 'react-i18next';

interface TodayFavorableProps {
    nakshatraName?: string;
    nakshatraId?: number;
}

const NAKSHATRA_BY_ID: Record<number, string> = {
    1: 'Ashwini',
    2: 'Bharani',
    3: 'Krittika',
    4: 'Rohini',
    5: 'Mrigashira',
    6: 'Ardra',
    7: 'Punarvasu',
    8: 'Pushya',
    9: 'Ashlesha',
    10: 'Magha',
    11: 'PurvaPhalguni',
    12: 'UttaraPhalguni',
    13: 'Hasta',
    14: 'Chitra',
    15: 'Swati',
    16: 'Vishakha',
    17: 'Anuradha',
    18: 'Jyeshta',
    19: 'Moola',
    20: 'PurvaAshadha',
    21: 'UttaraAshadha',
    22: 'Shravana',
    23: 'Dhanishta',
    24: 'Shatabhisha',
    25: 'PurvaBhadrapada',
    26: 'UttaraBhadrapada',
    27: 'Revati'
};

// Normalize the API name to match our key — e.g. "Purva Phalguni" → "PurvaPhalguni"
function normalizeNakshatraName(name: string): string {
    const stripped = name.replace(/\s+/g, '');
    const mappings: Record<string, string> = {
        'Mrigashirsha': 'Mrigashira',
        'Jyeshtha': 'Jyeshta',
        'Mula': 'Moola',
        'Dhanishtha': 'Dhanishta'
    };
    return mappings[stripped] || stripped;
}

export default function TodayFavorable({ nakshatraName, nakshatraId }: TodayFavorableProps) {
    const { t } = useTranslation();

    if (!nakshatraId && !nakshatraName) return null;

    const key = nakshatraId ? NAKSHATRA_BY_ID[nakshatraId] : (nakshatraName ? normalizeNakshatraName(nakshatraName) : '');
    if (!key) return null;

    const translatedActivities = t(`nakshatras.${key}`, { returnObjects: true }) as { favorable: string[]; notFavorable: string[] } | null;
    const activities = translatedActivities && typeof translatedActivities === 'object' && translatedActivities.favorable
        ? translatedActivities
        : (nakshatraActivities as Record<string, { favorable: string[]; notFavorable: string[] }>)[key];

    if (!activities) return null;

    const maxLen = Math.max(activities.favorable.length, activities.notFavorable.length);

    return (
        <div className="mb-8 card-shadow font-body rounded-4xl">
            <div className="px-4 pt-4 pb-6">
                <h2 className="text-linear text-center text-lg font-body font-bold pb-4">{t('calendar.favorable.todayIs')}</h2>

                <div className="flex gap-2">
                    <div className="card-shadow rounded-xl px-3 pt-4 w-[50%]">
                        <div className="flex items-center gap-2 pb-6">
                            <img src={FavorIcon} alt="Favorable" className='h-5 w-5' />
                            <h3 className="text-xs font-body font-medium text-[#2a0b07]">{t('calendar.favorable.favorableFor')}</h3>
                        </div>
                        {Array.from({ length: maxLen }).map((_, i) => {
                            const fav = activities.favorable[i];
                            return (
                                <>
                                    {fav && (
                                        <div key={i} className="flex items-center gap-2 pb-4">
                                            <img src={WheelerIcon} alt="Favorable" className='h-5 w-5' />
                                            <p className="text-[10px] font-medium text-[#6c6c6c]">{fav}</p>
                                        </div>
                                    )}
                                </>
                            )
                        })}
                    </div>
                    <div className="card-shadow rounded-xl px-3 pt-4 w-[50%]">
                        <div className="flex items-center gap-2 pb-6">
                            <img src={NotFavorIcon} alt="Favorable" className='h-5 w-5' />
                            <h3 className="text-xs font-body font-medium text-[#2a0b07]">{t('calendar.favorable.notFavorableFor')}</h3>
                        </div>
                        {Array.from({ length: maxLen }).map((_, i) => {
                            const notFav = activities.notFavorable[i];
                            return (
                                <>
                                    {notFav && (
                                        <div key={i} className="flex items-center gap-2 pb-4">
                                            <img src={WheelerIcon} alt="Favorable" className='h-5 w-5' />
                                            <p className="text-[10px] font-medium text-[#6c6c6c]">{notFav}</p>
                                        </div>
                                    )}
                                </>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
