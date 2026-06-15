import { useTranslation } from 'react-i18next';

import shopImg from '@/assets/tools/astro_shop.png';
import comingSoonImg from '@/assets/tools/coming_soon.png';
import { useNavigate } from 'react-router-dom';

export default function MystifySection() {
    const navigate = useNavigate();
    const { t } = useTranslation();

    return (
        <div className='my-5 mx-4 p-3 rounded-2xl card-shadow'>
            <h2 className='text-[#2a0b07] font-body text-lg pb-2'>{t('tools.toolsPage.promo.shop.title')}</h2>
            <div className='relative'>
                <img src={shopImg} alt={t('tools.toolsPage.promo.shop.title')} />
                <img src={comingSoonImg} alt='no_image' className='absolute top-[calc(50%-20px)]' />
            </div>
        </div>
    );
}
