import NumerologyIcon from '@/assets/cosmic/numerology.png';
import TarotIcon from '@/assets/cosmic/tarot.png';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function ServicesGrid() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <section className="flex justify-between items-center gap-4 w-full mb-8">
            <div className="bg-[#EFEFEF] pt-2 rounded-4xl card-shadow" onClick={() => navigate("/home/numerology-calculator")}>
                <img src={NumerologyIcon} alt="Numerology" className='p-3' />
                <p className="text-center font-body text-sm font-semibold rounded-bl-4xl rounded-br-4xl py-4 text-white bg-[#2D126B]">
                    {t('specializations.Numerology')}
                </p>
            </div>
            <div className="bg-[#EFEFEF] pt-2 rounded-4xl card-shadow" onClick={() => navigate("/home/daily-tarot")}>
                <img src={TarotIcon} alt="Tarot" className='p-3' />
                <p className="text-center font-body text-sm font-semibold rounded-bl-4xl rounded-br-4xl py-4 text-white bg-[#2D126B]">
                    {t('specializations.tarot-reading')}
                </p>
            </div>
        </section>
    )
}
